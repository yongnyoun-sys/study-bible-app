# Logos Heritage Study Bible (로고스 스터디 성경)

A flagship bilingual (**English / 한국어**) Study Bible application featuring a refined classic parchment aesthetic (**Ivory**, **Aged Sepia**, and **Deep Dark** themes), **NKJV** primary reading with **10 translations** (including **개역한글 / 개역개정 / 새번역**), **2–4 column parallel study (영한 대조 성경)**, **5 classic scholars** (Matthew Henry, Charles Spurgeon, John Gill, Jamieson-Fausset-Brown, Albert Barnes), **Nave's Topical Index**, **TSK Cross-References**, **Strong's Hebrew/Greek Word Study**, a **complete 645-hymn 21세기 새찬송가 (#1–#645)** with 39 full-audio classics (SVG musical staff & Web Audio Piano/Organ/Strings synthesizer) plus custom lyrics/chords editor, an **8-era Interactive OT & NT Bible Atlas** (99 sites, 17 toggleable routes, Smart Chapter Map), and a **Personal Study Suite** (highlights, bookmarks, verse notes, sermon notes, and 5 reading plans).

---

## Option 1: Zero-Install Portable Single-File HTML (Fastest!)

No Node.js, Bun, or terminal required!

1. Copy or download **`dist/classic-study-bible-standalone.html`** to your Mac, Windows, or Linux computer.
2. **Double-click** `classic-study-bible-standalone.html` to open it directly in **Chrome, Edge, Safari, or Firefox**.
3. Everything works **100% offline immediately** — including **all 66 books, all 1,189 chapters, and all 31,102+ verses** in English (BSB + KJV) & Korean (개역한글 KRV) with zero skipped verses, all 5 classic scholars, Strong's lexicon, Nave's topics, all 645 Korean hymns (#1–#645, playable with Piano/Organ/Strings Web Audio synthesizer), and all 8 interactive Bible maps.
4. **Optional live online editions:** When your computer has internet access, toggle *Prefer Live Online Bible APIs* in **Settings → API & Import** to fetch live copyrighted/additional editions via public Bible APIs and cache them in your browser.
5. **Saving & Backup:** All highlights, bookmarks, verse notes, sermon notes, reading plan progress, favorite hymns, and settings save automatically in your browser's `localStorage`. Open **Local Storage** (top-right) or **Settings → API & Import** anytime to export/import a portable JSON backup.

---

## Option 2: Local Full-Stack Server (Disk-Persisted Accounts & Caching)

Run the local server on your computer to unlock **local user accounts** (salted scrypt auth + HTTP-only cookies), **disk-persisted study data** under `server/data/`, **disk-cached live Bible & commentary proxies**, and optional **ESV / API.Bible API keys**.

### 1. Install Bun (one-time, takes ~10 seconds)

- **macOS / Linux:**
  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```
- **Windows (PowerShell):**
  ```powershell
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

### 2. Build & Start the App

Open a terminal inside the `study-bible-app` folder and run:

```bash
bun run build
bun run start
```

Then open **http://localhost:3000** in your browser.

*(Optional: Use a different port with `PORT=8080 bun run start`, or run `bun run dev` for server watch mode.)*

### 3. Rebuild the Single-File Portable HTML Anytime

```bash
bun run build:standalone
```

This generates `dist/classic-study-bible-standalone.html`.

---

## Tips & Keyboard Shortcuts

- **`Ctrl + K`** (Windows/Linux) or **`Cmd + K`** (macOS): Universal Quick Search across Scripture references (`John 3:16`, `요 3:16`, `Ps 23`, `롬 8:28`), Bible text, Nave's Topics, Strong's numbers (`G26`, `H7225`), and Korean Hymns.
- **Custom Bible JSON Import:** In **Settings → API & Import**, upload any JSON file with the structure:
  ```json
  {
    "id": "MYVER",
    "name": "My Translation",
    "language": "en",
    "verses": [
      { "bookId": 43, "chapter": 3, "verse": 16, "text": "For God so loved the world..." }
    ]
  }
  ```
- **Data Storage Location (Full-Stack Server):**
  - Users & accounts: `server/data/users.json`
  - Personal study data: `server/data/study/<userId>.json`
  - Cached Bible & commentary chapters: `server/data/cache/`
  - Imported custom Bibles: `server/data/custom-bibles/`
