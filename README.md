# Japan Trip Planner (EN ⇄ JP)

Interactive **Japan Master Trip & Budget Planner** available as a live **Web App**, an offline single-file HTML bundle, and a portable **Windows Electron Desktop App**.

- **Live Web App (GitHub Pages):** https://weicheng-x.github.io/Japan-Trip-Planner/
- **Download Desktop App (`.exe`) & Offline Web App (`.html`):** https://github.com/weicheng-x/Japan-Trip-Planner/releases/latest

---

## Version 4.2.0

Use **Copy to days** on a day or in the itinerary edit list to repeat a stay and individual journeys. Preview the changes, then undo them together if needed. Booked nights are protected. Stays also offers **Copy first night**. Timed plans and references stay with the original day.

In **Rail passes → Daily fares**, check the operator and line on uncertain journeys before applying a pass. Unresolved services can reduce the estimated coverage. For a combined fare, enter separate journeys to represent different operators. Existing saved venue links can be reviewed in the plan details if the venue and destination differ.

Catalogue searches reuse rows and preserve keyboard focus. The daily spending chart explains trip-wide costs. On small screens the selected day and Add plan stay visible while scrolling through the schedule.

The sunrise and mountain emblem appears in the planner, browser tab and Windows app. On a wide screen, Stays through Shopping use the sidebar for navigation. Itinerary keeps its day picker. On small screens, select a row to see its details and use the back link to return to the list.

JP Trip Planner v4.2.0 opens in dark mode on first use. Existing saves keep their light or dark preference, and the trip date still selects spring, summer, autumn or winter.

- **Overview** shows the full route, trip estimate and checklist. Select a day to switch between timeline, split and map views. Both maps support pan and zoom offline.
- **New** starts a trip from scratch, from a preset or from an imported file. You can leave dates and destinations open. Trip settings brings together dates, travellers, currency, FX and appearance.
- **Stays** groups consecutive nights and lets you filter by missing booking reference, assign nights and split booking totals. A ¥10,000 three-night booking becomes ¥3,333, ¥3,333 and ¥3,334. FX rates and converted amounts use two decimal places.
- **Budget** shows the trip estimate, category shares, spending by day and the daily ledger. Expand a row for itinerary, hotel and fare links. The ledger includes only applied pass costs.
- **Rail passes** ranks individual tickets and eligible passes, including activation dates and extra fares. Use Daily fares to edit JR and local prices. Preview dates and coverage before applying costs to Budget. Coverage is an estimate based on entered routes and prices. The [Hokuriku Arch Pass](https://www.jreast.co.jp/multi/pass/hokurikuarch.html) excludes the Tokaido Shinkansen.
- **Food & dining, Metro & bus and Travel guides** offer area filters, search, day links and offline catalogue sync. **Shopping** tracks bought items, quantities and estimated tax savings. Share / Export includes portable trip files, Excel, CSV, backups and printing.

Existing v6 saves and v3 trip files are supported. The offline map shows recognised areas. Open an individual plan to search Google Maps for the exact venue.

## Key Features

- **Interactive All-Japan Offline Route Map (47 Prefectures & 1,747 Municipalities):** Survey-grade MLIT coastlines and boundaries covering every city (`市`), Tokyo special ward (`特別区`), town (`町`), and village (`村`) with 4-tier progressive zoom, city vs. prefecture highlights, forgiving Japanese romanization, ambiguous city disambiguation, one-click map-to-day scheduling, and free Google Maps deep-links.
- **Master–Detail Timeline & Hourly Schedule Builder:** Editorial Day-by-Day vertical timeline with trip countdowns, proportional duration-weighted category bars, and inter-day transit connectors; click any day to open the **Hourly Day Detail** view with a floating day-picker strip, or collapse to a compact multi-day edit list with drag-and-drop day reordering and single-step Undo.
- **Clickable Plan Detail Modal & Two-Way Cross-Tab Linking:** Click any scheduled plan to open Google Maps deep-links, separated official restaurant homepages vs. Tabelog review links, cross-tab jump pills (Hotels, Gourmet, Rail Pass, Metro/Bus, Guides, Shopping, Day Budget, Map), and reverse `Day #` chips across tabs.
- **Visual Budget & Multi-Currency Analytics Dashboard:** Pure inline-SVG **Category Donut Chart**, **Daily Spend Velocity Stacked Bar Chart** with daily-average line, budget limit and remaining amount, Group vs. Per-Person splitting, 10% Japan Tax-Free shopping estimator, and live FX rates (9 currencies with 6-hour offline cache & manual override).
- **JR & Regional Rail Pass Optimizer:** Compares Pay-As-You-Go fares against Nationwide JR Pass and regional passes (JR East, JR West, JR Kyushu, JR Hokkaido, Kansai-Hiroshima, etc.) with optimal start-day simulation and one-click budget reconciliation.
- **Curated Offline Japan Catalogs & Multi-City Trip Wizard:** Built-in bilingual (`EN ⇄ JP`) regional starter presets, curated 3–4★ hotel defaults across 80+ cities and all 47 prefectures, gourmet picks, sightseeing guides, official city metro/bus PDFs, and a `➕ New` Trip Wizard with popular hubs, All-Japan search, and interactive map picker.
- **Responsive Navigation, 4 Seasonal Themes & Full Offline Portability:** Responsive navigation with a desktop day index and a compact mobile menu, 4 seasonal themes with optional effects (Spring Sakura, Summer Fireworks, Autumn Foliage, Winter Snow) in Light & Dark modes, portable `.jptrip.json` sharing, 8-sheet `.xlsx` Excel & CSV export, and 100% offline single-file HTML / portable Windows Electron builds.

---

## 3 Ways to Run

### 1. Live in Your Browser (GitHub Pages)
Open **https://weicheng-x.github.io/Japan-Trip-Planner/** directly — no installation or backend required.

### 2. Portable Windows Desktop App or Offline Single-File HTML
Download the latest assets from **[GitHub Releases](https://github.com/weicheng-x/Japan-Trip-Planner/releases/latest)**:
- **`JP Trip Planner 4.2.0.exe`** — Portable Windows Electron desktop app (run directly with no installer required; supports native file dialogs and local desktop persistence).
- **`JP_Trip_Planner.html`** — Standalone single-file offline HTML bundle with embedded styles, scripts, and seasonal hero images.

### 3. Run or Build from Source
Requires **Node.js 22+** and **npm**:

```bash
# Install dependencies
npm install

# Run automated unit & regression tests
npm test

# Run the offline Chromium integration test with an isolated profile
npm run test:ui

# Launch the Electron desktop app in development mode (or double-click run-dev.bat on Windows)
npm start

# Run the Electron smoke test
npm run smoke

# Build standalone offline HTML bundle -> dist-web/JP_Trip_Planner.html
npm run build:html

# Regenerate the multi-size Windows icon after editing src/assets/mark.svg
npm run build:icon

# Build both standalone HTML and portable Windows EXE -> dist/
npm run build:win
```

---

## Automated GitHub Workflows

- **GitHub Pages (`.github/workflows/pages.yml`):** Automatically deploys `src/` to GitHub Pages on pushes to `main`.
- **Windows Release Builder (`.github/workflows/release.yml`):** Pushing a version tag (`v*`, e.g. `v4.2.0`) or triggering manually builds `dist-web/JP_Trip_Planner.html` and the portable Windows `.exe`, then publishes both builds alongside the February 2027 preset and workbook.

---

## License

Released under the [MIT License](LICENSE).
