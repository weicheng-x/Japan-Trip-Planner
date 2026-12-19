# AGENTS.md — JP Trip Planner Codebase & UI Architecture Guide

Persistent engineering and design reference for coding agents working on **JP Trip Planner** (`weicheng-x/Japan-Trip-Planner`, currently `v5.1.0`).

---

## 1. Core Architecture & Invariants

- **Zero-Bundler Plain JS/CSS:** `src/index.html` is the single source of truth for CSS `<link>` and JS `<script>` load order. The same `src/` runs on GitHub Pages, inside Electron (`electron/main.js`), and bundled into a single offline portable HTML file (`dist-web/JP_Trip_Planner.html`).
- **Dynamic Asset Discovery:** `scripts/build-standalone.js`, `scripts/test-planner.js`, and `scripts/export-feb2027-files.js` dynamically parse `<link>` / `<script>` tags from `src/index.html`. Any new stylesheet or script added to `src/index.html` is automatically bundled and tested.
- **Zero External Runtime Dependencies:** Never add npm frontend frameworks, CDN scripts, or paid map APIs. All charts (Tab 4 Donut & Daily Spend Velocity) and the Japan map (47 prefectures + 1,747 MLIT municipalities) are pure inline SVG + CSS so the app works 100% offline.
- **Canonical schema and persistence**
  - `localStorage` state key: `jpTripPlanner_v6_state` (`version: 6`) + split custom presets key `jpTripPlanner_v6_presets` (with 150ms trailing debounce & `visibilitychange`/`pagehide`/`beforeunload` sync flush)
  - Portable preset schema: `jp-trip-planner-preset-v3` (`.jptrip.json`, validated by `validatePresetEnvelopeV3`)
  - `days[]` is the single source of truth for nightly hotel stays, dates, and rates; Tab 3 derives chronological stay blocks via `deriveHotelStaysFromDays(days, hotelMeta, stayBookingRefs)`.
  - Strict canonical dataset fields across all presets (including `kyushu-feb2027-preset.js`): `access` (`id, area, day, place, url, note`), `guides` (`id, area, day, location, url, note`), `food` (`id, region, dish, place, url, tabelogScore, tabelogUrl, transitLevel, transitText, sourceTag, note, tried`), `prep` (`id, title, sub`), `hotelMeta` (`{ url, access, highlights }`), `stayBookingRefs` (`Record<"YYYY-MM-DD|hotelKey", string>`).
  - Never set inline `border-bottom:none` on outlined `<a class="btn">` links (`layout.css` handles `a.btn` borders cleanly).
  - `scripts/build-pages.js` writes HTML, hashed CSS and JS bundles and local assets to `dist-pages/`. The loading overlay in `src/index.html` hides after `bootPlanner()`.
  - Keep `window.APP_VERSION` (`src/js/utils.js`), `package.json`, `electron/main.js` smoke probe, and `README.md` in sync on every version bump.
- **Data & Precision Rules:**
  - Store JPY amounts as integers (`Math.round`); convert FX via minor units (`window.convertJpyToCurrency`).
  - Keep restaurant official homepages (`url`, non-Tabelog) strictly separate from Tabelog review URLs (`tabelogUrl`).
  - Never interpolate dynamic text/IDs/URLs directly into inline `onclick="..."` string literals — use `data-*` attributes with `window.escapeAttr(...)` / `window.escapeHtml(...)` and `window.safeUrl(...)`.
  - Never overwrite intentionally empty `timeSlots: []` (Clean Blank wizard); only auto-generate starter slots when `!Array.isArray(d.timeSlots)`.
  - Never re-add `customBlank` to `PRESET_CATALOG_META` (use the `➕ New` wizard).

---

## 2. Module map

Use `src/index.html` for the exact load order.

- `src/data/` contains the bilingual catalogues, offline map data, eight built-in trips and two seeded February 2027 trips. Untouched examples refresh on upgrade. Preserve personal copies and deletions.
- `src/domain/` stays independent of the DOM and global app state. `schema.js` and `state-schema.js` validate incoming records. `itinerary-model.js` constructs days, time slots and stays. `trip-model.js` reconciles shared facts and localized plan edits by slot ID. `trip-draft.js` handles entry, `transit-model.js` handles fares and `link-resolver.js` handles references. `date-utils.js`, `place-matcher.js` and `map-layout.js` handle seasons, offline place matching and geometry. Budget, rail and workbook calculations live here.
- `src/services/` holds persistence, Undo, FX, catalog sync, preset comparison and import/export. `excel-export.js` provides the shared export data. `xlsx-writer.js` writes the workbook. Print presentation lives in `src/js/render-print.js`.
- `src/js/` contains the planner, views and controllers. Use `delegated-events.js` for shared actions, `tool-view.js` for transient selections and `render-library.js` for resource lists. The day and slot editors use `schedule-drag.js` for reordering. `map-interact.js` moves one live map between Overview, day detail and the expanded viewer. `map-route.js` builds the route and `map-layer.js` draws it.
- `src/styles/` is ordered. Check responsive rules, selected and focused states and light and dark variants before pruning selectors.

## 3. Key UI decisions

- Maintain English and Japanese labels, four seasonal themes and dark mode through the shared colour variables. Motion defaults to paused and only runs over the visible cover when enabled.
- Itinerary supports All days (`timeline`), Day detail (`day`) and Edit list (`compact`). Add plans and changed start times in chronological order, preserving equal starts. Only starts before an earlier maximum end overlap. Dragging changes order without changing times. Sort by time is numeric and undoable.
- Use the plan modal to edit links and jump between stays, restaurants, transport, shopping, guides, budget and the map. Preserve translated text and keep the reverse day links.
- Derive stays chronologically. Merge adjacent nights, split return visits and keep each booking note with its nights. Hotel metadata is shared by name. Booking notes are optional. Display the group cost with the budget multiplier and keep editable quotes in input units.
- Budget includes category shares, a daily chart with selectable components, regional totals and an editable ledger. Keep flight and lump-sum allocations on their actual days. Use the same amounts in exports.
- Keep the 47-prefecture, 1,747-municipality offline SVG. Use small grouped markers, optional external Google Maps searches and two-way day links. Keep boundary attribution visible. Do not add Leaflet, OSM or GSI tiles.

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
npm.cmd run test:ui
node scripts/export-feb2027-files.js
npm.cmd run build:pages
npm.cmd run build:win
```

Run Electron `--smoke-test` via `cmd /c` redirecting output to a temp log outside the repo on `npx.cmd electron . --smoke-test`, `dist\win-unpacked\JP Trip Planner.exe --smoke-test`, and `dist\JP Trip Planner <ver>.exe --smoke-test`. Never commit `dist/` or `dist-web/` binaries. Tag releases as `vX.Y.Z`, push `main` + tag, verify `pages.yml` and `release.yml`, and upload both Feb 2027 itinerary pairs (`itineraries/{Winter_Sakura,Kyushu_Unique}_16d_Feb2027.{jptrip.json,xlsx}`) with the Windows executable and standalone HTML to the GitHub Release (`--clobber --latest`).
