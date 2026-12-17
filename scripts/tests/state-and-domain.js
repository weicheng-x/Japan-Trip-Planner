const assert = require("node:assert/strict");

module.exports = function({ ctx, getEl, srcDir }) {
  // 36. v3.0.0 Dynamic Live FX Service (manual, cache, fallback)
  assert.strictEqual(typeof ctx.fetchLiveFxRates, "function", "fetchLiveFxRates must be exposed");
  assert.strictEqual(typeof ctx.getCachedFxEntry, "function", "getCachedFxEntry must be exposed");
  assert.strictEqual(typeof ctx.refreshFxRate, "function", "refreshFxRate must be exposed");
  assert.strictEqual(ctx.APP_VERSION, require("../../package.json").version);
  // Manual override marks mode as manual
  const fxInp = getEl("fxRateInput");
  fxInp.value = "118.50";
  ctx.handleFxInput(fxInp, true);
  assert.strictEqual(ctx.state.fxRate, 118.5, "Manual FX edit must update state.fxRate");
  assert(
    ctx.state.fxManualOverride === true || ctx.state.fxRateSource === "manual" || getEl("fxStatusMeta").attrs["data-mode"] === "manual",
    "Manual FX edit must mark FX status as manual"
  );
  // Cached rate readback
  ctx.localStorage.setItem("jpTripPlanner_fx_cache_v1", JSON.stringify({
    fetchedAt: Date.now(),
    source: "test",
    rates: { SGD: 121.5, USD: 152.4 }
  }));
  const cachedEntry = ctx.getCachedFxEntry();
  assert(cachedEntry && cachedEntry.rates && Math.abs(cachedEntry.rates.USD - 152.4) < 0.01, "getCachedFxEntry must return fresh cached entry");

  // 37. Wave 1 & Wave 2 Architecture Audit Regression Checks
  // Dead exports removed
  assert.strictEqual(ctx.getBudgetMultiplier, undefined, "Dead export getBudgetMultiplier must be removed");
  assert.strictEqual(ctx.detectCatalogKeysFromSchedule, undefined, "Dead export detectCatalogKeysFromSchedule must be removed");
  assert.strictEqual(ctx.saveCurrentAsCustomPreset, undefined, "Dead alias saveCurrentAsCustomPreset must be removed");
  assert.strictEqual(ctx.GOURMET_BY_LOC, undefined, "Dead global GOURMET_BY_LOC must be removed");
  assert.strictEqual(ctx.triggerImportTripJson, undefined, "Dead alias triggerImportTripJson must be removed");

  // Shared helpers
  assert.strictEqual(typeof ctx.sanitizeFilenameBase, "function", "sanitizeFilenameBase must be exposed");
  assert.strictEqual(typeof ctx.triggerBlobDownload, "function", "triggerBlobDownload must be exposed");
  assert.strictEqual(ctx.sanitizeFilenameBase("Tokyo/Kyoto:2027"), "Tokyo_Kyoto_2027", "sanitizeFilenameBase must replace unsafe filename characters with underscores");
  assert.strictEqual(ctx.sanitizeFilenameBase("", "fallback"), "fallback", "sanitizeFilenameBase must use fallback on empty input");

  // WebP hero assets
  assert(
    ctx.SEASON_ASSETS &&
    ["sakura", "summer", "autumn", "winter"].every(k => String(ctx.SEASON_ASSETS[k] || "").endsWith(".webp")),
    "All 4 SEASON_ASSETS must point to .webp files"
  );

  // Compacted JAPAN_CITY_PATHS integrity
  const cityPathVals = Object.values(ctx.JAPAN_CITY_PATHS || {});
  assert(cityPathVals.length >= 1765, `JAPAN_CITY_PATHS must have >= 1765 entries, got ${cityPathVals.length}`);
  assert.strictEqual(cityPathVals.filter(x => x && x.isShi).length, 792, "Compacted JAPAN_CITY_PATHS must preserve 792 shi");
  assert(cityPathVals.filter(x => x && x.isMuni).length >= 1747, "Compacted JAPAN_CITY_PATHS must preserve >= 1747 munis");
  assert.strictEqual(ctx.JAPAN_CITY_PATHS.achi_village.rawMuniJa, "阿智村", "Compacted JAPAN_CITY_PATHS must preserve rawMuniJa");

  // handleFxInput blank/zero blur restores currency default rate
  ctx.state.currencyCode = "SGD";
  fxInp.value = "";
  ctx.handleFxInput(fxInp, true);
  assert.strictEqual(ctx.state.fxRate, 122, "Blank FX blur must restore SGD default rate (122)");
  assert.strictEqual(ctx.state.fxManualOverride, false, "Blank FX blur must clear fxManualOverride");
  fxInp.value = "0";
  ctx.handleFxInput(fxInp, true);
  assert.strictEqual(ctx.state.fxRate, 122, "Zero FX blur must restore SGD default rate (122)");

  // updateTripDates caps trips > 60 days at 60 days
  ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
  ctx.updateTripDates("2026-04-01", "2026-08-01", { skipUndo: true, skipRender: true });
  assert.strictEqual(ctx.state.dataEn.days.length, 60, "updateTripDates must cap trips exceeding 60 days at 60");

  // switchTab preserves state._rev
  const revBeforeTab = ctx.state._rev;
  ctx.switchTab("budget", null);
  assert.strictEqual(ctx.state._rev, revBeforeTab, "switchTab must not bump state._rev");

  // computeRailPassMetrics returns dayRegions & preserves cache across unrelated state._rev bumps
  const railM1 = ctx.computeRailPassMetrics();
  assert(Array.isArray(railM1.dayRegions) && railM1.dayRegions.length === ctx.state.dataEn.days.length, "computeRailPassMetrics must return dayRegions matching days.length");
  ctx.state.shoppingList.push({ id: "w12_test", name: "Matcha", price: 1200, qty: 1, done: false });
  ctx.bumpStateRev();
  const railM2 = ctx.computeRailPassMetrics();
  assert.strictEqual(railM2, railM1, "computeRailPassMetrics must hit cache when only unrelated state (shoppingList/_rev) changes");

  // setLanguage resets active filter keys
  ctx.state.activeRegionKey = "PREF:tokyo";
  ctx.state.activeFoodKey = "tokyo";
  ctx.state.activeAccessKey = "tokyo";
  ctx.state.activeGuideKey = "tokyo";
  ctx.setLanguage("ja");
  assert.strictEqual(ctx.state.activeRegionKey, "ALL", "setLanguage must reset activeRegionKey");
  assert.strictEqual(ctx.state.activeFoodKey, "ALL", "setLanguage must reset activeFoodKey");
  assert.strictEqual(ctx.state.activeAccessKey, "ALL", "setLanguage must reset activeAccessKey");
  assert.strictEqual(ctx.state.activeGuideKey, "ALL", "setLanguage must reset activeGuideKey");
  ctx.setLanguage("en");

  // toggleDayDetail toggles expandedDays[1] & drawer class in place
  const drawer1 = getEl("day-detail-drawer-1");
  ctx.state.expandedDays[1] = true;
  drawer1.classList.add("open");
  ctx.toggleDayDetail(1);
  assert.strictEqual(ctx.state.expandedDays[1], false, "toggleDayDetail(1) must collapse day 1");
  assert(!drawer1.classList.contains("open"), "toggleDayDetail(1) must remove .open from #day-detail-drawer-1");

  // renderStaticChrome updates #tabBtnShopping badge
  ctx.renderStaticChrome();
  assert(getEl("tabBtnShopping").innerHTML.includes(`>${ctx.state.shoppingList.length}<`), "renderStaticChrome must update #tabBtnShopping count badge");

  // 38. Wave 3 Structural Refactor Regression Checks (ARCH-1, ARCH-2, ARCH-3)
  {
    const fsMod = require("fs");
    const pathMod = require("path");
    const vmMod = require("vm");
    const srcRoot = srcDir;

    // 38a. DOM-free pure-domain sandbox check (zero document, zero localStorage, zero window.state)
    const pureWin = {};
    const pureCtx = vmMod.createContext({
      window: pureWin,
      Math, Date, Number, String, Array, Object, JSON, RegExp, Set, Map, parseInt, parseFloat, isNaN, isFinite
    });
    ["date-utils.js", "schema.js", "state-schema.js", "budget-engine.js", "transit-model.js", "trip-model.js", "rail-engine.js", "itinerary-model.js"].forEach(f => {
      vmMod.runInContext(fsMod.readFileSync(pathMod.join(srcRoot, "domain", f), "utf8"), pureCtx, { filename: f });
    });
    assert.strictEqual(pureWin.addDaysYmd("2028-02-28", 1).ymd, "2028-02-29", "addDaysYmd must handle leap year Feb 29");
    assert.strictEqual(pureWin.addDaysYmd("2026-12-31", 1).ymd, "2027-01-01", "addDaysYmd must handle year rollover");
    assert.strictEqual(
      pureWin.shiftDateStringPreservingNote("2026-10-21 (late)", 3),
      "2026-10-24 (late)",
      "shiftDateStringPreservingNote must preserve parenthetical note"
    );
    const pureDay = pureWin.createTripDay({ day: 1, stay: 12000.6, travelBase: 2000, fun: 5000, jrOnly: 1500, totalAllLegs: 1000 });
    assert.strictEqual(pureDay.stay, 12001, "createTripDay must round integer JPY");
    assert.strictEqual(pureDay.totalAllLegs, 1500, "createTripDay must enforce totalAllLegs >= jrOnly");
    const pureBud = pureWin.computeBudgetSummaryPure({
      days: [pureDay],
      paxCount: 3,
      budgetMode: "per_person",
      shareHotelRoom: true,
      shoppingList: [{ price: 11000, qty: 1 }],
      taxFreeEnabled: true
    });
    assert.strictEqual(pureBud.stayGroup, 12001, "per_person + shareHotelRoom must keep stayGroup unscaled");
    assert.strictEqual(pureBud.funGroup, 15000, "per_person must scale funGroup by pax");
    assert.strictEqual(pureBud.taxFreeDiscount, 1000, "Tax-free discount must be floor(11000 / 11) = 1000");

    // 38b. src/data/catalogs.js layer purity check
    const catalogsSrc = fsMod.readFileSync(pathMod.join(srcRoot, "data", "catalogs.js"), "utf8");
    assert(!/\b(?:window\.state|saveState|showToast|renderAll|refreshActiveViews|document\.)\b/.test(catalogsSrc),
      "src/data/catalogs.js must contain zero state/UI/DOM references");

    // 38c. Budget ARCH-1 + UX Audit fix: computeRegionalGroundSpend scales consistently & reconciles intercity/pass bucket
    const regDays = [
      { day: 1, region: "Tokyo", stay: 10000, travelBase: 50000, fun: 3000 },
      { day: 2, region: "Tokyo", stay: 10000, travelBase: 2000, fun: 4000 },
      { day: 3, region: "Tokyo", stay: 0, travelBase: 50000, fun: 2000 }
    ];
    const regShared = pureWin.computeRegionalGroundSpend(regDays, { stayMult: 1, personMult: 3, railPassGroup: 36000 });
    assert.strictEqual(
      regShared.total,
      (10000 * 2 * 1) + ((50000 + 2000 + 50000 + 3000 + 4000 + 2000) * 3) + 36000,
      "computeRegionalGroundSpend must reconcile 100% with stay + all travel + railPass + fun"
    );
    const regTokyo = regShared.entries.find(e => e.label === "Tokyo");
    assert.strictEqual(regTokyo.amount, (10000 * 2 * 1) + ((2000 + 3000 + 4000 + 2000) * 3), "Tokyo city spend must exclude airport/pass bucket");
    const regUnshared = pureWin.computeRegionalGroundSpend(regDays, { stayMult: 3, personMult: 3 });
    assert.strictEqual(
      regUnshared.total,
      (10000 * 2 * 3) + ((50000 + 2000 + 50000 + 3000 + 4000 + 2000) * 3),
      "computeRegionalGroundSpend must scale stay by pax when shareHotelRoom=false"
    );

    // 38d. Rail Pass ARCH-1 + UX Audit fixes: trip-level syncedRailPassCost, idempotent flight-day sync & losing-pass guard
    ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
    ctx.state.dataEn.days = [
      ctx.createTripDay({ day: 1, date: "2026-10-21", dow: "Wed", region: "Sendai", routeJp: "Flight to Sendai ✈️", travelBase: 80000, jrOnly: 3000, totalAllLegs: 3000 }),
      ctx.createTripDay({ day: 2, date: "2026-10-22", dow: "Thu", region: "Aomori", routeJp: "Sendai to Aomori Shinkansen", travelBase: 15000, jrOnly: 15000, totalAllLegs: 15000 })
    ];
    ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
    ctx.selectJapanPass("jreast5");
    ctx.updatePassStartDay(1);
    const jreast5Price = ctx.computeRailPassMetrics().passPrice;
    // Losing pass (covered 18k < 30k pass) must prompt confirmation unless force:true
    ctx.syncRailFaresToBudget();
    assert(getEl("confirmModalBackdrop").classList.contains("open"), "Syncing a losing pass must open confirmation modal");
    ctx.closeConfirmModal();
    ctx.syncRailFaresToBudget({ force: true });
    const afterFirstSync = ctx.state.dataEn.days[0].travelBase;
    assert.strictEqual(afterFirstSync, 77000, "First sync on flight day must preserve ¥77,000 flight buffer without dumping passPrice onto Day 1");
    assert.strictEqual(ctx.state.syncedRailPassCost, jreast5Price, "Pass price must be stored on trip-level state.syncedRailPassCost");
    const bAfterSync = ctx.computeBudgetSummary();
    assert.strictEqual(bAfterSync.railPassGroup, jreast5Price * bAfterSync.personMult, "BudgetSummary must include railPassGroup scaled by personMult");
    ctx.syncRailFaresToBudget({ force: true });
    assert.strictEqual(ctx.state.dataEn.days[0].travelBase, afterFirstSync, "Repeated syncRailFaresToBudget must be idempotent on flight days");
    ctx.selectJapanPass("none");
    ctx.syncRailFaresToBudget({ force: true });
    assert.strictEqual(ctx.state.dataEn.days[0].travelBase, 80000, "Switching to No Pass and syncing must restore original ¥80,000 (flight + JR fare)");
    assert.strictEqual(ctx.state.syncedRailPassCost, 0, "Switching to No Pass must clear syncedRailPassCost");

    // applyPassWindowToSchedule scopeOk parity
    ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
    ctx.selectJapanPass("kansaiHiroshima5");
    ctx.updatePassStartDay(5); // Day 5 is Odawara->Kyoto Tokaido Shinkansen (excluded); Day 6-9 Kansai/Hiroshima (eligible)
    ctx.applyPassWindowToSchedule();
    assert.strictEqual(ctx.state.dataEn.days[4].passCovered, false, "applyPassWindowToSchedule must mark out-of-scope Tokaido Day 5 as passCovered=false");
    assert.strictEqual(ctx.state.dataEn.days[7].passCovered, true, "applyPassWindowToSchedule must mark eligible Hiroshima Day 8 as passCovered=true");

    // 38e. map-geo.js ARCH-2 purity check (zero mutation on day objects + Schedule badge still renders)
    const testDay = ctx.createTripDay({ day: 1, date: "2026-10-21", dow: "Wed", region: "AtlantisXYZ", routeJp: "AtlantisXYZ", hotel: "Mystery Hotel" });
    ctx.state.dataEn.days = [testDay];
    ctx.state.dataJa.days = [JSON.parse(JSON.stringify(testDay))];
    const locRes = ctx.resolveMatchedJapanLocations(ctx.state.dataEn.days, [], "schedule", "en");
    assert.strictEqual(locRes.dayUnrecognizedByDayNum[1].unrecognized, true, "resolveMatchedJapanLocations must flag AtlantisXYZ as unrecognized");
    assert.strictEqual(testDay._unrecognizedPlace, undefined, "resolveMatchedJapanLocations must NOT mutate day._unrecognizedPlace");
    ctx.getMatchedJapanLocations();
    assert.strictEqual(testDay._unrecognizedPlace, undefined, "getMatchedJapanLocations must NOT mutate day._unrecognizedPlace");
    ctx.renderItineraryCards();
    assert(getEl("itineraryList").innerHTML.includes("unrecognized-badge"), "Schedule cards must still render unrecognized-badge from selector output");

    // 38f. schema.js ARCH-3 allowlisted hydrator, prototype-pollution guard, snapshot & undo completeness
    const pollutedJson = '{"version":6,"__proto__":{"polluted":true},"evilExtra":123,"paxCount":-5,"fxRate":-10,"budgetTargetJpy":-500,"activeTab":"badtab","dataEn":{"days":[{"day":1,"stay":-100,"jrOnly":5000,"totalAllLegs":1000}]},"dataJa":{"days":[{"day":1,"stay":0}]}}';
    const okHydrate = ctx.applyStateFromParsed(JSON.parse(pollutedJson));
    assert.strictEqual(okHydrate, true, "applyStateFromParsed must accept valid-shaped JSON and sanitize bad fields");
    assert.strictEqual(({}).polluted, undefined, "Prototype pollution must be blocked");
    assert.strictEqual(ctx.state.evilExtra, undefined, "Unknown top-level keys must be stripped by allowlist");
    assert.strictEqual(ctx.state.paxCount, 1, "Negative paxCount must clamp to 1");
    assert(ctx.state.fxRate > 0, "Negative fxRate must restore positive default rate");
    assert.strictEqual(ctx.state.budgetTargetJpy, 0, "Negative budgetTargetJpy must clamp to 0");
    assert.strictEqual(ctx.state.activeTab, "overview", "Invalid activeTab must fall back to overview");
    assert.strictEqual(ctx.state.dataEn.days[0].stay, 0, "Negative day.stay must clamp to 0");
    assert.strictEqual(ctx.state.dataEn.days[0].totalAllLegs, 5000, "day.totalAllLegs must be clamped >= jrOnly");

    const badEnv = ctx.validatePresetEnvelopeV3({ schema: "jp-trip-planner-preset-v2", preset: {} });
    assert.strictEqual(badEnv.ok, false, "validatePresetEnvelopeV3 must reject old v2 schema");
    const goodEnv = ctx.validatePresetEnvelopeV3({ schema: "jp-trip-planner-preset-v3", preset: { dataEn: { days: [{ day: 1, stay: 5000 }] } } });
    assert.strictEqual(goodEnv.ok, true, "validatePresetEnvelopeV3 must accept v3 preset and synthesize missing dataJa");
    assert.strictEqual(goodEnv.preset.dataJa.days.length, 1, "validatePresetEnvelopeV3 must clone dataEn to dataJa when missing");

    ctx.state.customMapLocations = ["Kyoto", "Nara"];
    ctx.state.mapScopeMode = "customOnly";
    const snapObj = ctx.buildSnapshotFromActiveState("Test Snap", "テスト", null);
    assert.deepStrictEqual(snapObj.customMapLocations, ["Kyoto", "Nara"], "buildSnapshotFromActiveState must preserve customMapLocations");
    assert.strictEqual(snapObj.mapScopeMode, "customOnly", "buildSnapshotFromActiveState must preserve mapScopeMode");

    ctx.state.fxManualOverride = true;
    ctx.state.fxSource = "manual";
    ctx.pushUndoSnapshot("FX test");
    ctx.state.fxManualOverride = false;
    ctx.state.fxSource = "live";
    ctx.undoLastChange();
    assert.strictEqual(ctx.state.fxManualOverride, true, "undoLastChange must restore fxManualOverride");
    assert.strictEqual(ctx.state.fxSource, "manual", "undoLastChange must restore fxSource");
  }
};
