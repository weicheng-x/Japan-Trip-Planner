const assert = require("node:assert/strict");
const path = require("node:path");

module.exports = function({ ctx, getEl, srcDir, createDomSandbox }) {
  // v3.4.0: Architecture, Security & Performance Guardrail Tests (QW-1/3/4, PERF-1/4/5, ARCH-1)
  {
    // QW-1: CSV & Excel Sheet 5 include synced railPassGroup
    ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
    ctx.state.syncedRailPassCost = 30000;
    ctx.state.syncedRailPassNameEn = "JR East Tohoku Pass";
    ctx.state.syncedRailPassNameJa = "JR東日本パス";
    const csvOut = ctx.buildCsvPayload();
    const csvStr = typeof csvOut === "string" ? csvOut : (csvOut && csvOut.csv) || "";
    assert(csvStr.includes("JR East Tohoku Pass") && csvStr.includes("30000"), "CSV must include synced rail pass row");
    const xlsxOut = ctx.buildExcelWorkbookPayload();
    const xlsxText = Buffer.from(xlsxOut.bytes).toString("utf8");
    assert(xlsxText.includes("JR East Tohoku Pass") && xlsxText.includes("30000"), "Excel workbook must include synced rail pass");

    // QW-3: Field allowlists reject disallowed keys & safeUrl rejects javascript:
    ctx.updateDayField(0, "evilField", "hacked");
    assert.strictEqual(ctx.state.dataEn.days[0].evilField, undefined, "updateDayField must reject unknown field");
    const accCountBefore = ctx.state.dataEn.access.length;
    getEl("newAccessArea").value = "Tokyo";
    getEl("newAccessPlace").value = "Test Line";
    getEl("newAccessUrl").value = "javascript:alert(1)";
    getEl("newAccessNote").value = "Test";
    ctx.addAccessRow();
    assert.strictEqual(ctx.state.dataEn.access.length, accCountBefore, "addAccessRow must reject javascript: URL");
    getEl("newAccessUrl").value = "https://example.jp/bus";
    ctx.addAccessRow();
    assert.strictEqual(ctx.state.dataEn.access.length, accCountBefore + 1);
    const addedAcc = ctx.state.dataEn.access[0];
    ctx.updateAccessField(addedAcc.id, "evilKey", "bad");
    assert.strictEqual(addedAcc.evilKey, undefined, "updateAccessField must reject unknown field");

    // QW-4: Negative day costs clamped to 0 in computeBudgetSummaryPure
    const negSummary = ctx.computeBudgetSummaryPure({
      days: [{ day: 1, stay: -5000, travelBase: -2000, fun: -1000, travelActualAdd: -500 }],
      shoppingList: [],
      paxCount: 1,
      budgetMode: "group",
      shareHotelRoom: true,
      syncedLocalTransit: false,
      syncedRailPassCost: 0,
      taxFreeEnabled: false
    });
    assert.strictEqual(negSummary.stayGroup, 0, "Negative stay must clamp to 0");
    assert.strictEqual(negSummary.travelGroup, 0, "Negative travel must clamp to 0");
    assert.strictEqual(negSummary.funGroup, 0, "Negative fun must clamp to 0");
    assert.strictEqual(negSummary.unmergedTransitGroup, 0, "Negative unmerged transit must clamp to 0");

    // PERF-1: Memoized getDerivedHotelStays & buildReverseLinkIndex return cached refs and invalidate on mutation
    ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
    const h1 = ctx.getDerivedHotelStays(ctx.state.dataEn);
    const h2 = ctx.getDerivedHotelStays(ctx.state.dataEn);
    assert.strictEqual(h1, h2, "getDerivedHotelStays must return cached array when unchanged");
    ctx.state.dataEn.days[0].stay = (Number(ctx.state.dataEn.days[0].stay) || 0) + 500;
    const h3 = ctx.getDerivedHotelStays(ctx.state.dataEn);
    assert.notStrictEqual(h1, h3, "getDerivedHotelStays must invalidate when day stay changes");

    const r1 = ctx.buildReverseLinkIndex(ctx.state.dataEn);
    const r2 = ctx.buildReverseLinkIndex(ctx.state.dataEn);
    assert.strictEqual(r1, r2, "buildReverseLinkIndex must return cached index when unchanged");

    // PERF-4: Fake-timer 150ms debounce, visibilitychange/pagehide/beforeunload sync flush, presets key migration, fallback & undo dedupe
    const ft = createDomSandbox(srcDir, { fakeTimers: true });
    let primaryWrites = 0;
    const origSetItem = ft.ctx.localStorage.setItem;
    ft.ctx.localStorage.setItem = (k, v) => {
      if (k === ft.ctx.STORAGE_KEY) primaryWrites++;
      return origSetItem(k, v);
    };
    ft.ctx.state.customTitleEn = "Debounce Test 1";
    ft.ctx.saveState({ debounce: true });
    ft.ctx.state.customTitleEn = "Debounce Test 2";
    ft.ctx.saveState({ debounce: true });
    ft.advanceTimersByTime(100);
    assert.strictEqual(primaryWrites, 0, "Debounced saveState must not write before 150ms");
    ft.advanceTimersByTime(60);
    assert.strictEqual(primaryWrites, 1, "Multiple rapid debounced saveState calls must coalesce into 1 write at 150ms");
    const savedPrimary = JSON.parse(ft.storage.get(ft.ctx.STORAGE_KEY));
    assert.strictEqual(savedPrimary.savedCustomPresets, undefined, "Primary localStorage key must omit savedCustomPresets after presets key write");
    assert(Array.isArray(JSON.parse(ft.storage.get(ft.ctx.PRESETS_STORAGE_KEY))), "Presets key must store savedCustomPresets array");

    // visibilitychange === 'hidden' flushes pending debounced write synchronously
    primaryWrites = 0;
    ft.ctx.state.customTitleEn = "Flush On Hidden";
    ft.ctx.saveState({ debounce: true });
    assert.strictEqual(primaryWrites, 0);
    ft.ctx.document.visibilityState = "hidden";
    ft.dispatchDocumentEvent("visibilitychange");
    assert.strictEqual(primaryWrites, 1, "visibilitychange(hidden) must flush pending debounced write synchronously");
    assert.strictEqual(JSON.parse(ft.storage.get(ft.ctx.STORAGE_KEY)).customTitleEn, "Flush On Hidden");

    // pagehide & beforeunload flush pending debounced write synchronously
    primaryWrites = 0;
    ft.ctx.state.customTitleEn = "Flush On Pagehide";
    ft.ctx.saveState({ debounce: true });
    ft.dispatchWindowEvent("pagehide");
    assert.strictEqual(primaryWrites, 1, "pagehide must flush pending debounced write synchronously");

    primaryWrites = 0;
    ft.ctx.state.customTitleEn = "Flush On Beforeunload";
    ft.ctx.saveState({ debounce: true });
    ft.dispatchWindowEvent("beforeunload");
    assert.strictEqual(primaryWrites, 1, "beforeunload must flush pending debounced write synchronously");

    // Fallback read from legacy primary key when jpTripPlanner_v6_presets is missing
    const legacyPreset = ft.ctx.state.savedCustomPresets[0];
    const legacyPrimaryObj = Object.assign({}, ft.ctx.state, { savedCustomPresets: [legacyPreset] });
    ft.storage.delete(ft.ctx.PRESETS_STORAGE_KEY);
    ft.storage.set(ft.ctx.STORAGE_KEY, JSON.stringify(legacyPrimaryObj));
    const loadedLegacy = ft.ctx.loadStateSync();
    assert.strictEqual(loadedLegacy, true, "loadStateSync must fall back to legacy primary savedCustomPresets");
    assert(ft.storage.has(ft.ctx.PRESETS_STORAGE_KEY), "loadStateSync must migrate legacy savedCustomPresets to PRESETS_STORAGE_KEY");

    // Undo snapshot dedupe by _rev
    const revBefore = ft.ctx.state._rev;
    ft.ctx.pushUndoSnapshot("Snap 1");
    ft.ctx.pushUndoSnapshot("Snap 2 (same rev)");
    assert.strictEqual(ft.ctx.state._rev, revBefore);

    // PERF-5: Canonical presets use hotelMeta without legacy hotels[], while normalizeTripDataset still supports legacy hotels[]
    ["kansai8", "hokkaido7", "tokyoKobe11"].forEach(pid => {
      const raw = ctx.getPresetPayload(pid);
      assert(raw.dataEn.hotelMeta && typeof raw.dataEn.hotelMeta === "object", `${pid} must emit canonical hotelMeta`);
      assert.strictEqual(raw.dataEn.hotels, undefined, `${pid} must not emit legacy hotels[]`);
    });
    const legacyNorm = ctx.normalizeTripDataset({
      days: [{ day: 1, date: "2027-03-01", region: "Tokyo", hotel: "Legacy Inn", stay: 15000 }],
      hotels: [{ name: "Legacy Inn", checkIn: "2027-03-01", url: "https://legacy.example.jp/", access: "2m walk", highlights: "Onsen", bookingNote: "REF-99" }]
    });
    assert.strictEqual(legacyNorm.hotelMeta["legacy inn"].url, "https://legacy.example.jp/", "Legacy hotels[] must still normalize into hotelMeta");
    assert.strictEqual(legacyNorm.stayBookingRefs["2027-03-01|legacy inn"], "REF-99", "Legacy bookingNote must still normalize into stayBookingRefs");

    // ARCH-1: Pure zero-DOM domain sandbox loads all domain modules including link-resolver.js and safeUrl
    const vmMod = require("vm");
    const fsMod = require("fs");
    const pureCtx = { console, Math, Date, Number, String, Array, Object, JSON, RegExp, Set, Map, WeakMap, URL, parseInt, parseFloat, isNaN, isFinite, encodeURIComponent };
    pureCtx.window = pureCtx;
    vmMod.createContext(pureCtx);
    ["date-utils.js", "schema.js", "state-schema.js", "budget-engine.js", "transit-model.js", "trip-model.js", "rail-engine.js", "itinerary-model.js", "link-resolver.js"].forEach(f => {
      vmMod.runInContext(fsMod.readFileSync(path.join(srcDir, "domain", f), "utf8"), pureCtx, { filename: `domain/${f}` });
    });
    assert.strictEqual(pureCtx.safeUrl("https://example.jp"), "https://example.jp/");
    assert.strictEqual(pureCtx.safeUrl("javascript:alert(1)"), "");
    assert.strictEqual(typeof pureCtx.resizeTripDays, "function");
  }

  // v3.4.1: Seasonal Canvas Scroll Regression Test (no blank/blink frames when hero is scrolled off-screen)
  {
    const anim = createDomSandbox(srcDir);
    let bodyClears = 0;
    let bodyDraws = 0;
    let heroClears = 0;
    let heroDraws = 0;
    const makeTrackedCtx = (onClear, onDraw) => ({
      clearRect: () => { onClear(); },
      fillRect: () => {},
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      scale: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      bezierCurveTo: () => {},
      quadraticCurveTo: () => {},
      arc: () => {},
      fill: () => { onDraw(); },
      stroke: () => { onDraw(); },
      drawImage: () => { onDraw(); },
      createLinearGradient: () => ({ addColorStop: () => {} }),
      createRadialGradient: () => ({ addColorStop: () => {} })
    });
    const bodyCanvas = anim.getEl("bodySeasonalCanvas");
    const heroCanvas = anim.getEl("heroSeasonalCanvas");
    const trackedBodyCtx = makeTrackedCtx(() => { bodyClears++; }, () => { bodyDraws++; });
    const trackedHeroCtx = makeTrackedCtx(() => { heroClears++; }, () => { heroDraws++; });
    bodyCanvas.getContext = () => trackedBodyCtx;
    heroCanvas.getContext = () => trackedHeroCtx;
    anim.ctx.state.animationsPaused = false;

    const seasons = [
      { key: "sakura", date: "2027-04-01" },
      { key: "summer", date: "2027-07-15" },
      { key: "autumn", date: "2026-10-21" },
      { key: "winter", date: "2027-01-15" }
    ];
    let ts = 100;
    seasons.forEach(s => {
      anim.ctx.state.startDate = s.date;
      anim.ctx.applySeasonThemeFromStartDate();

      // Simulate scrolling midway down (hero off-screen)
      heroCanvas.parentElement = { getBoundingClientRect: () => ({ width: 1200, height: 320, bottom: -200 }) };
      anim.dispatchWindowEvent("scroll");
      for (let f = 0; f < 6; f++) {
        bodyClears = 0; bodyDraws = 0; heroClears = 0; heroDraws = 0;
        ts += 40;
        anim.flushAnimationFrame(ts);
        assert.strictEqual(bodyClears, 1, `${s.key} scrolled frame ${f}: bodyCanvas must clear exactly once`);
        assert(bodyDraws > 0, `${s.key} scrolled frame ${f}: bodyCanvas must draw particles immediately after clearing (no blank blink frame)`);
        assert.strictEqual(heroClears, 0, `${s.key} scrolled frame ${f}: off-screen heroCanvas must not clear`);
        assert.strictEqual(heroDraws, 0, `${s.key} scrolled frame ${f}: off-screen heroCanvas must not draw`);
      }

      // Simulate scrolling back to top (hero visible)
      heroCanvas.parentElement = { getBoundingClientRect: () => ({ width: 1200, height: 320, bottom: 320 }) };
      anim.dispatchWindowEvent("scroll");
      for (let f = 0; f < 2; f++) {
        bodyClears = 0; bodyDraws = 0; heroClears = 0; heroDraws = 0;
        ts += 40;
        anim.flushAnimationFrame(ts);
        assert.strictEqual(bodyClears, 1, `${s.key} top frame ${f}: bodyCanvas must clear exactly once`);
        assert(bodyDraws > 0, `${s.key} top frame ${f}: bodyCanvas must draw particles`);
        assert(heroDraws > 0, `${s.key} top frame ${f}: visible heroCanvas must resume drawing`);
      }
    });
  }
};
