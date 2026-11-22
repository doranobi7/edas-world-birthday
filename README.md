# 👑 EDA'S WORLD ♡ — THE ULTIMATE PERSONALIZED BIRTHDAY EXPERIENCE ✨

A luxury, fully interactive birthday digital world created with love for your best friend **Eda (Bugu)**. Seamlessly combines a **15-Page 3D Flipbook Magazine ("The Eda Edit")**, an **Interactive 3D Circular Memory Wheel**, a **Vintage Polaroid Scrapbook Wall**, a dedicated **Her Art ♡ Exhibition**, an **Unfolding Personal Letter**, a **Smartphone Chat Simulator**, **100 Interactive Secret Reasons**, and a **Final Birthday Cake Surprise with Candle-Blowing & Confetti**!

---

## 🌟 What's Inside Eda's World:

1. **🎭 Grand Entrance Curtain**: Deep velvet burgundy curtains with gold trimming that part with fanfare chimes and floating heart confetti when clicking *"ENTER EDA'S WORLD ♡"*.
2. **🌃 Glowing Neon Hero Section**: Inspired by your concept references—twilight skyline, glowing neon pink script *"Happy Birthday, Eda! ♡"*, Polaroid frame with washi tape, sticky checklist note (*Kind, Beautiful, Talented, Special, Enough ♡*), birthday cake (*Bugu ♡*), books stack (*GOOD VIBES, DREAM BIG, STAY HAPPY*), and teddy bear.
3. **📖 The Interactive 3D Digital Magazine ("THE EDA EDIT")**: The centerpiece 15-page luxury flipbook with realistic 3D page curls, center spine shadows, 2-page desktop spread, mobile single-page swipe, jump-to-page dropdown, sound effects, and fullscreen reading mode.
4. **🎡 3D Circular Memory Wheel**: A 3D revolving carousel orbit with 8 curated photographs of Eda that rotate smoothly in perspective.
5. **📌 Polaroid Scrapbook Memory Wall**: Handmade corkboard wall with 16 real polaroids at playful angles, decorated with washi tape, pushpins, and handwritten captions.
6. **🎨 Her Art ♡ ("The Artist Behind the Magic ♡")**: A dedicated personal art exhibition for Eda's original drawings (*The Moonlit Mushroom Haven, The Pouty Little Cat, Pure Joy & Sparkles*), adorned with real lily flower botanical photography and the heartfelt appreciation message.
7. **📸 Birthday Photo Gallery**: Masonry grid with category filter tabs (*All, Portraits, Outfits & Aesthetics, Candid*) and universal high-resolution lightbox.
8. **💌 Unfolding Personal Love Letter**: 3D sealed envelope with embossed wax seal that flips open and smoothly unfolds vintage stationery.
9. **📱 Smartphone Chat Experience**: Centered iPhone mockup with typing indicator bubbles, timestamps, photo sharing, voice note simulation, and confetti love reactions.
10. **💖 100 Little Reasons Why You Are Special**: Exactly 100 gold cards with 3D flip animations, random secret reveal, reveal all, live search filter, and progress tracker. *(Reason #100 is reserved for your special personal message!)*
11. **🎂 Final Birthday Surprise**: Interactive birthday cake with glowing animated candles that blow out with smoke and launch celebratory confetti, plus an interactive gift box that opens the final birthday card.
12. **🎵 Ambient Music & Synthesizer SFX**: Built-in Web Audio API sound effects (paper rustle, chimes, puff, applause) + background music melody.

---

## 🚀 How to Run the Website Locally

### Option 1: Double-Click `start.bat` (Recommended for Windows)
Simply double-click the **`start.bat`** file inside this folder!
* It automatically starts the local development server at `http://localhost:3000`.
* It opens the website in your default browser automatically.
* It completely avoids any Windows Script Host (`800A03EA`) errors.

### Option 2: Using the Command Line
Open your terminal in this folder and run:
```bash
# Check dependencies
npm install

# Start development server
npm run dev
# OR:
npm start
```
Then visit **`http://localhost:3000`** in your browser!

### Option 3: Direct File Opening
You can also directly open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).

---

## ✏️ How to Customize and Edit Content

Everything is centralized inside **`config.js`** so you can update text, messages, or photos without touching HTML or CSS!

### 1. Editing Photographs
All original photos are organized under `images/eda/`:
* `images/eda/eda-cover.jpg` — Magazine cover & Hero polaroid.
* `images/eda/eda-spiderman.jpg` — Spider-Girl crop top look.
* `images/eda/eda-sweater.jpg` — Warm cozy knit sweater portrait.
* `images/eda/eda-lace.jpg` — Daylight lace portrait.
* `images/eda/eda-pixel-stickers.jpg` — Photo with Sanrio & Minecraft stickers.
To replace any photo, simply swap the file with your new photo keeping the same name, or update the file path in `config.js`!

### 2. Editing Her Artwork
Original drawings are located in `images/art/`:
* `eda-drawing-pouty-cat.jpg` — Grumpy cat drawing.
* `eda-drawing-sparkle-cat.jpg` — Happy dancing cat with sparkles.
* `eda-drawing-moon-house.jpg` — Moon mushroom house drawing.

### 3. Editing the Personal Letter
Open `config.js` and locate `letter`:
```javascript
letter: {
  salutation: "To My Dearest Eda (Bugu) ♡",
  paragraphs: [
    "Write your personal words here...",
    "Another paragraph..."
  ],
  closing: "With all my fondness,",
  signature: "Always your bestie ♡"
}
```

### 4. Editing the 100 Reasons
In `config.js`, find the `reasons` array.
* Reason #100 is specifically highlighted at the end of the array for your grand personal message!

### 5. Adding Your Own Background Song (MP3)
Place any audio file named **`birthday-song.mp3`** into the `audio/` folder!

---

## 🌐 Deploying to GitHub Pages

1. Create a repository on GitHub (e.g. `edas-world`).
2. Push all files in this directory to your repository's `main` branch.
3. In GitHub, go to **Settings** > **Pages**:
   * **Source**: Choose **GitHub Actions** (using the included `.github/workflows/deploy.yml`), OR
   * **Source**: Choose **Deploy from a branch** > branch `main` > folder `/ (root)`.
4. Your website will be live at `https://<your-username>.github.io/<repo-name>/`!
* All asset paths (`./images/...`) are strictly relative, so the site will work out-of-the-box on GitHub Pages with zero broken links!

---

## 📁 File Structure

```text
edas-world/
├── index.html               # Main single-page application structure
├── style.css                # Luxury editorial styling & animations
├── app.js                   # Interactive controller (flipbook, wheel, chat, sound)
├── config.js                # Central configuration (photos, letter, 100 reasons)
├── server.js                # Zero-dependency local Node.js development server
├── build.js                 # Static asset & deployment validator
├── start.bat                # Windows one-click launcher
├── package.json             # NPM package scripts (npm run dev / npm run build)
├── README.md                # Project documentation
├── .github/workflows/
│   └── deploy.yml           # Automated GitHub Pages CI/CD workflow
├── images/
│   ├── eda/                 # 17 authentic photographs of Eda
│   ├── art/                 # 3 original drawings by Eda
│   └── decorations/         # Lily flower & camellia rose botanical assets
└── audio/                   # Background music & sound storage
```

Made with all my heart for Bugu ♡
