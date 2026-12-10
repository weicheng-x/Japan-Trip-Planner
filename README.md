# Japan Trip Planner (EN ⇄ JP)

Interactive **Japan Master Trip & Budget Planner** available as a live **Web App**, an offline single-file HTML bundle, and a portable **Windows Electron Desktop App**.

- **Live Web App (GitHub Pages):** https://weicheng-x.github.io/Japan-Trip-Planner/
- **Download Desktop App (`.exe`) & Offline Web App (`.html`):** https://github.com/weicheng-x/Japan-Trip-Planner/releases/latest

---

## Key Features

- **Kyushu Nature, Shrines & `36+3` Option 2 Improved, Nav Bar Polish & Link Audit (`v3.2.1`):**
  - Aligned `jp-trip-planner-preset-v2` import normalization for `hotels` (`perNightJpy`/`totalJpy`) and `shoppingList` (`bought`/`store`/`url` with legacy `done` migration).
  - Expanded `JR_PASS_CATALOG` with **All Kyushu 3d/5d/7d**, **Northern Kyushu 3d/5d**, and **Southern Kyushu 3d** passes at current OTA/station rates, added Kyushu rail-scope & Tabelog slugs, and added dedicated **Sasebo**, **Miyazaki**, and **Takachiho** map pins.
  - Added the complete bilingual **16-Day Kyushu Unique Experiences Itinerary (`Feb 20 – Mar 7, 2027`)** (`itineraries/Kyushu_Unique_16d_Feb2027.jptrip.json`).
- **Timeline UI Overhaul, Clickable Detail Modal & Budget Dashboard (`v3.1.0`):**
  - **Tab 2 Master–Detail Timeline + Collapse-to-Edit List:** Editorial Day-by-Day vertical timeline with upcoming countdown marker, category legend, duration-weighted proportional category bars, and inter-day transit connectors; click any day to open the **Hourly Day Detail** view with a floating Day-Picker strip, Day Hero stats, inline Day Editor, and `+ Add Plan` — or click **Collapse to Edit List** for compact multi-day inline editing.
  - **Clickable Item Detail Modal & Two-Way Cross-Tab Linking:** Click any hourly plan to open a centered modal with free **`📍 Open in Google Maps`** deep-links, separated **`🍽️ Tabelog`** vs **`🌐 Official Website`** links, cross-tab jump pills (Hotels, Gourmet, Rail/Bus, Guides, Shopping, Day Budget, Map), and inline Plan/Link editing. Hotels, Gourmet, Guides, and Access cards show clickable **`🗓️ Day X`** reverse-link chips.
  - **TravelSpend + Wanderlog Budget Dashboard (Tab 4):** Pure zero-dependency SVG **Category Donut Chart**, **Daily Spend Velocity Stacked Bar Chart** with daily-average line, **Budget Cap Burn-Rate Gauge**, and clickable Day/Hotel ledger links.
  - **All 9 Presets Dynamically Linked:** All 8 built-in presets + the 16-day `Feb 2027` itinerary ship with catalog-linked hotel, gourmet, guide, and transit slots plus runtime auto-linking for custom trips.
- **Bilingual Interface (`EN ⇄ JP`):** Toggle seamlessly between English and Japanese across schedules, maps, hotels, budgets, gourmet picks, transit notes, and UI controls.
- **4 Seasonal Themes + Light / Dark Modes:** Spring Sakura, Summer Fireworks, Autumn Foliage, and Winter Snow scenes with matching typography, palettes, and light/dark appearance toggles.
- **8 Built-In Japan Regional Presets + Pre-Seeded Feb 2027 Itinerary:** Start from curated regional itineraries (including the new **11-Day Spring Tokyo → Kobe** preset) or explore the included **16-Day Winter + Early Sakura Itinerary (Feb 21 – Mar 8, 2027)** (`itineraries/Winter_Sakura_16d_Feb2027.jptrip.json` and `.xlsx`).
- **Dynamic Live FX Rate (`v3.0.0`):** Auto-fetches live exchange rates for all supported currencies (`SGD`, `USD`, `AUD`, `EUR`, `GBP`, `MYR`, `HKD`, `TWD`, `KRW`, `CNY`) with 6-hour `localStorage` caching, manual override support, offline fallback, and a one-click `🔄` refresh button.
- **Modular Architecture & UX Polish (`v3.0.0`):** Split `base.css`, `presets.js`, `map.js`, `wizard-picker.js`, `preset-manager.js`, and `schedule-actions.js` into focused modules; eliminated false-positive `kyushu8` Akita pins and duplicate prefecture-named city pins; single-row 9-tab desktop nav bar; compact Pick-on-Map wizard modal; and faster lazy rendering.
- **Interactive Japan Route Map & Schedule Builder:** SVG route map synced with daily/hourly time-slot editing and city stops.
- **Hotels, Multi-Currency Budget & Rail Pass Optimizer:** Track nightly stays, reconcile transport/accommodation/dining/shopping budgets across currencies, and compare Pay-As-You-Go vs. JR Pass options.
- **Curated Tabelog Gourmet Guide, Transit & Shopping Tabs:** Built-in dining highlights, local transit references, and shopping checklist.
- **Audit Hardening, 50×+ Gazetteer/Rail Optimization & Precision Fixes (`v2.2.0`):**
  - **50×+ Performance Boost:** Replaced $O(P \times D^2)$ rail pass + gazetteer nested loops with compiled multi-key RegExp matching, `WeakMap`/bounded match caching, precomputed place-search metadata, and $O(P \times D)$ precomputed rail evaluation.
  - **Rail, Schedule & Filter Accuracy:** `getDayRegions` respects explicit `_regionOverridden` stops and resolves all 1,747 municipalities; `syncRailFaresToBudget` clears `passCovered` badges when `"none"` is selected; Tabs 6–8 auto-reset stale localized region filters on `EN ⇄ JP` switches and support string gourmet IDs safely.
  - **Complete Undo, Precision & Deduplication:** Captures `budgetMode`, `shareHotelRoom`, `budgetTargetJpy`, and `taxFreeEnabled` in Undo snapshots; remaps `expandedDays` and clamps `passStartDay` on day insert/delete; rounds JPY inputs to integers and converts FX via minor units (`convertJpyToCurrency`); unifies Main Map & Wizard Map LOD rendering into shared `renderMunicipalityLodLayer`.
- **All-Japan 1,747-Municipality Map, Drag-Reorder Wizard & Full Map Picker (`v2.1.0`):**
  - **100% Gap-Free Coverage of Japan (All 1,747 `市` / `特別区` / `町` / `村`):** Upgraded [`japan-geo.js`](src/data/japan-geo.js) with MLIT boundaries for every single city (`792`), Tokyo special ward (`23`), town (`743`), and village (`189`) across all 47 prefectures (`Missing: 0`), with 4-tier progressive LOD labels revealing towns & villages when zoomed in and accurate Town/Village Place Cards.
  - **Wizard Drag-and-Drop Route Ordering & Enlarged Zoomable Map Picker:** Drag selected destination chips (`⋮⋮`) to rearrange visit order before generating a trip, and pick stops on an enlarged interactive All-Japan map with free wheel zoom, drag-to-pan, and clickable towns & villages.
- **All-Japan 792-City MLIT Map, Smart Wizard & Precision Resolver (`v2.0.0`):**
  - **All 792 Japanese Cities (`市`) + 47 Prefectures + Iconic Villages:** Expanded [`japan-geo.js`](src/data/japan-geo.js) with survey-grade MLIT coastlines & boundaries for all 792 `市` plus curated destinations like **Achi Village** (`阿智村` `🌌`) and **Akiu Onsen** (`秋保温泉` `♨️`). Zooming further into any prefecture progressively reveals its individual cities (`市`) with clickable boundaries.
  - **12 Quick Cards + Search + Interactive Map Picker in New Trip Wizard:** Choose from the 12 core hubs (`Tokyo`, `Kyoto`, `Osaka`, `Hiroshima`, `Hakone`, `Kanazawa`, `Takayama`, `Aomori`, `Fukuoka`, `Sapporo`, `Okinawa`, `Sendai`), search across all 792 cities & 47 prefectures with curated place icons, or click any prefecture & city directly on the mini-map.
  - **Ambiguous City Auto-Disambiguation & Map UX Fixes:** Bare ambiguous city inputs automatically resolve cleanly (`Fuchu` → `Fuchu (Tokyo)`, `Date` → `Date (Hokkaido)`) and switch prefectures immediately when the bracketed prefecture is edited (`Fuchu (Hiroshima)`, `Date (Fukushima)`). Unplanned prefectures zoom & highlight on click, dismissing the Place Card (`×`) keeps current zoom, and explicit Day Region edits (`Akiu`) never leak stale route stops (`Kawaguchiko`).
- **Google Maps Aesthetics, 3–4★ Hotels & Drag-and-Drop Days (`v1.3.0` / prior `v2.3.0`):**
  - **Survey-Grade Japan Map & City vs. Prefecture Highlights:** Real 47-prefecture + 95-city coastlines and borders (`src/data/japan-geo.js`) styled in Google Maps Light/Night palettes with smooth drag-pan, cursor-centered wheel zoom, and a floating Place Card. Clicking a common city highlights its exact municipality boundary; clicking an uncommon city or prefectural stop highlights the full prefecture boundary.
  - **One-Click Map Stop → Schedule Day + 3–4★ Hotel Defaults:** Adding any stop on Tab 1 appends a new latest Day in Tab 2 and automatically assigns a curated 3–4★ hotel (covering all 80 priority cities and all 47 prefectures in `src/data/hotels-catalog.js`, preserving `¥0` rates in Clean Blank mode).
  - **Drag-and-Drop Day Rearrangement:** Drag any day card (`⠿` handle) or quick-jump strip pill (`D15 → D2`) or use the direct `Move → D#` selector in Tab 2 to reorder days instantaneously with automatic date re-indexing and single-step Undo.
  - **Modular Architecture & Speed Optimizations:** Split domain actions cleanly (`schedule-actions.js`, `map-interact.js`) and added active-tab lazy dirty rendering, `WeakMap`/`_rev` memoized metrics (`computeRailPassMetrics`, `isActiveTripDirty`, `getMatchedJapanLocations`), and visibility-aware canvas throttling.
- **Preset Management, 47-Prefecture Regional Engine & Sharing (`v2.2.0`):**
  - **All 47 Prefectures + 80 Sightseeing City Catalogs:** Covers every prefecture plus 32+ priority cities (`Hachinohe`, `Shin-Aomori`, `Hirosaki`, `Nyuto Onsen`, `Kaminoyama`, `Kinugawa`, `Arima`, `Izu`, `Atami`, `Hamamatsu`, `Naha`, `Hakone`, `Shizuoka`, `Yokohama`, `Azumino`, `Hakuba`, `Takasaki`, `Nikko`, `Sado Island`, `Matsushima`, `Zao`, `Tsuruoka`, `Sapporo`, `Chitose`, `Asahikawa`, `Rebun Island`, `Matsue`, `Shimonoseki`, `Kurashiki`, `Awaji Island`, `Takamatsu`, `Matsuyama`, etc.) — city catalogs take priority when visited, falling back cleanly to prefectural guides.
  - **Prefecture Grouping, Un-Lumped Map Pins & Prefecture Zoom:** Distinct city pins (`Hachinohe`/`Hirosaki`/`Mutsu Bay`, `Sendai`/`Matsushima`, `Kobe`/`Himeji`/`Arima`, `Tottori`, `Shimane`), prefecture-grouped Schedule filter pills, and clickable Prefecture Zoom chips/halos on the interactive map.
  - **Forgiving Japanese Romanization:** Recognizes long-vowel and Hepburn/Kunrei-shiki variants (`Nyuto Onsen`, `Nyuutou Onsen`, `Nyuuto Onsen`, `Nyutou Onsen`, `Sizuoka`, `Simane`, `Matusima`, `Kurasiki`, etc.).
  - **Tabelog vs Restaurant Homepages & Offline `(?)` Disclaimer:** Clicking the gourmet Rating badge goes to **Tabelog** reviews while clicking the restaurant name opens its homepage; an inline `(?)` info popover beside Sync clarifies that synced entries come from offline pre-populated data.
  - **`➕ New` Multi-City Trip Wizard & Dual Export/Import:** Choose destinations, Clean Blank (`¥0`) vs. estimates, Overwrite/Save-as-New guard, `.jptrip.json` import/export, and an **8-sheet `.xlsx` Excel workbook** (including separate Restaurant Website & Tabelog columns).

---

## 3 Ways to Run

### 1. Live in Your Browser (GitHub Pages)
Open **https://weicheng-x.github.io/Japan-Trip-Planner/** directly — no installation or backend required.

### 2. Portable Windows Desktop App or Offline Single-File HTML
Download the latest assets from **[GitHub Releases](https://github.com/weicheng-x/Japan-Trip-Planner/releases/latest)**:
- **`JP Trip Planner 2.2.0.exe`** — Portable Windows Electron desktop app (run directly with no installer required; supports native file dialogs and local desktop persistence).
- **`JP_Trip_Planner.html`** — Standalone single-file offline HTML bundle with embedded styles, scripts, and seasonal hero images.

### 3. Run or Build from Source
Requires **Node.js 22+** and **npm**:

```bash
# Install dependencies
npm install

# Run automated unit & regression tests
npm test

# Launch the Electron desktop app in development mode (or double-click run-dev.bat on Windows)
npm start

# Run the Electron smoke test
npm run smoke

# Build standalone offline HTML bundle -> dist-web/JP_Trip_Planner.html
npm run build:html

# Build both standalone HTML and portable Windows EXE -> dist/
npm run build:win
```

---

## Automated GitHub Workflows

- **GitHub Pages (`.github/workflows/pages.yml`):** Automatically deploys `src/` to GitHub Pages on pushes to `main`.
- **Windows Release Builder (`.github/workflows/release.yml`):** Pushing a version tag (`v*`, e.g. `v2.2.0`) or triggering manually builds `dist-web/JP_Trip_Planner.html` and the portable Windows `.exe`, then creates or updates the GitHub Release assets automatically.

---

## License

Released under the [MIT License](LICENSE).
