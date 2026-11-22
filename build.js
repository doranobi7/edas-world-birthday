/**
 * EDA'S WORLD ♡ — STATIC ASSET & DEPLOYMENT BUILD VALIDATOR
 * Verifies all assets, ensures relative paths for GitHub Pages, and reports readiness.
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
console.log('\n======================================================');
console.log("   🌸  EDA'S WORLD ♡  —  DEPLOYMENT BUILD VALIDATOR   ");
console.log('======================================================\n');

let errors = 0;
let warnings = 0;

// 1. Verify Core HTML/CSS/JS files
const coreFiles = ['index.html', 'style.css', 'app.js', 'config.js'];
coreFiles.forEach(file => {
  const p = path.join(ROOT, file);
  if (fs.existsSync(p)) {
    const size = (fs.statSync(p).size / 1024).toFixed(1);
    console.log(`  ✔ [Core] ${file} (${size} KB) exists`);
  } else {
    console.error(`  ❌ [Core] Missing ${file}!`);
    errors++;
  }
});

// 2. Verify all 17 Eda Photographs
const photos = [
  'images/eda/eda-cover.jpg',
  'images/eda/eda-spiderman.jpg',
  'images/eda/eda-sweater.jpg',
  'images/eda/eda-lace.jpg',
  'images/eda/eda-pixel-stickers.jpg',
  'images/eda/eda-motion-blur.jpg',
  'images/eda/eda-soft-smile.jpg',
  'images/eda/eda-warm-closeup.jpg',
  'images/eda/eda-blue-hoodie.jpg',
  'images/eda/eda-blue-shirt.jpg',
  'images/eda/eda-dark-hood.jpg',
  'images/eda/eda-dark-top.jpg',
  'images/eda/eda-mirror-grey.jpg',
  'images/eda/eda-mirror-skirt-white.jpg',
  'images/eda/eda-mirror-skirt-pink.jpg',
  'images/eda/eda-cheek-puff.jpg',
  'images/eda/eda-glossy.jpg'
];

console.log('\n  --- Checking Eda Photographs ---');
photos.forEach(photo => {
  const p = path.join(ROOT, photo);
  if (fs.existsSync(p)) {
    console.log(`  ✔ ${photo}`);
  } else {
    console.error(`  ❌ Missing photograph: ${photo}`);
    errors++;
  }
});

// 3. Verify all Original Drawings by Eda
const drawings = [
  'images/art/eda-drawing-pouty-cat.jpg',
  'images/art/eda-drawing-sparkle-cat.jpg',
  'images/art/eda-drawing-moon-house.jpg'
];

console.log('\n  --- Checking Her Original Drawings ---');
drawings.forEach(d => {
  const p = path.join(ROOT, d);
  if (fs.existsSync(p)) {
    console.log(`  ✔ ${d}`);
  } else {
    console.error(`  ❌ Missing drawing: ${d}`);
    errors++;
  }
});

// 4. Verify Botanical Lily & Rose Assets
const decorations = [
  'images/decorations/lily-close.jpg',
  'images/decorations/lily-garden.jpg',
  'images/decorations/camellia-rose.jpg'
];

console.log('\n  --- Checking Botanical Decorations ---');
decorations.forEach(d => {
  const p = path.join(ROOT, d);
  if (fs.existsSync(p)) {
    console.log(`  ✔ ${d}`);
  } else {
    console.error(`  ❌ Missing decoration: ${d}`);
    errors++;
  }
});

// 5. Check index.html for relative paths
const htmlContent = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (htmlContent.includes('href="/') || htmlContent.includes('src="/')) {
  console.warn('\n  ⚠️ Warning: Detected absolute leading slashes (/path). Ensure relative paths for GitHub Pages!');
  warnings++;
} else {
  console.log('\n  ✔ All paths in index.html are relative. 100% compatible with GitHub Pages!');
}

console.log('\n======================================================');
if (errors === 0) {
  console.log('  🎉 BUILD VALIDATION SUCCESSFUL! (0 errors)');
  console.log('  🚀 Ready for GitHub Pages deployment & local serving.');
  console.log('======================================================\n');
  process.exit(0);
} else {
  console.error(`  ❌ BUILD FAILED with ${errors} error(s).`);
  console.log('======================================================\n');
  process.exit(1);
}
