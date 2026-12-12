# AGENTS.md — JP Trip Planner Codebase & UI Architecture Guide

Persistent engineering and design reference for coding agents working on **JP Trip Planner** (`weicheng-x/Japan-Trip-Planner`, currently `v3.2.2`).

---

## 1. Core Architecture & Invariants

- **Zero-Bundler Plain JS/CSS:** `src/index.html` is the single source of truth for CSS `<link>` and JS `<script>` load order. The same `src/` runs on GitHub Pages, inside Electron (`electron/main.js`), and bundled into a single offline portable HTML file (`dist-web/JP_Trip_Planner.html`).
- **Dynamic Asset Discovery:** `scripts/build-standalone.js`, `scripts/test-planner.js`, and `scripts/export-feb2027-files.js` dynamically parse `<link>` / `<script>` tags from `src/index.html`. Any new stylesheet or script added to `src/index.html` is automatically bundled and tested.
- **Zero External Runtime Dependencies:** Never add npm frontend frameworks, CDN scripts, or paid map APIs. All charts (Tab 4 Donut & Daily Spend Velocity) and the Japan map (47 prefectures + 1,747 MLIT municipalities) are pure inline SVG + CSS so the app works 100% offline.
- **Backward Compatibility (Never Break):**
  - `localStorage` state key: `jpTripPlanner_v5_state`
  - Portable preset schema: `jp-trip-planner-preset-v2` (`.jptrip.json`)
  - Keep `window.APP_VERSION` (`src/js/utils.js`), `package.json`, `electron/main.js` smoke probe, and `README.md` in sync on every version bump.
- **Data & Precision Rules:**
  - Store JPY amounts as integers (`Math.round`); convert FX via minor units (`window.convertJpyToCurrency`).
  - Keep restaurant official homepages (`url`, non-Tabelog) strictly separate from Tabelog review URLs (`tabelogUrl`).
  - Never interpolate dynamic text/IDs/URLs directly into inline `onclick="..."` string literals — use `data-*` attributes with `window.escapeAttr(...)` / `window.escapeHtml(...)` and `window.safeUrl(...)`.
  - Never overwrite intentionally empty `timeSlots: []` (Clean Blank wizard); only auto-generate starter slots when `!Array.isArray(d.timeSlots)`.
  - Never re-add `customBlank` to `PRESET_CATALOG_META` (use the `➕ New` wizard).

---

## 2. Module Map

- **`src/domain/`** (Pure, zero DOM, zero `window.state`):
  - `date-utils.js` — local YYYY-MM-DD math, day reindexing, season detection.
  - `schema.js` — JSDoc contracts (`TimeSlot`, `TripDay`, `HotelStay`, `BudgetSummary`), allowlisted `normalizeAppState`, `validatePresetEnvelopeV2`.
  - `budget-engine.js` — `computeBudgetSummaryPure`, `computeRegionalGroundSpend`, `convertJpyToCurrency`.
  - `rail-engine.js` — precomputed `O(P × D)` JR/regional rail pass evaluator.
  - `itinerary-model.js` — `createTripDay`, weather tips, `analyzeTimeSlotIssues`, `reconcileDayStayIntoHotels`.
  - `link-resolver.js` (`v3.1.0`) — `buildGoogleMapsSearchUrl` (free zero-API-key deep-links), `parseTimeMinutes`, `computeSlotDurationMinutes`, `formatDurationLabel`, `computeTripCountdown`, `resolveSlotLinks`, `buildReverseLinkIndex`, `buildInterDayTransitConnector`, `computeDailyBudgetSeries`.
- **`src/data/`**:
  - `tohoku22.js`, `presets.js`, `preset-tokyo-kobe-spring.js`, `preset-helpers.js`, `feb2027-preset.js` — 8 built-in presets + pre-seeded `userpreset_feb2027_16d`, all hydrated with dynamic catalog links via `hydrateDatasetSlotLinks`.
  - `japan-geo.js`, `gazetteer.js`, `japan-places-index.js`, `romanization.js` — all 47 prefectures + 1,747 MLIT municipalities and false-positive place guards.
  - `prefectures-catalog.js`, `cities-catalog.js`, `hotels-catalog.js`, `catalogs.js` — curated offline gourmet, transit, guide, and 3–4★ hotel catalogs.
- **`src/js/`**:
  - `utils.js`, `fx-service.js`, `excel-export.js`, `themes.js`, `state.js`, `preset-manager.js`, `preset-io.js`, `app.js`.
  - `wizard-map.js`, `wizard-picker.js`, `map-geo.js`, `map.js`, `map-interact.js`.
  - `schedule-slots.js`, `schedule-actions.js`, `plan-modal.js` (`v3.1.0`), `render-timeline.js` (`v3.1.0`), `render-schedule.js`.
  - `render-chrome.js`, `render-overview.js`, `render-hotels.js`, `render-budget.js`, `render-rail.js`, `render-extras.js`.
- **`src/styles/`**: `themes.css`, `layout.css`, `map.css`, `schedule.css`, `timeline.css` (`v3.1.0`), `budget.css` (`v3.1.0`), `components.css`.

---

## 3. Key UI Design Decisions (`v3.1.0`)

- **4-Season Light/Dark Theme System:** All UI components inherit CSS custom properties (`--bg`, `--surface`, `--surface-alt`, `--ink`, `--ink-muted`, `--accent`, `--indigo`, `--forest`, `--gold`, `--border`) across Sakura, Summer, Autumn, Winter + Dark Mode, with full `EN ⇄ JP` bilingual support.
- **Tab 2 (Schedule) Master–Detail Timeline + Collapse-to-Edit:**
  - Default mode (`state.scheduleViewMode === "timeline"`): Editorial Day-by-Day vertical rail with countdown pill (`Today · In X days`), 6-category legend, proportional duration-weighted category color bars (`.tl-cat-bar`), and inter-day transit connector cards.
  - Day Detail mode (`"day"`): Clicking a day opens the Hourly Day Detail view with a floating top Day-Picker strip, Day Hero stats, inline `✏️ Edit Day` panel, vertical hourly rail, and bottom `+ Add Plan` + prev/next day nav.
  - Compact/Edit mode (`"compact"`): Triggered via **`⊟ Collapse to Edit List`** (and reversed via **`⊞ Expand Timeline`**) for rapid multi-day inline editing.
- **Clickable Item Detail Modal & Two-Way Cross-Tab Linking (`plan-modal.js`):**
  - Clicking any hourly plan opens `#planDetailModalBackdrop` with `📍 Open in Google Maps` (free deep-link), separated `🍽️ Tabelog` / `🌐 Official Website` / `📖 Reference` CTAs, cross-tab jump pills (Hotels, Gourmet, Rail/Bus, Guides, Shopping, Day Budget, Map), and inline `✏️ Edit Plan & Links` with an entity picker.
  - Reverse links: Hotels (Tab 3), Gourmet (Tab 6), Access (Tab 7), and Guides (Tab 8) display clickable `🗓️ D#` chips jumping straight into Tab 2 Day Detail, plus `📍 Maps` links on Hotels/Gourmet/Map Place Cards.
- **Tab 4 (Budget & Analytics) Dashboard (`render-budget.js` + `budget.css`):**
  - Pure-SVG TravelSpend/Wanderlog-inspired dashboard: 4 Hero cards (All-In Total, Daily Average, Per Person / Peak Spend Day, Budget Cap Burn-Rate Gauge), Interactive SVG Category Donut Chart (click to jump to tab), Daily Spend Velocity Stacked Bar Chart with dashed daily-average line (click bar to highlight ledger row), Regional breakdown, and clickable Day/Hotel ledger links.
- **Offline SVG Map (Tab 1):** Keep the 1,747-municipality offline SVG map (no Leaflet/OSM or GSI raster tiles); pair it with free `📍 Open in Google Maps` deep-links and `🕒 Day X Timeline →` / `🗺️ Show on Map` two-way jumps.

---

## 4. Local Verification & Release Toolchain (Windows PowerShell)

```powershell
$env:Path = "E:\AntiGravity Projects\.nodejs\node-v24.22.3-win-x64;" + $env:Path
$env:npm_config_cache = "E:\AntiGravity Projects\.cache\npm"
$env:ELECTRON_CACHE = "E:\AntiGravity Projects\.cache\electron"
$env:ELECTRON_BUILDER_CACHE = "E:\AntiGravity Projects\.cache\electron-builder"
$env:CSC_IDENTITY_AUTO_DISCOVERY = "false"

npm.cmd run check
npm.cmd test
node scripts/export-feb2027-files.js
npm.cmd run build:win
```

Run Electron `--smoke-test` via `cmd /c` redirecting output to a temp log outside the repo on `npx.cmd electron . --smoke-test`, `dist\win-unpacked\JP Trip Planner.exe --smoke-test`, and `dist\JP Trip Planner <ver>.exe --smoke-test`. Never commit `dist/` or `dist-web/` binaries. Tag releases as `vX.Y.Z`, push `main` + tag, verify `pages.yml` and `release.yml`, and upload both Feb 2027 itinerary files (`itineraries/Winter_Sakura_16d_Feb2027.{jptrip.json,xlsx}`) to the GitHub Release (`--clobber --latest`).
