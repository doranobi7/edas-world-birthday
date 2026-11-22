/**
 * EDA'S WORLD ♡ — ZERO-DEPENDENCY LOCAL DEVELOPMENT SERVER
 * Runs on Node.js using native HTTP module. Automatically opens your browser.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  // Normalize URL and remove query strings
  let reqUrl = decodeURI(req.url.split('?')[0]);
  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  }

  // Safe file path resolution
  const filePath = path.join(ROOT, reqUrl);

  // Prevent directory traversal
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#19030b; color:#fff; min-height:100vh;">
          <h1 style="color:#ff3377;">404 Not Found</h1>
          <p>The requested file <code>${reqUrl}</code> could not be found.</p>
          <a href="/" style="color:#f3c77a;">Return to Eda's World ♡</a>
        </div>
      `);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache'
    });

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  });
});

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log('\n======================================================');
  console.log("   🌸  EDA'S WORLD ♡  —  BIRTHDAY EXPERIENCE SERVER   ");
  console.log('======================================================');
  console.log(`\n  ✨ Website running at: \x1b[36m${url}\x1b[0m`);
  console.log('  📂 Serving directory:  ' + ROOT);
  console.log('  🛑 Press Ctrl + C to stop the server\n');

  // Automatically open browser
  const startCmd = process.platform === 'win32' ? `start ${url}` : (process.platform === 'darwin' ? `open ${url}` : `xdg-open ${url}`);
  exec(startCmd, (err) => {
    if (err) console.log(`  Tip: Open ${url} manually in your browser.`);
  });
});
