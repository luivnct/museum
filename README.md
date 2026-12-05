# THE MUSEUM OF US
### A Private Interactive 3D Anniversary Museum for Obri — December 6, 2026

**THE MUSEUM OF US** is a mobile-first, interactive Three.js 3D historical museum built as a personal anniversary gift for **Obri**.

---

## 1. How to Open and Run the Website in VS Code

Because this project uses standard ES Modules (`<script type="module">`), it must be served over a local HTTP server (opening `index.html` directly via `file://` will be blocked by browser CORS policies).

### Option A — VS Code Live Server (Recommended)
1. Open the `THE-MUSEUM-OF-US` folder in VS Code (`File > Open Folder...`).
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) if you don't have it.
3. Right-click `index.html` and select **Open with Live Server**.

### Option B — Python Built-in Server
Open a terminal in the `THE-MUSEUM-OF-US` folder and run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option C — Node.js
```bash
npx serve .
```

---

## 2. Dependencies

No `npm install` or build step is required.
- **Three.js (`0.160.0`)** is loaded via `<script type="importmap">` from `unpkg.com`.
- **Google Fonts** (`Cormorant Garamond` and `DM Sans`) are loaded via `<link>` in `index.html` with graceful system fallbacks.

---

## 3. How to Add Obri's Three Photographs (Room 03)

Place your three photographs inside `assets/images/` using these **exact filenames**:
- `assets/images/obri-portrait-1.jpg`
- `assets/images/obri-portrait-2.jpg`
- `assets/images/obri-portrait-3.jpg`

**Notes:**
- You do **not** need to crop or resize the photos. Both the 3D gallery frames and the zoomed portrait modal automatically preserve each photo's original aspect ratio (`object-fit: contain`) inside cream matting.

---

## 4. How to Replace / Add the Seven Audio Files (Room 05 & Soundtrack)

Place your seven `.mp3` files inside `assets/music/` using these **exact filenames** in order:
1. `assets/music/song-01.mp3` — *An Art Gallery Could Never Be as Unique as You* — MRLD
2. `assets/music/song-02.mp3` — *Balisong* — Rico Blanco
3. `assets/music/song-03.mp3` — *The Only Exception* — Paramore
4. `assets/music/song-04.mp3` — *Ikaw Lang* — Nobita
5. `assets/music/song-05.mp3` — *Sunsets With You* — Cliff, Yden
6. `assets/music/song-06.mp3` — *About You* — The 1975
7. `assets/music/song-07.mp3` — *Sulyap* — 7th

If any file is missing, the player displays a friendly notice without crashing the museum.

---

## 5. How to Change Room Descriptions & Exhibit Text

All personal text, room titles, exhibit descriptions, ticket details, LED wall text, and soundtrack metadata are centralized in:
- [`scripts/content.js`](scripts/content.js)

Edit that single file to update any wording without touching the 3D engine.

---

## 6. How to Insert the Two Original Letters

Open [`scripts/content.js`](scripts/content.js) and look for the two clearly marked `TODO` sections:
1. **Room 03 Supportive Letter (`supportiveLetter.paragraphs`)**
   - Opening `"hi my babab,"` and signature `"— lui"` are already in place.
   - Replace the placeholder array items in `paragraphs` with your exact original paragraphs.
2. **Room 06 90-Day Anniversary Letter (`room06.letter.paragraphs`)**
   - Opening `"happy 90 days of love, my life, my light, my princess, my everything."`, closing `"happy 90th day to us."`, and signature `"— lui"` are already in place.
   - Replace the placeholder array items in `paragraphs` with your exact original paragraphs.

---

## 7. How to Test on a Mobile Phone

1. Start the local server on your computer (e.g. `python -m http.server 8000` or Live Server).
2. Make sure your phone and computer are on the **same Wi-Fi network**.
3. Find your computer's local IP address:
   - Windows: run `ipconfig` and look for `IPv4 Address` (e.g. `192.168.1.42`).
4. On your phone's browser, visit `http://<YOUR-LOCAL-IP>:8000`.
5. Tap the admission ticket, use the **left virtual joystick** to walk, **swipe the right side** to look around, and **tap exhibits** to inspect them.

---

## 8. Troubleshooting Missing Images and Audio

- **Images don't appear in Room 03**:
  - Verify filenames are lowercase and exact: `obri-portrait-1.jpg`, `obri-portrait-2.jpg`, `obri-portrait-3.jpg` inside `assets/images/`.
  - If your files are `.png` or `.jpeg`, either rename/convert them to `.jpg` or update the `src` paths in `scripts/content.js`.
- **Music doesn't play**:
  - Verify `song-01.mp3` through `song-07.mp3` exist in `assets/music/`.
  - Mobile browsers block audio before a user tap; tapping the entrance ticket or the `▶` button starts playback.
- **Blank screen when opening `index.html`**:
  - Make sure you are using a local web server (`http://localhost:...`) and not `file://`.

---

## 9. Building or Deploying When Ready

This is a pure static site—no build step is needed. You can deploy the entire `THE-MUSEUM-OF-US/` folder (including your `assets/images/` and `assets/music/` files) to:
- **Netlify** (drag-and-drop the folder)
- **Vercel** (`vercel --prod`)
- **Cloudflare Pages** or **GitHub Pages** (keep the repository private if you want the gift to remain private).
