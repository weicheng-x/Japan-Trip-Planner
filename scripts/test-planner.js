// Automated Regression & Self-Audit Test Suite for JP Trip Planner v3.0.0
const assert = require("assert");
const path = require("path");
const { createDomSandbox } = require("./lib/dom-sandbox");

const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");

function run() {
  const { ctx, getEl } = createDomSandbox(srcDir);

  // 1. Preset catalog check (8 built-in, no customBlank, pre-seeded Feb 2027)
  assert.strictEqual(ctx.PRESET_CATALOG_META.length, 8, "Expected 8 built-in presets");
  assert(!ctx.PRESET_CATALOG_META.some(p => p.id === "customBlank"), "customBlank must not be in dropdown");
  assert(ctx.state.savedCustomPresets.some(p => p.id === "userpreset_feb2027_16d"), "Feb 2027 preset must be pre-seeded");
  assert(ctx.state.savedCustomPresets.some(p => p.id === "userpreset_kyushu_unique_feb2027_v2"), "Kyushu Feb 2027 preset must be pre-seeded");

  // Verify every built-in preset renders cleanly without exceptions
  ctx.PRESET_CATALOG_META.forEach(meta => {
    ctx.loadTripPreset(meta.id, { skipUndo: true, force: true });
    ctx.renderAll();
    assert((ctx.state.dataEn.days || []).length >= 7, `${meta.id} should have days`);
    const rail = ctx.computeRailPassMetrics();
    assert(rail && rail.noPassEval.allSum >= 0, `${meta.id} rail metrics invalid`);
  });

  // 2. Formatting & CSV formula-injection guard
  assert.strictEqual(ctx.formatRegionLabel("Shirakawa-go", true), "Shirakawa-go");
  assert.strictEqual(ctx.formatRegionLabel("Onna-son", true), "Onna-son");
  assert.strictEqual(ctx.formatRegionLabel("Iwate-Aomori", true), "Iwate & Aomori");
  assert.strictEqual(ctx.formatRegionLabel("Tochigi-Ibaraki", true), "Tochigi & Ibaraki");
  assert.strictEqual(ctx.csvSafeCell("=SUM(A1:A2)"), `"'=SUM(A1:A2)"`);
  assert.strictEqual(ctx.csvSafeCell("+cmd"), `"'+cmd"`);
  assert.strictEqual(ctx.csvSafeCell("-123"), `"'-123"`);
  assert.strictEqual(ctx.csvSafeCell("@evil"), `"'@evil"`);
  assert.strictEqual(ctx.csvSafeCell('Hello "Kyoto"'), `"Hello ""Kyoto"""`);

  // 3. Exact 10% tax-free math (floor(gross / 11))
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  ctx.state.shoppingList = [{ id: "s1", name: "Watch", price: 11000, qty: 1, bought: false }];
  ctx.state.taxFreeEnabled = true;
  let bSum = ctx.computeBudgetSummary();
  assert.strictEqual(bSum.taxFreeDiscount, 1000, "¥11,000 tax-inclusive -> ¥1,000 tax");
  assert.strictEqual(bSum.shoppingNet, 10000);
  ctx.state.shoppingList = [{ id: "s2", name: "Snack", price: 4999, qty: 1, bought: false }];
  bSum = ctx.computeBudgetSummary();
  assert.strictEqual(bSum.taxFreeDiscount, 0, "< ¥5,000 must not trigger tax-free");
  ctx.state.shoppingList = [];
  ctx.state.taxFreeEnabled = false;

  // 4. XSS hardening on Custom Map Stop
  ctx.state.customMapLocations = [`Test');alert(1);//`];
  const mapHtml = ctx.buildInteractiveJapanMapHtml();
  assert(!mapHtml.includes("Test');alert(1);//'"), "Raw payload must never be inside onclick JS string");
  assert(mapHtml.includes('data-loc-id="unrec_custom_0"'), "Sanitized index-only id required");
  ctx.jumpToLocationFilter("unrec_custom_0", "Tokyo");
  ctx.state.customMapLocations = [];

  // 5. Title tag separation & no duplicate (XX days)
  assert.strictEqual(ctx.sanitizeTripDescriptor("[Autumn] Japan Autumn Foliage (22 days) AAAAA (22 days)"), "Japan Autumn Foliage AAAAA");
  assert.strictEqual(ctx.formatPresetLabel("Japan Autumn Foliage AAAAA", "2026-10-21", 22, false), "[Autumn] Japan Autumn Foliage AAAAA (22 days)");

  // 6. Fresh-itinerary multi-city Wizard (Clean Blank ¥0 & Empty Slots)
  getEl("newTripTitleInput").value = "Spring Tokyo Kyoto Draft";
  getEl("newTripStartInput").value = "2027-04-01";
  getEl("newTripDaysInput").value = "5";
  getEl("newTripCostMode").value = "blank";
  getEl("newTripEmptySlots").checked = true;
  getEl("newTripCityChips").querySelectorAll = () => [
    { classList: { contains: () => true }, dataset: { city: "Tokyo" } },
    { classList: { contains: () => true }, dataset: { city: "Kyoto" } }
  ];
  ctx.submitNewBlankTrip();
  delete getEl("newTripCityChips").querySelectorAll;

  assert.strictEqual(ctx.state.activePreset, "__draft__");
  assert.strictEqual(ctx.state.activeTab, "itinerary", "Wizard must switch user to Schedule tab");
  assert.strictEqual(ctx.state.dataEn.days.length, 5);
  const blankStays = ctx.getDerivedHotelStays(ctx.state.dataEn);
  assert.strictEqual(blankStays.length, 2, "Should derive 2 chained hotel stays (Tokyo + Kyoto)");
  assert.strictEqual(blankStays[0].checkIn, "2027-04-01");
  assert.strictEqual(blankStays[0].checkOut, "2027-04-03");
  assert.strictEqual(blankStays[1].checkIn, "2027-04-03");
  assert.strictEqual(blankStays[1].checkOut, "2027-04-05");
  assert.strictEqual(ctx.computeBudgetSummary().finalGrandTotalGroup, 0, "Clean blank mode must start at ¥0");
  assert.strictEqual(ctx.state.dataEn.days[0].timeSlots.length, 0, "Empty slots option must keep slots empty");
  assert(ctx.state.dataEn.food.some(f => /Kyoto/i.test(f.region)), "Multi-city wizard must populate Kyoto gourmet too");
  assert.strictEqual(ctx.isActiveTripDirty(), true);
  assert(getEl("btnSaveCustomPreset").textContent.includes("●"), "Save button must show unsaved indicator on draft");

  // Draft guard check on loadTripPreset without force
  ctx.loadTripPreset("tohoku22");
  assert.strictEqual(ctx.state.activePreset, "__draft__", "Draft guard must block unforced preset switch");
  assert(getEl("confirmModalBackdrop").classList.contains("open"), "Confirm modal must open for unsaved draft");
  ctx.closeAllModals();

  // 7. Save as New, Duplicate Guard, Overwrite, Dirty state reset
  getEl("savePresetNameInput").value = "Spring Tokyo Kyoto Draft";
  const created = ctx.confirmSaveAsNewPreset();
  assert(created && created.id.startsWith("userpreset_"));
  assert.strictEqual(ctx.isActiveTripDirty(), false);
  const countAfterNew = ctx.state.savedCustomPresets.length;

  // Duplicate save blocked
  const dup = ctx.confirmSaveAsNewPreset();
  assert.strictEqual(dup, null, "Duplicate name must be blocked");
  assert.strictEqual(ctx.state.savedCustomPresets.length, countAfterNew);

  // Bilingual custom text mirroring + Transit legs inline editor + Duplicate Day + Smart time slots
  ctx.updateDayField(0, "hotel", "APA Hotel Shinjuku");
  assert.strictEqual(ctx.state.dataJa.days[0].hotel, "APA Hotel Shinjuku", "Custom edit must mirror across EN/JA");
  assert.strictEqual(ctx.isActiveTripDirty(), true, "Editing saved preset marks dirty again");

  getEl("newLegInput_1").value = "Narita Express → Shinjuku (¥3,250)";
  ctx.addDayTransitLeg(0);
  assert.strictEqual(ctx.state.dataEn.days[0].legs[0], "Narita Express → Shinjuku (¥3,250)");
  assert.strictEqual(ctx.state.dataJa.days[0].legs[0], "Narita Express → Shinjuku (¥3,250)");
  ctx.removeDayTransitLeg(0, 0);
  assert.strictEqual(ctx.state.dataEn.days[0].legs.length, 0);

  ctx.duplicateDay(0);
  assert.strictEqual(ctx.state.dataEn.days.length, 6, "Duplicate Day should increase day count");
  assert.strictEqual(ctx.state.dataEn.days[1].date, "2027-04-02");

  // Starter fill & smart slot chaining
  ctx.fillStarterTimeSlots(0);
  assert(ctx.state.dataEn.days[0].timeSlots.length >= 3);
  const lastEnd = ctx.state.dataEn.days[0].timeSlots[ctx.state.dataEn.days[0].timeSlots.length - 1].timeTo;
  ctx.openScheduleDayDetail(1);
  assert(getEl("itineraryList").innerHTML.includes(`value="${lastEnd}"`), "Quick-add slot input must pre-fill from previous slot's timeTo");
  ctx.setScheduleViewMode("timeline");

  // Update dates shrink & clear check
  ctx.updateTripDates("2027-04-01", "2027-04-05");
  assert.strictEqual(ctx.state.dataEn.days.length, 5);
  assert.strictEqual(ctx.state.passStartDay, 1);

  // Overwrite keeps count unchanged
  getEl("savePresetNameInput").value = "Spring Tokyo Kyoto Renamed";
  const updated = ctx.confirmOverwritePreset();
  assert.strictEqual(updated.id, created.id);
  assert.strictEqual(ctx.state.savedCustomPresets.length, countAfterNew);
  assert.strictEqual(ctx.isActiveTripDirty(), false);

  // 8. Auto-populate gourmet/transit/guides from schedule changes (no duplicates)
  ctx.updateDayRegionAndMap(3, "Kanazawa");
  const sync1 = ctx.syncRegionalCatalogsFromSchedule();
  assert(sync1.foodAdded > 0 && sync1.guidesAdded > 0, "Kanazawa food & guides should auto-merge");
  const sync2 = ctx.syncRegionalCatalogsFromSchedule();
  assert.strictEqual(sync2.foodAdded + sync2.accessAdded + sync2.guidesAdded, 0, "Second sync must add 0 duplicates");

  // 9. Derived Hotel Timeline metadata & stay booking ref persistence
  const staysBeforeMeta = ctx.getDerivedHotelStays(ctx.state.dataEn);
  assert(staysBeforeMeta.length >= 2);
  ctx.updateHotelMetaField(staysBeforeMeta[0].hotelKey, "url", "https://example-hotel.jp/");
  ctx.updateStayBookingNote(staysBeforeMeta[0].stayKey, "CONF-9988");
  const staysAfterMeta = ctx.getDerivedHotelStays(ctx.state.dataEn);
  assert.strictEqual(staysAfterMeta[0].url, "https://example-hotel.jp/", "Hotel metadata URL must persist");
  assert.strictEqual(staysAfterMeta[0].bookingNote, "CONF-9988", "Per-stay booking ref must persist");

  // 10. Undo snapshot completeness (subtitle, mapLocations, fxRate)
  ctx.state.fxRate = 122;
  ctx.pushUndoSnapshot("test-undo");
  ctx.state.fxRate = 150;
  ctx.state.customSubtitleEn = "Changed Subtitle";
  ctx.state.customMapLocations = ["Sapporo"];
  ctx.undoLastChange();
  assert.strictEqual(ctx.state.fxRate, 122);
  assert.notStrictEqual(ctx.state.customSubtitleEn, "Changed Subtitle");
  assert.strictEqual(ctx.state.customMapLocations.length, 0);

  // 11. Feb 2027 16-Day Itinerary + Accurate Rail Pass Optimizer (no Nagoya, no false Kansai Wide recommendation)
  ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
  ctx.renderAll();
  const febDays = ctx.state.dataEn.days;
  assert.strictEqual(febDays.length, 16);
  assert.strictEqual(ctx.state.startDate, "2027-02-21");
  assert.strictEqual(ctx.state.endDate, "2027-03-08");
  assert.strictEqual(ctx.state.shoppingList.length, 0);
  const allFebStr = JSON.stringify({ days: ctx.state.dataEn.days, hotels: ctx.state.dataEn.hotels, food: ctx.state.dataEn.food });
  assert(!/nagoya/i.test(allFebStr), "Nagoya must be completely excluded");

  const febRail = ctx.computeRailPassMetrics();
  assert(!febRail.bestAlt || febRail.bestAlt.eval.netSavings <= 0,
    `Feb 2027 must NOT falsely recommend Kansai Wide Pass over Tokaido/Hokuriku cross-border rides (got ${febRail.bestAlt && febRail.bestAlt.pass.id} saving ${febRail.bestAlt && febRail.bestAlt.eval.netSavings})`);

  // Test goldenRoute: kansaiHiroshima5 SHOULD save on Osaka<->Hiroshima & Haruka, NOT claim Day 5 Odawara->Kyoto Tokaido Shinkansen
  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  const grRail = ctx.computeRailPassMetrics();
  assert(grRail.bestAlt && grRail.bestAlt.pass.id === "kansaiHiroshima5" && grRail.bestAlt.eval.netSavings > 0, "Golden Route should recommend kansaiHiroshima5");
  // Test syncRailFaresToBudget preserves flight + reflects pass savings
  ctx.selectJapanPass("kansaiHiroshima5");
  ctx.updatePassStartDay(6);
  ctx.syncRailFaresToBudget();
  assert.strictEqual(ctx.state.dataEn.days[7].travelBase, 0, "Day 8 Hiroshima covered by Kansai-Hiroshima Pass -> ¥0 out-of-pocket after sync");
  assert.strictEqual(ctx.state.dataEn.days[5].travelBase, 600, "Pass start Day 6 keeps only non-JR Kyoto local (¥600) while pass price (¥17,000) is tracked at trip level");
  assert.strictEqual(ctx.state.syncedRailPassCost, 17000, "Synced Kansai-Hiroshima pass price (¥17,000) stored on trip-level state.syncedRailPassCost");

  // 12. Share / Export (.jptrip.json + .xlsx OOXML ZIP verification)
  ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
  const presetExport = ctx.buildPresetExportPayload();
  assert.strictEqual(presetExport.envelope.schema, "jp-trip-planner-preset-v3");
  assert.strictEqual(presetExport.envelope.appVersion, ctx.APP_VERSION);
  assert.strictEqual(ctx.APP_VERSION, "3.4.1");
  const xlsx = ctx.buildExcelWorkbookPayload();
  assert(xlsx.bytes.length > 20000);
  assert.strictEqual(xlsx.bytes[0], 0x50);
  assert.strictEqual(xlsx.bytes[1], 0x4B);

  // 13. Critique 2: All 47 Prefectures + 32 Requested Priority Cities + Complete City Catalogs
  assert.strictEqual(ctx.JAPAN_PREFECTURES.length, 47, "Expected all 47 Japan prefectures");
  assert.strictEqual(Object.keys(ctx.PREFECTURE_CATALOGS).length, 47, "Expected all 47 prefecture catalogs");
  const reqCityKeys = [
    "hachinohe", "shin_aomori", "hirosaki", "kaminoyama_onsen", "kinugawa_onsen",
    "nyuto_onsen", "arima_onsen", "izu", "atami", "hamamatsu", "naha", "hakone",
    "shizuoka", "yokohama", "azumino", "hakuba", "takasaki", "nikko", "sado_island",
    "matsushima", "zao", "tsuruoka", "sapporo", "chitose", "asahikawa", "rebun_island",
    "matsue", "shimonoseki", "kurashiki", "awaji_island", "takamatsu", "matsuyama"
  ];
  reqCityKeys.forEach(ck => {
    const p = ctx.CITY_CATALOGS[ck];
    assert(p, `Missing priority city catalog: ${ck}`);
    assert(p.food.length >= 3 && p.food.length <= 4, `${ck} food count out of range: ${p.food.length}`);
    assert(p.access.length >= 1 && p.access.length <= 2, `${ck} access count out of range`);
    assert(p.guides.length >= 1 && p.guides.length <= 2, `${ck} guides count out of range`);
  });
  Object.entries(Object.assign({}, ctx.PREFECTURE_CATALOGS, ctx.CITY_CATALOGS)).forEach(([k, p]) => {
    assert(p.food.length >= 3 && p.food.length <= 4, `${k} food invalid len ${p.food.length}`);
    assert(p.access.length >= 1 && p.access.length <= 2, `${k} access invalid len`);
    assert(p.guides.length >= 1 && p.guides.length <= 2, `${k} guides invalid len`);
    p.food.forEach((f, idx) => {
      assert(f.url && !f.url.includes("tabelog.com"), `${k} food[${idx}] url must be restaurant homepage`);
      assert(f.tabelogUrl && f.tabelogUrl.includes("tabelog.com"), `${k} food[${idx}] tabelogUrl must point to tabelog.com`);
    });
  });

  // 14. Critique 4: Forgiving Romanization & False Positive Guards
  ["Nyuto Onsen", "Nyuutou Onsen", "Nyuuto Onsen", "Nyutou Onsen", "Nyūtō Onsen"].forEach(variant => {
    const matched = ctx.findMatchingGazetteerStops(variant);
    assert(matched.some(m => m.id === "nyuto_onsen"), `Failed to recognize '${variant}' as nyuto_onsen`);
  });
  assert(ctx.findMatchingGazetteerStops("Sizuoka").some(m => m.id === "shizuoka"), "Sizuoka should match shizuoka");
  assert(ctx.findMatchingGazetteerStops("Simane").some(m => m.id === "pref_shimane"), "Simane should match Shimane Pref.");
  assert(ctx.findMatchingGazetteerStops("Matusima").some(m => m.id === "matsushima"), "Matusima should match matsushima");
  assert(ctx.findMatchingGazetteerStops("Kurasiki").some(m => m.id === "kurashiki"), "Kurasiki should match kurashiki");
  assert(ctx.findMatchingGazetteerStops("Shinaomori").some(m => m.id === "shin_aomori"), "Shinaomori should match shin_aomori");
  assert(!ctx.findMatchingGazetteerStops("Hotel Nikko Osaka").some(m => m.id === "nikko"), "Hotel Nikko must NOT trigger Nikko");
  assert(!ctx.findMatchingGazetteerStops("Saga-Arashiyama Bamboo Grove").some(m => m.id === "pref_saga" || m.id === "saga"), "Saga-Arashiyama must NOT trigger Saga Pref.");

  // 15. Critique 1: Un-lumped Cities, Tottori/Shimane Accuracy, Tab 2 Prefecture Grouping & Interactive Prefecture Zoom
  const kobeHits = ctx.findMatchingGazetteerStops("Kobe").map(m => m.id);
  assert(kobeHits.includes("kobe") && !kobeHits.includes("himeji") && !kobeHits.includes("arima_onsen"), "Kobe must not lump Himeji or Arima");
  const tottoriHits = ctx.findMatchingGazetteerStops("Tottori").map(m => m.id);
  assert(tottoriHits.includes("tottori_city") && !tottoriHits.includes("okayama_city"), "Tottori must map to tottori_city, not Okayama");
  const shimaneHits = ctx.findMatchingGazetteerStops("Shimane").map(m => m.id);
  assert(shimaneHits.includes("pref_shimane"), "Shimane must be recognized as pref_shimane");

  // Multi-stop Aomori + Miyagi schedule test
  ctx.state.mapScopeMode = "schedule";
  ctx.state.customMapLocations = [];
  ctx.state.focusedPrefId = null;
  ctx.state.activeRegionKey = "ALL";
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-04-01", dow: "Thu", region: "Hachinohe", routeJp: "Hachinohe Hasshoku Center", routeEn: "Market", hotel: "APA Hachinohe", stay: 8000, travelBase: 2000, fun: 3000, legs: [], timeSlots: [] },
    { day: 2, date: "2027-04-02", dow: "Fri", region: "Hirosaki", routeJp: "Hirosaki Castle Park", routeEn: "Cherry Blossoms", hotel: "APA Hirosaki", stay: 8000, travelBase: 1500, fun: 2000, legs: [], timeSlots: [] },
    { day: 3, date: "2027-04-03", dow: "Sat", region: "Mutsu Bay", routeJp: "Mutsu Bay & Oma Coast", routeEn: "Cape Oma", hotel: "Mutsu Hotel", stay: 8000, travelBase: 3000, fun: 4000, legs: [], timeSlots: [] },
    { day: 4, date: "2027-04-04", dow: "Sun", region: "Matsushima", routeJp: "Matsushima Bay Cruise", routeEn: "Three Views", hotel: "Matsushima Ryokan", stay: 12000, travelBase: 2000, fun: 4000, legs: [], timeSlots: [] },
    { day: 5, date: "2027-04-05", dow: "Mon", region: "Sendai", routeJp: "Sendai Castle & Gyutan", routeEn: "City Walk", hotel: "APA Sendai", stay: 8000, travelBase: 1000, fun: 3000, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  const mapStopsMulti = ctx.getMatchedJapanLocations().map(s => s.id);
  assert(mapStopsMulti.includes("hachinohe") && mapStopsMulti.includes("hirosaki") && mapStopsMulti.includes("mutsu_bay"), "All 3 Aomori stops must appear separately");
  assert(mapStopsMulti.includes("matsushima") && mapStopsMulti.includes("sendai"), "Matsushima and Sendai must appear separately");

  ctx.renderItineraryCards();
  const regPillsHtml = getEl("regionFilters").innerHTML;
  assert(regPillsHtml.includes("Aomori (3d)"), `Tab 2 must group Hachinohe/Hirosaki/Mutsu under Aomori (3d), got: ${regPillsHtml}`);
  assert(regPillsHtml.includes("Miyagi (2d)"), `Tab 2 must group Matsushima/Sendai under Miyagi (2d), got: ${regPillsHtml}`);
  const dayCardsHtml = getEl("itineraryList").innerHTML;
  assert(dayCardsHtml.includes("Aomori Pref.") && dayCardsHtml.includes("Miyagi Pref."), "Day cards must show prefecture badges");

  ctx.focusMapPrefecture("aomori");
  const aomoriZoomHtml = ctx.buildInteractiveJapanMapHtml();
  assert(aomoriZoomHtml.includes("Prefecture Zoom: Aomori (3 stops)"), "Focusing Aomori must display 3 stops zoomed header");
  assert(aomoriZoomHtml.includes("Back to Full Route"), "Focusing prefecture must render Back to Full Route button");
  ctx.focusMapPrefecture(null);
  const fullMapHtml = ctx.buildInteractiveJapanMapHtml();
  assert(fullMapHtml.includes('data-pref-id="aomori"') && fullMapHtml.includes("gmaps-pref has-stop") && fullMapHtml.includes("gmaps-pref-label"), "Full route map must include clickable Aomori prefecture boundary and multi-stop label");
  assert(!fullMapHtml.includes("<ellipse"), "Google Maps SVG must replace legacy ellipse circles with real boundaries");

  // 16. Critique 2: City Priority vs Prefecture Fallback Sync
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-05-01", dow: "Sat", region: "Matsue", routeJp: "Matsue Castle & Lake Shinji", routeEn: "Matsue", hotel: "Hotel Ichibata", stay: 9000, travelBase: 1000, fun: 3000, legs: [], timeSlots: [] },
    { day: 2, date: "2027-05-02", dow: "Sun", region: "Saga", routeJp: "Saga Prefecture Ceramic Tour", routeEn: "Saga", hotel: "Saga City Hotel", stay: 9000, travelBase: 2000, fun: 3000, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  ctx.state.dataEn.food = [];
  ctx.state.dataEn.access = [];
  ctx.state.dataEn.guides = [];
  ctx.state.dataJa.food = [];
  ctx.state.dataJa.access = [];
  ctx.state.dataJa.guides = [];
  const syncRes = ctx.syncRegionalCatalogsFromSchedule();
  assert(syncRes.detected.cityKeys.includes("matsue"), "Matsue should trigger city catalog");
  assert(!syncRes.detected.fallbackPrefIds.includes("shimane"), "Shimane prefecture fallback must NOT duplicate when Matsue matched");
  assert(syncRes.detected.fallbackPrefIds.includes("saga"), "Generic Saga day should fall back to Saga prefecture catalog");
  assert(ctx.state.dataEn.food.length >= 6, "Sync should populate gourmet items from Matsue + Saga");
  assert(ctx.state.dataEn.food.every(f => typeof f.id === "number" && f.transitText && f.sourceTag && f.tabelogUrl.includes("tabelog.com")), "Synced gourmet items must use exact UI fields and Tabelog links");

  // 17. Critiques 3 & 5: Offline (?) Disclaimer & Tabelog vs Restaurant Homepage Separation
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  ctx.renderOverviewTab();
  ctx.renderGourmet();
  ctx.renderAccessTable();
  ctx.renderGuidesTable();
  assert(getEl("overviewLeftCol").innerHTML.includes("info-tip-btn"), "Overview must include (?) offline data icon");
  assert(getEl("foodRegionPills").innerHTML.includes("info-tip-btn"), "Gourmet tab must include (?) offline data icon");
  assert(getEl("accessAreaPills").innerHTML.includes("info-tip-btn"), "Access tab must include (?) offline data icon");
  assert(getEl("guideAreaPills").innerHTML.includes("info-tip-btn"), "Guides tab must include (?) offline data icon");

  const tohokuGrid = getEl("gourmetGrid").innerHTML;
  assert(!tohokuGrid.includes("autoreserve.com") || tohokuGrid.indexOf("tabelog-badge") < tohokuGrid.indexOf("autoreserve.com"), "Gourmet rating badge must prioritize tabelog.com over autoreserve");
  const badgeHrefs = [...tohokuGrid.matchAll(/class="tabelog-badge"[\s\S]*?<a href="([^"]+)"/g)].map(m => m[1]);
  assert(badgeHrefs.length >= 5, "Tohoku Gourmet grid must render clickable rating links");
  badgeHrefs.forEach(u => assert(/^https:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i.test(u), `Rating badge must link to Tabelog, got: ${u}`));
  assert(ctx.resolveTabelogUrlForItem({ place: "Aomori Gyosai Center Main Market", region: "Aomori & Morioka", tabelogUrl: "https://autoreserve.com/x" }, false).includes("/en/aomori/"), "Aomori Gyosai Center must resolve to /en/aomori/");
  assert(ctx.resolveTabelogUrlForItem({ place: "Hasshoku Center Shichirin-mura", region: "Aomori & Morioka", tabelogUrl: "https://autoreserve.com/x" }, false).includes("/en/aomori/"), "Hasshoku Center must resolve to /en/aomori/");
  assert(ctx.resolveTabelogUrlForItem({ place: "Sobadokoro Azumaya Morioka Ekimae", region: "Aomori & Morioka", tabelogUrl: "https://autoreserve.com/x" }, false).includes("/en/iwate/"), "Azumaya Morioka must resolve to /en/iwate/");

  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  ctx.renderGourmet();
  const grGrid = getEl("gourmetGrid").innerHTML;
  const grBadges = [...grGrid.matchAll(/class="tabelog-badge"[\s\S]*?<a href="([^"]+)"/g)].map(m => m[1]);
  assert(grBadges.length >= 5 && grBadges.every(u => u.includes("tabelog.com")), "Golden Route rating badges must all point to Tabelog");
  assert(getEl("foodFormBar").innerHTML.includes("newFoodTabelogUrl"), "Gourmet add form must accept separate restaurant & Tabelog URLs");

  // 18. v2.3.0 Google Maps MLIT Geography & City vs Prefecture Highlight
  assert.strictEqual(Object.keys(ctx.JAPAN_PREF_PATHS || {}).length, 47, "MLIT geometry must include all 47 prefectures");
  assert(Object.keys(ctx.JAPAN_CITY_PATHS || {}).length >= 820, "MLIT geometry must include all 792 shi + curated tourist areas");
  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  ctx.selectMapLocationPin("kyoto", "PREF:kyoto");
  const kyotoHighlightHtml = ctx.buildInteractiveJapanMapHtml();
  assert(kyotoHighlightHtml.includes('data-highlight-scope="city"') && kyotoHighlightHtml.includes('data-city-id="kyoto"'), "Selecting common city (Kyoto) must highlight its exact city boundary");
  assert(kyotoHighlightHtml.includes('id="gmapsPlaceCard"') && kyotoHighlightHtml.includes("City Boundary Highlight"), "City selection must open Google Maps Place Card with city scope");

  // Uncommon city or prefectural stop falls back to whole prefecture boundary
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-06-01", dow: "Tue", region: "Shimane", routeJp: "Tsuwano & Iwami Ginzan Coast", routeEn: "Shimane", hotel: "Tsuwano Heritage Inn", stay: 10000, travelBase: 2000, fun: 4000, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  ctx.selectMapLocationPin("pref_shimane", "PREF:shimane");
  const shimaneHighlightHtml = ctx.buildInteractiveJapanMapHtml();
  assert(shimaneHighlightHtml.includes('data-highlight-scope="prefecture"') && shimaneHighlightHtml.includes('data-pref-id="shimane"'), "Prefectural/uncommon stop must highlight the entire prefecture boundary");
  assert(!shimaneHighlightHtml.includes('data-highlight-scope="city"'), "Prefectural fallback must not claim city scope");
  ctx.clearMapBoundarySelection();

  // 19. v2.3.0 Tab 1 "+ Add Stop & Day" -> Appends Latest Day in Tab 2 + 3-4 Star Hotel Catalog Defaults
  assert.strictEqual(Object.keys(ctx.CITY_HOTELS || {}).length, 80, "Hotels catalog must include all 80 priority cities");
  assert.strictEqual(Object.keys(ctx.PREFECTURE_HOTELS || {}).length, 47, "Hotels catalog must include all 47 prefectures");
  assert(!/hotel nikko/i.test(ctx.CITY_HOTELS.nikko.nameEn), "Nikko default hotel must never be Hotel Nikko trap");

  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  const daysBeforeAdd = ctx.state.dataEn.days.length;
  const endBeforeAdd = ctx.state.endDate;
  getEl("mapLocationInput").value = "Takayama";
  ctx.addCustomMapLocation();
  assert.strictEqual(ctx.state.dataEn.days.length, daysBeforeAdd + 1, "Adding map stop must automatically append a new latest day to Tab 2");
  assert.strictEqual(ctx.state.dataJa.days.length, daysBeforeAdd + 1, "JA schedule must stay synchronized on map-stop add");
  assert(ctx.state.endDate > endBeforeAdd, "Appending map stop must advance trip endDate by 1 day");
  const appendedDay = ctx.state.dataEn.days[ctx.state.dataEn.days.length - 1];
  const expectedTakayamaHotel = ctx.resolveDefaultHotelForLocation("Takayama");
  assert.strictEqual(appendedDay.hotel, expectedTakayamaHotel.nameEn, "Appended Takayama day must default to curated 3-4 star Takayama hotel");
  assert(appendedDay.stay > 0, "Estimated preset should populate nightly hotel rate on appended day");

  // Clean Blank ¥0 draft mode preserves stay === 0 while assigning real 3-4 star hotel
  getEl("newTripTitleInput").value = "Clean Blank Map Add";
  getEl("newTripStartInput").value = "2027-07-01";
  getEl("newTripDaysInput").value = "3";
  getEl("newTripCostMode").value = "blank";
  getEl("newTripEmptySlots").checked = true;
  getEl("newTripCityChips").querySelectorAll = () => [
    { classList: { contains: () => true }, dataset: { city: "Tokyo" } }
  ];
  ctx.submitNewBlankTrip();
  delete getEl("newTripCityChips").querySelectorAll;
  getEl("mapLocationInput").value = "Matsuyama";
  ctx.addCustomMapLocation();
  assert.strictEqual(ctx.state.dataEn.days.length, 4);
  const blankAddedDay = ctx.state.dataEn.days[3];
  assert.strictEqual(blankAddedDay.stay, 0, "Clean Blank ¥0 trip must preserve ¥0 stay rate when appending map stop");
  assert.strictEqual(blankAddedDay.hotel, ctx.CITY_HOTELS.matsuyama.nameEn, "Clean Blank day still defaults hotel name cleanly");

  // Direct region edit in Tab 2 resolves prefecture-level fallback hotel for non-common destinations
  ctx.updateDayRegionAndMap(1, "Shimane");
  assert.strictEqual(ctx.state.dataEn.days[1].hotel, ctx.PREFECTURE_HOTELS.shimane.nameEn, "Region edit to Shimane must resolve prefectural 3-4 star hotel");

  // Adding a prefecture/uncommon location via "+ Add Stop & Day" immediately opens full-prefecture Place Card
  getEl("mapLocationInput").value = "Shimane";
  ctx.addCustomMapLocation();
  const shimaneAddedMapHtml = ctx.buildInteractiveJapanMapHtml();
  assert(shimaneAddedMapHtml.includes('id="gmapsPlaceCard"') && shimaneAddedMapHtml.includes('data-highlight-scope="prefecture"') && shimaneAddedMapHtml.includes('data-pref-id="shimane"'), "Adding Shimane via map must auto-open Shimane prefecture highlight Place Card");

  // 20. v2.3.0 Drag-and-Drop Day Rearrangement & Sequential Re-dating + Undo
  ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
  const febDaysOrig = ctx.state.dataEn.days.map(d => d.routeJp);
  const day15Route = febDaysOrig[14];
  const day2Route = febDaysOrig[1];
  ctx.state.expandedDays = { 15: true };
  // Test direct drag-drop handler moving Day 15 (idx 14) -> Day 2 (idx 1)
  ctx.handleDayDragStart(14, { dataTransfer: { effectAllowed: "", setData() {} }, currentTarget: null });
  ctx.handleDayDrop(1, { preventDefault() {}, dataTransfer: { getData: () => "14" } });
  assert.strictEqual(ctx.state.dataEn.days[1].routeJp, day15Route, "Day 15 moved to Day 2 must sit at index 1");
  assert.strictEqual(ctx.state.dataEn.days[2].routeJp, day2Route, "Previous Day 2 must shift smoothly to Day 3");
  assert.strictEqual(ctx.state.expandedDays[2], true, "Expanded drawer state must follow moved day to Day 2");
  for (let i = 0; i < ctx.state.dataEn.days.length; i++) {
    assert.strictEqual(ctx.state.dataEn.days[i].day, i + 1, "Day numbers must remain strictly 1..N after reorder");
    const expectedDt = ctx.formatDateYMD(new Date(2027, 1, 21 + i));
    assert.strictEqual(ctx.state.dataEn.days[i].date, expectedDt, "Calendar dates must stay sequential after reorder");
  }
  ctx.undoLastChange();
  assert.strictEqual(ctx.state.dataEn.days[14].routeJp, day15Route, "Undo must revert drag-and-drop day reorder cleanly");

  // 21. v2.3.0 Memoization & Active-Tab Dirty Flush Optimization Checks
  const railCall1 = ctx.computeRailPassMetrics();
  const railCall2 = ctx.computeRailPassMetrics();
  assert.strictEqual(railCall1, railCall2, "Consecutive computeRailPassMetrics() calls without edits must hit memo cache");
  ctx.updateRailDayFare(1, "jr", 9800);
  const railCall3 = ctx.computeRailPassMetrics();
  assert.notStrictEqual(railCall1, railCall3, "Editing JR fare must invalidate rail metrics memo cache");

  ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
  const revBefore = ctx.state._rev;
  const dirty1 = ctx.isActiveTripDirty();
  const dirty2 = ctx.isActiveTripDirty();
  assert.strictEqual(dirty1, dirty2, "isActiveTripDirty() should agree across unchanged _rev");
  ctx.updateDayField(0, "hotel", "APA Hotel Test Optimization");
  assert(ctx.state._rev > revBefore, "saveState() must increment monotonic state._rev");
  assert.strictEqual(ctx.isActiveTripDirty(), true, "Dirty cache must invalidate on state._rev bump");

  ctx.switchTab("itinerary", null);
  ctx.renderActiveViews();
  assert(ctx._dirtyTabs && ctx._dirtyTabs.has("budget"), "renderActiveViews() on Schedule tab must defer hidden Budget tab in _dirtyTabs");
  ctx.switchTab("budget", null);
  assert(!ctx._dirtyTabs.has("budget"), "switchTab('budget') must flush deferred dirty Budget tab immediately");

  // 22. v2.0.0 12 Wizard Cities, Search, Map Picker & Smart Place Icons
  assert.strictEqual(
    ctx.WIZARD_CITIES.map(c => c.key).join(","),
    "Tokyo,Kyoto,Osaka,Hiroshima,Hakone,Kanazawa,Takayama,Aomori,Fukuoka,Sapporo,Okinawa,Sendai",
    "WIZARD_CITIES must match exact 12 city keys & order"
  );
  assert.strictEqual(ctx.getJapanPlaceIcon("achi_village"), "🌌", "Achi Village icon must be stargazing 🌌 instead of Nagano snow");
  assert.strictEqual(ctx.getJapanPlaceIcon("hokkaido"), "❄️");
  assert.strictEqual(ctx.getJapanPlaceIcon("niigata"), "❄️");
  assert.strictEqual(ctx.getJapanPlaceIcon("nagano"), "❄️");
  const achiSearchHits = ctx.searchAllJapanPlaces("Achi", 10);
  assert(achiSearchHits.some(x => x.id === "achi_village" && x.icon === "🌌"), "Searching 'Achi' must return Achi Village with 🌌 icon");
  const fuchuSearchHits = ctx.searchAllJapanPlaces("Fuchu", 10);
  assert(fuchuSearchHits.filter(x => /Fuchu/i.test(x.nameEn)).length >= 2, "Searching 'Fuchu' must list both Tokyo and Hiroshima options");
  const customWizPayload = ctx.buildBlankTripPayload({
    titleEn: "Alps Stars & Hokkaido",
    startDate: "2027-07-01",
    daysCount: 6,
    cities: ["Tokyo", "Achi Village", "Date (Hokkaido)"],
    costMode: "estimate"
  });
  assert(customWizPayload.dataEn.days.some(d => d.region === "Achi Village"), "buildBlankTripPayload must preserve custom searched/map cities");

  // 23. v2.0.0 All 792 Japanese Shi MLIT Geometry Coverage & Zero False Prose Positives
  const shiEntries = Object.values(ctx.JAPAN_CITY_PATHS || {}).filter(x => x && x.isShi);
  assert.strictEqual(shiEntries.length, 792, "JAPAN_CITY_PATHS must include all 792 Japanese shi");
  assert(shiEntries.every(x => typeof x.d === "string" && x.d.length > 5 && Array.isArray(x.bbox) && x.bbox.length === 4), "Every shi must have valid SVG path and bbox");
  assert(ctx.resolveLocationInputStops("Muko").some(x => x.prefId === "kyoto"), "Smallest city Muko-shi must resolve cleanly");
  assert(ctx.resolveLocationInputStops("Nakagawa").some(x => x.prefId === "fukuoka"), "Newest city Nakagawa-shi must resolve cleanly");
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  const tohokuStopIds = ctx.getMatchedJapanLocations().map(s => s.id);
  assert(!tohokuStopIds.includes("shi_date_fukushima") && !tohokuStopIds.includes("shi_date_hokkaido"), "Prose mentioning 'Date Masamune' must never trigger false Date City pin");

  // 24. v2.0.0 Ambiguous City Auto-Disambiguation & Bracket Prefecture Override
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-06-01", dow: "Tue", region: "Tokyo", routeJp: "Tokyo Arrival", routeEn: "", hotel: "Mitsui Garden Tokyo", stay: 15000, travelBase: 1000, fun: 4000, legs: [], timeSlots: [] },
    { day: 2, date: "2027-06-02", dow: "Wed", region: "Tokyo", routeJp: "Custom Day 2", routeEn: "", hotel: "Tokyo Hotel", stay: 12000, travelBase: 1000, fun: 3000, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  ctx.state.mapScopeMode = "schedule";
  ctx.state.customMapLocations = [];
  ctx.updateDayRegionAndMap(1, "Fuchu");
  assert.strictEqual(ctx.state.dataEn.days[1].region, "Fuchu (Tokyo)", "Bare 'Fuchu' must auto-correct to Fuchu (Tokyo)");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(ctx.state.dataEn.days[1]).id, "tokyo");
  ctx.updateDayRegionAndMap(1, "Fuchu (Hiroshima)");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(ctx.state.dataEn.days[1]).id, "hiroshima", "Changing brackets to Hiroshima must resolve Hiroshima Prefecture");
  const fuchuHiroStops = ctx.getMatchedJapanLocations().map(s => s.id);
  assert(fuchuHiroStops.includes("shi_fuchu_hiroshima"), "Fuchu (Hiroshima) must render shi_fuchu_hiroshima pin");
  assert(!fuchuHiroStops.includes("hiroshima"), "Fuchu (Hiroshima) must NOT leak Hiroshima City pin");

  getEl("mapLocationInput").value = "Date";
  ctx.addCustomMapLocation();
  const dateLast = ctx.state.dataEn.days[ctx.state.dataEn.days.length - 1];
  assert.strictEqual(dateLast.region, "Date (Hokkaido)", "Bare 'Date' via map add must auto-correct to Date (Hokkaido)");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(dateLast).id, "hokkaido");
  ctx.updateDayRegionAndMap(ctx.state.dataEn.days.length - 1, "Date (Fukushima)");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(ctx.state.dataEn.days[ctx.state.dataEn.days.length - 1]).id, "fukushima");

  // 25. v2.0.0 Interactive Map Quirks (Unplanned Pref Zoom, Keep Zoom on Popup Close, Zoom LOD Cities)
  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  ctx.focusMapPrefecture("shimane");
  const unplannedShimaneHtml = ctx.buildInteractiveJapanMapHtml();
  assert.strictEqual(ctx.state.focusedPrefId, "shimane", "Clicking unplanned prefecture must focus it without zooming out");
  assert(unplannedShimaneHtml.includes('data-highlight-scope="prefecture" data-pref-id="shimane"'), "Unplanned prefecture must highlight its whole MLIT boundary");
  assert(unplannedShimaneHtml.includes('id="gmapsPlaceCard"') && unplannedShimaneHtml.includes("Shimane Prefecture"), "Unplanned prefecture must display top-left Place Card");
  assert(!unplannedShimaneHtml.includes('viewBox="26 28 895 922"'), "Focusing unplanned prefecture must zoom viewBox to prefecture bbox");

  ctx.dismissMapPlaceCard();
  assert.strictEqual(ctx.state.mapPopupDismissed, true);
  assert.strictEqual(ctx.state.focusedPrefId, "shimane", "Closing Place Card popup must preserve current prefecture focus & zoom");

  // Zoomed Miyagi LOD must show individual municipalities inside Miyagi (e.g. Sendai, Matsushima)
  const miyagiLod = ctx.buildDynamicCityLayerContent({ vx: 615, vy: 345, vw: 58, vh: 60 }, true);
  assert(miyagiLod.html.includes("gmaps-muni-poly") && miyagiLod.html.includes('data-pref-id="miyagi"'), "Further zoom inside Miyagi must render city boundaries");
  assert(miyagiLod.html.includes("gmaps-muni-label"), "Further zoom inside Miyagi must reveal city labels");

  // 26. v2.0.0 Bug #4 Regression: Akiu in Schedule Must Point Map to Akiu (Miyagi), NOT Kawaguchiko
  ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
  ctx.updateDayRegionAndMap(1, "Akiu");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(ctx.state.dataEn.days[1]).id, "miyagi", "Akiu must register in Miyagi Prefecture");
  const febStopsAfterAkiu = ctx.getMatchedJapanLocations().map(s => s.id);
  assert(febStopsAfterAkiu.includes("akiu"), "Map must include Akiu pin in Miyagi");
  assert(!febStopsAfterAkiu.includes("kawaguchiko"), "Map must NOT falsely show Kawaguchiko after Day 2 region changed to Akiu");

  // 27. v2.1.0 Complete All-1,747 Municipalities (792 市 + 23 区 + 743 町 + 189 村) Zero-Gap Map Coverage
  const allMunisGeo = Object.values(ctx.JAPAN_CITY_PATHS || {}).filter(x => x && x.isMuni);
  assert.strictEqual(allMunisGeo.length, 1747, "JAPAN_CITY_PATHS must contain all 1,747 Japanese municipalities");
  assert.strictEqual(allMunisGeo.filter(x => x.muniType === "city").length, 792);
  assert.strictEqual(allMunisGeo.filter(x => x.muniType === "ward").length, 23);
  assert.strictEqual(allMunisGeo.filter(x => x.muniType === "town").length, 743);
  assert.strictEqual(allMunisGeo.filter(x => x.muniType === "village").length, 189);
  assert(allMunisGeo.every(x => typeof x.d === "string" && x.d.length > 5 && Array.isArray(x.bbox) && x.bbox.length === 4), "Every municipality must have valid SVG path & bbox");

  const yamagataMunis = ctx.getMunisForPrefecture("yamagata");
  assert.strictEqual(yamagataMunis.length, 35, "Yamagata Prefecture must have all 35 cities, towns & villages");
  assert(yamagataMunis.some(m => m.rawNameEn === "Mogami" && m.muniType === "town"), "Yamagata must include Mogami Town");
  assert(yamagataMunis.some(m => m.rawNameEn === "Oishida" && m.muniType === "town"), "Yamagata must include Oishida Town");
  assert(yamagataMunis.some(m => m.rawNameEn === "Okura" && m.muniType === "village"), "Yamagata must include Okura Village");

  // Deep zoom inside Yamagata (north + south viewports) must reveal towns & villages with labels
  const yamagataBbox = ctx.JAPAN_PREF_PATHS.yamagata.bbox;
  const ymNorth = { vx: yamagataBbox[0] - 2, vy: yamagataBbox[1] - 2, vw: 42, vh: 42 };
  const ymSouth = { vx: yamagataBbox[0] - 2, vy: yamagataBbox[1] + 22, vw: 42, vh: 42 };
  const ymLodN = ctx.buildDynamicCityLayerContent(ymNorth, true, "yamagata");
  const ymLodS = ctx.buildDynamicCityLayerContent(ymSouth, true, "yamagata");
  assert(ymLodN.html.includes("cho_mogami_yamagata") && ymLodN.html.includes("Mogami"), "Deep zoom in north Yamagata must render Mogami Town polygon & label");
  assert(ymLodS.html.includes("cho_takahata_yamagata") && ymLodS.html.includes("Takahata"), "Deep zoom in south Yamagata must render Takahata Town polygon & label");

  // Entering towns/villages in Schedule & Map must resolve prefecture, hotel & catalogs accurately
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-06-01", dow: "Tue", region: "Tokyo", routeJp: "Arrival", routeEn: "", hotel: "Tokyo Hotel", stay: 12000, travelBase: 500, fun: 3000, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  ctx.updateDayRegionAndMap(0, "Mogami");
  assert.strictEqual(ctx.getPrimaryPrefectureForDay(ctx.state.dataEn.days[0]).id, "yamagata", "Mogami Town must resolve to Yamagata Prefecture");
  assert.strictEqual(ctx.state.dataEn.days[0].hotel, ctx.PREFECTURE_HOTELS.yamagata.nameEn, "Town entry must default to Yamagata 3-4 star prefectural hotel");
  const syncResMogami = ctx.syncRegionalCatalogsFromSchedule();
  assert(syncResMogami.detected.allMatchedPrefs.includes("yamagata"), "Catalog sync must detect Yamagata for town-level stop");

  // Cross-prefecture colliding towns (e.g. Asahi) must auto-disambiguate cleanly without false prose matches
  const asahiDis = ctx.disambiguateLocationInput("Asahi", false);
  assert(asahiDis.corrected && /\(/.test(asahiDis.text) && asahiDis.alternatives.length >= 2, "Bare colliding town Asahi must auto-disambiguate with alternatives");
  assert.strictEqual(ctx.resolveLocationInputStops("Mogami (Yamagata)")[0].prefId, "yamagata");

  // 28. v2.1.0 Wizard Drag-and-Drop Route Reordering & Set-Based DOM Reconciliation
  ctx.openNewTripModal();
  ctx.renderNewTripWizardChips(["Tokyo", "Kyoto", "Osaka"]);
  assert.strictEqual(ctx.reorderWizardSelection(2, 0), true, "Dragging item 2 -> index 0 must succeed");
  const selBarAfterReorder = getEl("wizardSelectedBar").innerHTML;
  assert(selBarAfterReorder.includes('draggable="true"') && selBarAfterReorder.indexOf("Osaka") < selBarAfterReorder.indexOf("Tokyo"), "Wizard selected bar must show Osaka reordered before Tokyo");
  getEl("newTripDaysInput").value = "7";
  ctx.submitNewBlankTrip();
  assert(ctx.state.dataEn.days[0].region.includes("Osaka"), "New blank trip Day 1 must start at dragged-first stop Osaka");
  assert(ctx.state.dataEn.days[ctx.state.dataEn.days.length - 1].region.includes("Kyoto"), "New blank trip final day must end at Kyoto");

  // 29. v2.1.0 Wizard Enlarged Interactive Pan/Zoom Pick-by-Map
  ctx.openNewTripModal();
  ctx.setWizardPickerMode("map");
  const wizMapWrapHtml = getEl("wizardMapPickerWrap").innerHTML;
  assert(wizMapWrapHtml.includes('id="wizardJapanMapSvg"'), "Wizard Pick on Map must render full #wizardJapanMapSvg");
  assert(wizMapWrapHtml.includes("gmaps-zoom-controls"), "Wizard Pick on Map must render floating zoom controls");
  ctx.wizardSelectMapPref("yamagata");
  const ymWizHtml = getEl("wizardMapPickerWrap").innerHTML;
  assert(ymWizHtml.includes("cho_mogami_yamagata") && ymWizHtml.includes("cho_oishida_yamagata"), "Wizard map focused on Yamagata must show all towns & villages");
  ctx.wizardZoomMap(0.6);
  ctx.wizardTogglePlaceId("cho_mogami_yamagata");
  assert(getEl("wizardSelectedBar").innerHTML.includes("Mogami"), "Clicking town on wizard map must add Mogami to route");
  assert(getEl("wizardMapPickerWrap").innerHTML.includes("cho_mogami_yamagata"), "Selecting town must keep wizard zoomed view intact");
  ctx.wizardResetMapView();

  // 30. v2.2.0 Rail Pass Performance, Town/Region Override Scope & Badge Clear Fix
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  ctx.bumpStateRev(); // Force cold cache evaluation
  const tRailStart = performance.now();
  const coldRail = ctx.computeRailPassMetrics();
  const coldRailMs = performance.now() - tRailStart;
  assert(coldRailMs < 50, `computeRailPassMetrics cold compute must finish < 50ms on 22d trip (got ${coldRailMs.toFixed(2)}ms)`);
  assert(coldRail && coldRail.noPassEval.jrSum > 0);

  // Town-level Mogami must map to Yamagata -> eligible for jreast5; Akiu with _regionOverridden must not leak Kawaguchiko/Chubu
  ctx.state.dataEn.days = [
    { day: 1, date: "2027-06-01", dow: "Tue", region: "Mogami", _regionOverridden: true, routeJp: "Mogami River Boat", routeEn: "", hotel: "Yamagata Hotel", stay: 10000, travelBase: 18000, jrOnly: 18000, totalAllLegs: 18000, passCovered: false, legs: [], timeSlots: [] },
    { day: 2, date: "2027-06-02", dow: "Wed", region: "Akiu", _regionOverridden: true, routeJp: "Day 2: Old Kawaguchiko Express Bus", routeEn: "", hotel: "Akiu Hotel", stay: 10000, travelBase: 22000, jrOnly: 22000, totalAllLegs: 22000, passCovered: false, legs: [], timeSlots: [] }
  ];
  ctx.state.dataJa.days = JSON.parse(JSON.stringify(ctx.state.dataEn.days));
  ctx.selectJapanPass("jreast5");
  ctx.updatePassStartDay(1);
  const ovRail = ctx.computeRailPassMetrics();
  assert.strictEqual(ovRail.currentEval.coveredJrSum, 40000, "Mogami (Yamagata) & overridden Akiu (Miyagi) must both be covered by JR East Tohoku Pass without stale Kawaguchiko leak");
  ctx.syncRailFaresToBudget();
  assert.strictEqual(ctx.state.dataEn.days[0].passCovered, true);
  assert.strictEqual(ctx.state.dataEn.days[1].passCovered, true);

  // Switching to "none" and clicking Sync must clear passCovered badges
  ctx.selectJapanPass("none");
  ctx.syncRailFaresToBudget();
  assert.strictEqual(ctx.state.dataEn.days[0].passCovered, false, "Sync under No Rail Pass must clear passCovered badge on Day 1");
  assert.strictEqual(ctx.state.dataEn.days[1].passCovered, false, "Sync under No Rail Pass must clear passCovered badge on Day 2");

  // 31. v2.2.0 String Gourmet IDs, Filter Auto-Reset on Lang Switch, Integer Shopping & Minor-Unit FX
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  ctx.state.dataEn.food.unshift({
    id: "custom_food_str_1", region: "Tokyo", dish: "Str Ramen", place: "Menya Test",
    url: "", tabelogScore: "★ 3.7", tabelogUrl: "https://tabelog.com/tokyo/",
    transitLevel: "easy", transitText: "🟢 2m", sourceTag: "Custom", note: "Test", tried: false
  });
  ctx.state.dataJa.food.unshift(Object.assign({}, ctx.state.dataEn.food[0]));
  ctx.renderGourmet();
  assert(getEl("gourmetGrid").innerHTML.includes(`data-id="custom_food_str_1"`), "Gourmet card buttons must bind string IDs via data-id");
  ctx.toggleFoodTried("custom_food_str_1");
  assert.strictEqual(ctx.state.dataEn.food[0].tried, true, "toggleFoodTried must work with non-numeric string IDs");
  ctx.deleteFood("custom_food_str_1");
  assert(!ctx.state.dataEn.food.some(f => f.id === "custom_food_str_1"), "deleteFood must remove string-ID food item");

  // Filter auto-reset across Tabs 6/7/8 when language switches (EN region filter -> JP)
  const firstEnFoodReg = ctx.state.dataEn.food[0].region;
  const firstEnAccArea = ctx.state.dataEn.access[0].area;
  const firstEnGuideArea = ctx.state.dataEn.guides[0].area;
  ctx.filterFoodKey(firstEnFoodReg);
  ctx.filterAccessKey(firstEnAccArea);
  ctx.filterGuideKey(firstEnGuideArea);
  ctx.setLanguage("ja");
  assert.strictEqual(ctx.state.activeFoodKey, "ALL", "Switching EN->JP must reset stale Gourmet filter to ALL instead of showing empty grid");
  assert.strictEqual(ctx.state.activeAccessKey, "ALL", "Switching EN->JP must reset stale Access filter to ALL");
  assert.strictEqual(ctx.state.activeGuideKey, "ALL", "Switching EN->JP must reset stale Guides filter to ALL");
  assert(getEl("gourmetGrid").innerHTML.includes("food-card"), "Gourmet grid must remain populated after language switch");
  ctx.setLanguage("en");

  // Shopping integer yen rounding & minor-unit FX helper
  ctx.state.shoppingList = [];
  getEl("newShopName").value = "Matcha Tin";
  getEl("newShopPrice").value = "1250.7";
  getEl("newShopQty").value = "2";
  ctx.addShoppingItem();
  assert.strictEqual(ctx.state.shoppingList[0].price, 1251, "Shopping unit price must round to integer JPY");
  assert.strictEqual(ctx.convertJpyToCurrency(10000, 122), 81.97, "Minor-unit FX conversion must match rounded 2 d.p.");
  assert.strictEqual(ctx.convertJpyToCurrency(10000, 0), 0, "Zero FX rate must safely return 0");
  assert.notStrictEqual(ctx.makeUid("x"), ctx.makeUid("x"), "Back-to-back makeUid calls must never collide");

  // 32. v2.2.0 Undo Completeness, Expanded Drawer & Hotel Edge Cases
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  ctx.state.budgetMode = "per_person";
  ctx.state.paxCount = 3;
  ctx.state.shareHotelRoom = false;
  ctx.state.budgetTargetJpy = 450000;
  ctx.state.taxFreeEnabled = true;
  ctx.pushUndoSnapshot("Before reset test");
  ctx.state.budgetMode = "group";
  ctx.state.shareHotelRoom = true;
  ctx.state.budgetTargetJpy = 0;
  ctx.state.taxFreeEnabled = false;
  ctx.undoLastChange();
  assert.strictEqual(ctx.state.budgetMode, "per_person", "Undo must restore budgetMode");
  assert.strictEqual(ctx.state.shareHotelRoom, false, "Undo must restore shareHotelRoom");
  assert.strictEqual(ctx.state.budgetTargetJpy, 450000, "Undo must restore budgetTargetJpy");
  assert.strictEqual(ctx.state.taxFreeEnabled, true, "Undo must restore taxFreeEnabled");

  // deleteSpecificDay remaps expandedDays and clamps passStartDay; updateTripDates keeps hotel split notes
  ctx.state.expandedDays = { 2: true, 22: true };
  ctx.state.passStartDay = 22;
  let capturedConfirm = null;
  const origShowConfirm = ctx.showConfirmModal;
  ctx.showConfirmModal = (_t, _m, onConfirm) => { capturedConfirm = onConfirm; };
  ctx.deleteSpecificDay(0);
  assert(typeof capturedConfirm === "function");
  capturedConfirm();
  ctx.showConfirmModal = origShowConfirm;
  assert.strictEqual(ctx.state.dataEn.days.length, 21);
  assert.strictEqual(ctx.state.expandedDays[1], true, "Day 2 expanded drawer must shift down to Day 1 after deleting Day 1");
  assert.strictEqual(ctx.state.expandedDays[21], true, "Day 22 expanded drawer must shift down to Day 21");
  assert.strictEqual(ctx.state.expandedDays[22], undefined, "Deleted/stale Day 22 key must be cleaned up");
  assert.strictEqual(ctx.state.passStartDay, 21, "passStartDay must clamp to new day count after deletion");

  // Shifting trip start date shifts stayBookingRefs keys along with derived check-in dates
  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  const tStays0 = ctx.getDerivedHotelStays(ctx.state.dataEn);
  ctx.updateStayBookingNote(tStays0[0].stayKey, "BOOK-TOHOKU-1");
  ctx.updateTripDates("2026-10-22", null);
  const tStays1 = ctx.getDerivedHotelStays(ctx.state.dataEn);
  assert.strictEqual(tStays1[0].checkIn, "2026-10-22");
  assert.strictEqual(tStays1[0].bookingNote, "BOOK-TOHOKU-1", "Shifting startDate must keep stayBookingRefs attached to shifted stay");

  // 33. v2.2.0 Shared LOD Layer & Updated Overview Copy
  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  ctx.renderOverviewTab();
  assert(getEl("overviewLeftCol").innerHTML.includes("1,747 municipalities"), "Overview How-To copy must reflect 1,747 municipalities");
  const mainLodOut = ctx.buildDynamicCityLayerContent(ymNorth, true, "yamagata");
  assert(typeof ctx.renderMunicipalityLodLayer === "function" && mainLodOut.html.includes("cho_mogami_yamagata"), "Shared renderMunicipalityLodLayer must power both maps");

  // 34. v3.0.0 Deduplicated Map Pins (tohoku22, okinawa7) & Zero Akita on kyushu8
  ctx.loadTripPreset("kyushu8", { skipUndo: true, force: true });
  const kyushuStops = ctx.getMatchedJapanLocations();
  assert(!kyushuStops.some(s => s.prefId === "akita" || s.id === "nyuto"),
    `kyushu8 must have zero Akita/Nyuto false-positive pins, got: ${kyushuStops.map(s => s.id).join(",")}`);

  ctx.loadTripPreset("okinawa7", { skipUndo: true, force: true });
  const okinawaStops = ctx.getMatchedJapanLocations();
  assert(!okinawaStops.some(s => s.id === "shi_okinawa_okinawa"),
    `okinawa7 must not plot redundant generic shi_okinawa_okinawa alongside Naha, got: ${okinawaStops.map(s => s.id).join(",")}`);

  ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
  const tohokuStops = ctx.getMatchedJapanLocations();
  assert(!tohokuStops.some(s => s.id === "shi_saitama_saitama"),
    "tohoku22 must not plot redundant shi_saitama_saitama alongside Omiya");
  assert(!tohokuStops.some(s => s.id === "shi_yamagata_yamagata"),
    "tohoku22 must not plot redundant shi_yamagata_yamagata alongside Yamagata City");

  // 35. v3.0.0 New 11-Day Spring Tokyo -> Kobe Preset
  assert(ctx.PRESET_CATALOG_META.some(p => p.id === "tokyoKobe11"), "tokyoKobe11 must be in PRESET_CATALOG_META");
  ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
  assert.strictEqual(ctx.state.dataEn.days.length, 11, "tokyoKobe11 must have 11 days");
  assert.strictEqual(ctx.state.dataJa.days.length, 11, "tokyoKobe11 JA must have 11 days");
  assert(ctx.getDerivedHotelStays(ctx.state.dataEn).length >= 3, "tokyoKobe11 must derive curated hotels");
  const tkStops = ctx.getMatchedJapanLocations();
  assert(tkStops.some(s => s.prefId === "tokyo") && tkStops.some(s => s.prefId === "hyogo"),
    `tokyoKobe11 must span Tokyo to Hyogo/Kobe, got prefs: ${tkStops.map(s => s.prefId).join(",")}`);

  // 36. v3.0.0 Dynamic Live FX Service (manual, cache, fallback)
  assert.strictEqual(typeof ctx.fetchLiveFxRates, "function", "fetchLiveFxRates must be exposed");
  assert.strictEqual(typeof ctx.getCachedFxEntry, "function", "getCachedFxEntry must be exposed");
  assert.strictEqual(typeof ctx.refreshFxRate, "function", "refreshFxRate must be exposed");
  assert.strictEqual(ctx.APP_VERSION, "3.4.1", "APP_VERSION must be 3.4.1");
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
    const srcRoot = pathMod.resolve(__dirname, "..", "src");

    // 38a. DOM-free pure-domain sandbox check (zero document, zero localStorage, zero window.state)
    const pureWin = {};
    const pureCtx = vmMod.createContext({
      window: pureWin,
      Math, Date, Number, String, Array, Object, JSON, RegExp, Set, Map, parseInt, parseFloat, isNaN, isFinite
    });
    ["date-utils.js", "schema.js", "budget-engine.js", "rail-engine.js", "itinerary-model.js"].forEach(f => {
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

  // 39. UX Audit Remediation Regression Checks
  {
    // 39a. End Date < Start Date must NOT truncate itinerary
    ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
    assert.strictEqual(ctx.state.dataEn.days.length, 11);
    ctx.updateTripDates("2027-04-10", "2027-04-05");
    assert.strictEqual(ctx.state.dataEn.days.length, 11, "End < Start must preserve existing 11 days");

    // 39b. Shrinking populated days opens confirmation modal unless forceShrink:true
    ctx.updateTripDates(null, ctx.addDaysYmd(ctx.state.startDate, 4).ymd);
    assert(getEl("confirmModalBackdrop").classList.contains("open"), "Shrinking populated trip must open confirm modal");
    assert.strictEqual(ctx.state.dataEn.days.length, 11, "Shrinking must wait for confirmation");
    ctx.closeConfirmModal();

    // 39c. parseTransitLegMeta & addDayTransitLeg / removeDayTransitLeg bidirectional sync
    const jrMeta = ctx.parseTransitLegMeta("Odawara → Kyoto (JR Shinkansen) ¥11,500");
    assert.strictEqual(jrMeta.fare, 11500);
    assert.strictEqual(jrMeta.kind, "jr");
    const nonJrMeta = ctx.parseTransitLegMeta("Shinjuku → Hakone Odakyu Romancecar ¥6,500");
    assert.strictEqual(nonJrMeta.fare, 6500);
    assert.strictEqual(nonJrMeta.kind, "nonJr");

    ctx.state.dataEn.days[0].legs = [];
    ctx.state.dataEn.days[0].jrOnly = 0;
    ctx.state.dataEn.days[0].totalAllLegs = 0;
    ctx.state.dataEn.days[0].travelBase = 0;
    getEl("newLegInput_1").value = "Tokyo → Kyoto Shinkansen ¥14,170";
    getEl("newLegKind_1").value = "auto";
    getEl("newLegFare_1").value = "";
    ctx.addDayTransitLeg(0);
    assert.strictEqual(ctx.state.dataEn.days[0].jrOnly, 14170, "Adding JR leg with ¥ must sync jrOnly");
    assert.strictEqual(ctx.state.dataEn.days[0].totalAllLegs, 14170, "Adding JR leg with ¥ must sync totalAllLegs");
    assert.strictEqual(ctx.state.dataEn.days[0].travelBase, 14170, "Adding JR leg with ¥ must sync travelBase");
    ctx.removeDayTransitLeg(0, 0);
    assert.strictEqual(ctx.state.dataEn.days[0].jrOnly, 0, "Removing JR leg must subtract jrOnly");
    assert.strictEqual(ctx.state.dataEn.days[0].travelBase, 0, "Removing JR leg must subtract travelBase");

    // 39d. Tab 2 stay/hotel edits flow live into Tab 3 derived stays & clear stale hotelUrl
    ctx.state.dataEn.days[0].hotelUrl = "https://stale.example.com";
    ctx.updateDayField(0, "hotel", "Custom Shinjuku Inn");
    assert.strictEqual(ctx.state.dataEn.days[0].hotelUrl, "", "Editing hotel name must clear stale hotelUrl");
    ctx.updateDayField(0, "stay", 25000);
    const derivedAfterEdit = ctx.getDerivedHotelStays(ctx.state.dataEn);
    assert.strictEqual(derivedAfterEdit[0].name, "Custom Shinjuku Inn");
    assert.strictEqual(derivedAfterEdit[0].totalJpy, 25000, "Editing Day 1 stay must flow live into Tab 3 derived stay totalJpy");

    // 39e. analyzeTimeSlotIssues detects reversed, priority-overlap, and out-of-order slots
    const issues = ctx.analyzeTimeSlotIssues([
      { id: "s1", timeFrom: "10:00", timeTo: "12:00" },
      { id: "s2", timeFrom: "11:00", timeTo: "13:00" },
      { id: "s3", timeFrom: "15:00", timeTo: "13:00" },
      { id: "s4", timeFrom: "08:00", timeTo: "09:00" }
    ]);
    assert(!issues.overlapIds.has("s1") && issues.overlapIds.has("s2"), "Unified priority rule: s1 takes priority, s2 is marked Overlap");
    assert(issues.reversedIds.has("s3"), "Must detect reversed slot s3");
    assert.strictEqual(issues.outOfOrder, true, "Must detect out-of-order slot s4");

    // 39f. handlePaxInput clamps negative values to 1
    const paxEl = getEl("paxCountSelect");
    paxEl.value = "-5";
    ctx.handlePaxInput(paxEl, true);
    assert.strictEqual(ctx.state.paxCount, 1, "Negative pax input '-5' must clamp to 1");

    // 39g. Checklist button text is 'Add' and form closes on submit
    ctx.togglePrepAddForm(true);
    assert.strictEqual(getEl("btnUpdatePrepItem").textContent, "Add", "Checklist submit button must say 'Add'");
    getEl("prepInputTitle").value = "Reserve Shinkansen";
    getEl("prepInputDetails").value = "SmartEX";
    ctx.submitNewPrepItem();
    assert(!getEl("prepAddFormWrap").classList.contains("open"), "Checklist form must auto-close after submit");

    // 39h. Wizard days input clamping
    const wizDaysEl = getEl("newTripDaysInput");
    wizDaysEl.value = "61";
    ctx.wizardClampDaysInput(wizDaysEl);
    assert.strictEqual(wizDaysEl.value, "60", "Wizard days > 60 must clamp to 60 on blur");
    wizDaysEl.value = "0";
    ctx.wizardClampDaysInput(wizDaysEl);
    assert.strictEqual(wizDaysEl.value, "1", "Wizard days < 1 must clamp to 1 on blur");

    // 39i. + Add Day followed by single Undo restores exact day count
    const beforeAdd = ctx.state.dataEn.days.length;
    ctx.addItineraryDay();
    assert.strictEqual(ctx.state.dataEn.days.length, beforeAdd + 1, "addItineraryDay must add 1 day");
    ctx.undoLastChange();
    assert.strictEqual(ctx.state.dataEn.days.length, beforeAdd, "Single undoLastChange must revert addItineraryDay");
  }

  // 40. v3.1.0 UI Overhaul: Link Resolver, Master-Detail Timeline, Plan Modal, Budget Charts & Linked Presets
  {
    assert.strictEqual(ctx.APP_VERSION, "3.4.1", "APP_VERSION must be 3.4.1");
    assert(ctx.buildGoogleMapsSearchUrl("Hoto Fudo", "Kawaguchiko").includes("google.com/maps/search/?api=1&query="), "Google Maps URL builder must produce valid search URL");
    assert.strictEqual(ctx.buildGoogleMapsSearchUrl("", ""), "", "Empty Google Maps query must return empty string");
    assert.strictEqual(ctx.computeSlotDurationMinutes({ timeFrom: "11:46", timeTo: "13:30" }), 104, "11:46-13:30 must be 104m");
    assert.strictEqual(ctx.formatDurationLabel(104, true), "1h 44m");
    assert.strictEqual(ctx.formatDurationLabel(104, false), "1時間44分");

    const cdUp = ctx.computeTripCountdown("2027-02-21", "2027-03-08", new Date(2026, 11, 10));
    assert.strictEqual(cdUp.status, "upcoming");
    assert(cdUp.daysUntil > 0 && cdUp.labelEn.includes("In "));

    // Strict official URL vs Tabelog separation in resolveSlotLinks
    const sampleDs = {
      hotels: [{ name: "Test Hotel", region: "Tokyo", url: "https://hotel.example.com/" }],
      food: [{ id: "f1", region: "Tokyo", dish: "Ramen", place: "Ichiran", url: "https://ichiran.com/", tabelogUrl: "https://tabelog.com/en/tokyo/rstLst/?sw=Ichiran" }],
      guides: [{ id: "g1", area: "Tokyo", location: "Senso-ji", url: "https://www.senso-ji.jp/" }],
      access: [{ id: "a1", area: "Tokyo", place: "Tokyo Metro PDF", url: "https://www.tokyometro.jp/pdf" }],
      days: []
    };
    const mealRes = ctx.resolveSlotLinks(
      { id: "s1", category: "meal", desc: "Lunch at Ichiran", locTo: "Ichiran" },
      { day: 1, region: "Tokyo", stay: 10000, travelBase: 2000, fun: 5000 },
      sampleDs,
      true
    );
    assert.strictEqual(mealRes.officialUrl, "https://ichiran.com/", "Official restaurant URL must stay separate from Tabelog");
    assert(mealRes.tabelogUrl.includes("tabelog.com"), "Tabelog URL must resolve to tabelogUrl");
    assert(mealRes.googleMapsUrl.includes("google.com/maps/search"), "Google Maps URL must resolve");
    assert.strictEqual(mealRes.targetTab, "gourmet");

    // Tab 2 Timeline -> Day Detail -> Collapse to Edit List -> Timeline
    ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
    ctx.setScheduleViewMode("timeline");
    assert(getEl("itineraryList").innerHTML.includes("tl-cat-bar"), "Timeline view must render proportional category bars");
    assert(getEl("itineraryList").innerHTML.includes("tl-transit-card"), "Timeline view must render inter-day transit connectors");
    ctx.openScheduleDayDetail(3);
    assert.strictEqual(ctx.state.scheduleViewMode, "day");
    assert.strictEqual(ctx.state.selectedScheduleDay, 3);
    assert(getEl("itineraryList").innerHTML.includes("day-picker-bar"), "Day Detail view must render Day-Picker strip");
    assert(getEl("itineraryList").innerHTML.includes("hourly-rail"), "Day Detail view must render hourly rail");

    const day3FirstSlot = ctx.state.dataEn.days[2].timeSlots[0];
    ctx.openPlanDetailModal(2, day3FirstSlot.id);
    assert(getEl("planDetailModalBackdrop").classList.contains("open"), "Plan Detail Modal must open");
    assert(getEl("planDetailModalContent").innerHTML.includes("Open in Google Maps"), "Plan Detail Modal must include Google Maps CTA");
    ctx.closeAllModals();
    assert(!getEl("planDetailModalBackdrop").classList.contains("open"), "closeAllModals must close Plan Detail Modal");

    ctx.setScheduleViewMode("compact");
    assert.strictEqual(ctx.state.scheduleViewMode, "compact");
    assert(getEl("regionFilters").innerHTML.includes("Expand Timeline"), "Compact mode must show Expand Timeline button");
    ctx.setScheduleViewMode("timeline");

    // Tab 4 Budget Dashboard SVG Donut + Velocity Chart + Cap Gauge
    ctx.state.budgetTargetJpy = 500000;
    ctx.renderBudgetTable();
    assert(getEl("budgetHeroDashboard").innerHTML.includes("budget-cap-track"), "Budget hero must render Budget Cap Gauge");
    assert(getEl("budgetChartsGrid").innerHTML.includes("budget-donut-svg"), "Budget charts must render SVG Donut");
    assert(getEl("budgetChartsGrid").innerHTML.includes("budget-velocity-svg"), "Budget charts must render Daily Spend Velocity SVG");
    assert(getEl("budgetTableBody").innerHTML.includes("budget-day-row-1"), "Budget ledger must render clickable day rows");

    // All 8 built-in presets + Feb 2027 must have dynamically linked slots
    ctx.PRESET_CATALOG_META.forEach(meta => {
      ctx.loadTripPreset(meta.id, { skipUndo: true, force: true });
      const rev = ctx.buildReverseLinkIndex(ctx.state.dataEn);
      assert(Object.keys(rev.hotelDays).length > 0, `${meta.id} must have reverse-linked hotel days`);
      const hasAnyLinkedSlot = ctx.state.dataEn.days.some(d => (d.timeSlots || []).some(s => s.linkType));
      assert(hasAnyLinkedSlot, `${meta.id} must have dynamically linked timeSlots`);
    });
    ctx.loadTripPreset("userpreset_feb2027_16d", { skipUndo: true, force: true });
    const febRev = ctx.buildReverseLinkIndex(ctx.state.dataEn);
    assert(Object.keys(febRev.hotelDays).length >= 5, "Feb 2027 preset must have reverse-linked hotels");
    assert(Object.keys(febRev.foodDays).length >= 3, "Feb 2027 preset must have reverse-linked gourmet spots");
  }

  // 50. Canonical v3 Schema, JR Kyushu Pass Tiers & Kyushu Unique 16d Import
  {
    const fs = require("fs");
    const envCheck = ctx.validatePresetEnvelopeV3({
      schema: "jp-trip-planner-preset-v3",
      preset: {
        dataEn: {
          days: [{ day: 1, date: "2027-04-01", hotel: "Test APA", stay: 12000 }, { day: 2, date: "2027-04-02", hotel: "Test APA", stay: 12000 }],
          hotelMeta: { "test apa": { url: "https://apa.example.com/", access: "Near Stn", highlights: "Clean" } }
        },
        shoppingList: [{ id: "shop_1", name: "Tea", store: "Station", url: "https://example.com/", price: 1500, qty: 2, bought: true }]
      }
    }, ctx.CURRENCY_META);
    assert.strictEqual(envCheck.ok, true, "validatePresetEnvelopeV3 must accept canonical v3 preset");
    const derivedEnvStays = ctx.getDerivedHotelStays(envCheck.preset.dataEn);
    assert.strictEqual(derivedEnvStays.length, 1);
    assert.strictEqual(derivedEnvStays[0].perNightJpy, 12000);
    assert.strictEqual(derivedEnvStays[0].totalJpy, 24000);
    assert.strictEqual(envCheck.preset.shoppingList[0].bought, true);
    assert.strictEqual(envCheck.preset.shoppingList[0].store, "Station");

    ["kyushu3", "kyushu5", "kyushu7"].forEach(pid => {
      assert(ctx.JR_PASS_CATALOG.some(p => p.id === pid), `JR_PASS_CATALOG must include ${pid}`);
    });

    const kyushuPath = path.join(rootDir, "itineraries", "Kyushu_Unique_16d_Feb2027.jptrip.json");
    const rawText = fs.readFileSync(kyushuPath, "utf8");
    assert(!rawText.includes("TODO_ANTIGRAVITY"), "Kyushu preset must contain zero TODO_ANTIGRAVITY placeholders");
    ["Kozakibana", "Cape Sata", "Nankyu Ferry", "Kumamoto Castle"].forEach(dropped => {
      assert(!rawText.includes(dropped), `Dropped destination/item must not appear in Kyushu preset: ${dropped}`);
    });
    ["08:35", "15:00", "3,500", "Level 2"].forEach(audited => {
      assert(rawText.includes(audited), `Audited live finding must appear in Kyushu preset: ${audited}`);
    });
    const imp = ctx.applyImportedPresetText(rawText, { conflictMode: "overwrite" });
    assert(imp && imp.mode === "preset", "Kyushu preset must import cleanly");
    assert.strictEqual(ctx.state.dataEn.days.length, 16);
    assert.strictEqual(ctx.state.dataJa.days.length, 16);
    assert.strictEqual(ctx.state.fxRate, 124.66);
    assert.strictEqual(ctx.state.selectedPassId, "none");

    const derivedKyushuStays = ctx.getDerivedHotelStays(ctx.state.dataEn);
    assert.strictEqual(derivedKyushuStays.length, 8, "Kyushu must derive 8 chronological stays");
    const totalHotelNights = derivedKyushuStays.reduce((s, h) => s + h.nights, 0);
    const totalHotelJpy = derivedKyushuStays.reduce((s, h) => s + h.totalJpy, 0);
    const totalDayStay = ctx.state.dataEn.days.reduce((s, d) => s + d.stay, 0);
    assert.strictEqual(totalHotelNights, 15, "Kyushu preset must cover 15 hotel nights");
    assert.strictEqual(totalHotelJpy, 259150);
    assert.strictEqual(totalDayStay, totalHotelJpy, "Daily stay sum must match derived hotel totalJpy");

    // Verify exact non-overlapping day references for APA Kumamoto #1 (D9), Yamamizuki (D10), APA Kumamoto #2 (D11)
    assert.deepStrictEqual(Array.from(derivedKyushuStays[4].dayNums), [9], "APA Kumamoto #1 must reference only D9");
    assert.deepStrictEqual(Array.from(derivedKyushuStays[5].dayNums), [10], "Yamamizuki must reference only D10");
    assert.deepStrictEqual(Array.from(derivedKyushuStays[6].dayNums), [11], "APA Kumamoto #2 must reference only D11");
    assert.strictEqual(derivedKyushuStays[6].occurrenceNum, 2, "APA Kumamoto #2 must be marked as Return Stay (2/2)");

    // Verify Tabs 6, 7, 8 canonical fields on Kyushu (fixing blank Tabs 7 & 8)
    assert.strictEqual(ctx.state.dataEn.access.length, 15);
    assert.strictEqual(ctx.state.dataEn.guides.length, 18);
    assert.strictEqual(ctx.state.dataEn.food.length, 8);
    ctx.state.dataEn.access.forEach(a => assert(a.area && a.place && a.url, "Kyushu access item must have area, place, url"));
    ctx.state.dataEn.guides.forEach(g => assert(g.area && g.location && g.url, "Kyushu guide item must have area, location, url"));
    ctx.state.dataEn.food.forEach(f => assert(f.region && f.dish && f.place && f.transitText, "Kyushu food item must have region, dish, place, transitText"));

    const bSum = ctx.computeBudgetSummary();
    assert.strictEqual(bSum.shoppingGross, 12400, "Approved 7-item shoppingList must total ¥12,400");
    assert.strictEqual(bSum.finalGrandTotalGroup, 507050, "Grand total must equal ¥507,050");

    const railM = ctx.computeRailPassMetrics();
    assert.strictEqual(railM.passObj.id, "none", "Point-to-point beats JR Kyushu passes on Option 2 Improved");

    ctx.setLanguage("en");
    ctx.renderAll();
    const prepHtml = getEl("prepChecklistGrid").innerHTML;
    assert(prepHtml.includes("Open Booking / Portal"), "Prep checklist must render clickable prep[].url links");
    assert(!getEl("accessTableBody").innerHTML.includes("undefined"), "Tab 7 Kyushu table must not contain undefined");
    assert(!getEl("guidesTableBody").innerHTML.includes("undefined"), "Tab 8 Kyushu table must not contain undefined");
    ctx.setLanguage("ja");
    ctx.renderAll();
    ctx.setLanguage("en");
  }

  // Nav bar overflow menu (⋯) lists hidden tabs & toggles cleanly
  {
    const navBar = getEl("mainNavBar");
    const tabList = getEl("navTabList");
    navBar.clientWidth = 900;
    tabList.clientWidth = 650;
    tabList.scrollWidth = 1150;
    tabList.scrollLeft = 0;
    tabList.querySelectorAll = () => [
      { dataset: { tab: "overview" }, textContent: "1. Overview", offsetLeft: 0, offsetWidth: 130 },
      { dataset: { tab: "guides" }, textContent: "8. Sightseeing Guides", offsetLeft: 860, offsetWidth: 150 },
      { dataset: { tab: "shopping" }, textContent: "9. Shopping List", offsetLeft: 1015, offsetWidth: 135 }
    ];
    ctx.updateNavBarLayout();
    assert(navBar.classList.contains("compact-actions"), "Narrow nav bar must activate compact-actions");
    assert(navBar.classList.contains("has-tab-overflow"), "Overflowing tab list must set has-tab-overflow");
    assert(navBar.classList.contains("has-more-menu"), "Overflowing nav bar must show more menu button");
    ctx.toggleNavMoreMenu();
    assert(getEl("navMoreMenu").classList.contains("open"), "Clicking ⋯ must open navMoreMenu");
    assert(getEl("navMoreTabsSection").innerHTML.includes("8. Sightseeing Guides"), "Overflow menu must include hidden Tab 8");
    assert(getEl("navMoreTabsSection").innerHTML.includes("9. Shopping List"), "Overflow menu must include hidden Tab 9");
    ctx.closeNavMoreMenu();
    assert(!getEl("navMoreMenu").classList.contains("open"), "closeNavMoreMenu must close navMoreMenu");
    delete tabList.querySelectorAll;
  }

  // v3.3.0: Tab 2 Auto-Slotting, Priority Overlap Matrix, Hourly DnD, Tab 3 Split-Stay & Tab 6 Dynamic D#
  {
    // 1. Touching boundaries produce 0 overlaps
    const touching = [
      { id: "a", timeFrom: "09:00", timeTo: "10:00" },
      { id: "b", timeFrom: "10:30", timeTo: "11:30" }
    ];
    ctx.insertTimeSlotByStartTime(touching, { id: "c", timeFrom: "10:00", timeTo: "10:30" });
    assert.deepStrictEqual(touching.map(x => x.id), ["a", "c", "b"], "10:00-10:30 must slot between 09:00 and 10:30");
    assert.strictEqual(ctx.analyzeTimeSlotIssues(touching).overlapIds.size, 0, "Touching 10:00->10:00 and 10:30->10:30 must have 0 overlaps");

    // 2. Spilling duration (>30m): slots in between, subsequent 10:30-11:30 becomes Overlap
    const spill = [
      { id: "a", timeFrom: "09:00", timeTo: "10:00" },
      { id: "b", timeFrom: "10:30", timeTo: "11:30" }
    ];
    ctx.insertTimeSlotByStartTime(spill, { id: "c", timeFrom: "10:00", timeTo: "11:00" });
    assert.deepStrictEqual(spill.map(x => x.id), ["a", "c", "b"]);
    const spillOv = ctx.analyzeTimeSlotIssues(spill).overlapIds;
    assert(!spillOv.has("a") && !spillOv.has("c") && spillOv.has("b"), "Unified priority rule: b (10:30-11:30) gets Overlap");

    // 3. Multiple events starting at X (10:00): earliest added takes priority; earlier event (09:45-10:15) takes priority over 10:00
    const sameStart = [{ id: "x1", timeFrom: "10:00", timeTo: "11:00" }];
    ctx.insertTimeSlotByStartTime(sameStart, { id: "x2", timeFrom: "10:00", timeTo: "10:30" });
    ctx.insertTimeSlotByStartTime(sameStart, { id: "x3", timeFrom: "10:00", timeTo: "12:00" });
    assert.deepStrictEqual(sameStart.map(x => x.id), ["x1", "x2", "x3"]);
    const sameOv = ctx.analyzeTimeSlotIssues(sameStart).overlapIds;
    assert(!sameOv.has("x1") && sameOv.has("x2") && sameOv.has("x3"), "Earliest added at 10:00 takes priority; subsequent ones get Overlap");

    ctx.insertTimeSlotByStartTime(sameStart, { id: "early", timeFrom: "09:45", timeTo: "10:15" });
    assert.strictEqual(sameStart[0].id, "early", "09:45-10:15 must slot before 10:00");
    const earlyOv = ctx.analyzeTimeSlotIssues(sameStart).overlapIds;
    assert(!earlyOv.has("early") && earlyOv.has("x1") && earlyOv.has("x2") && earlyOv.has("x3"), "Earlier 09:45 takes priority; 10:00 becomes Overlap");

    // 4. Hourly drag-and-drop reorder preserves timings
    ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
    const d0Slots = ctx.state.dataEn.days[0].timeSlots;
    const orig0 = Object.assign({}, d0Slots[0]);
    const orig1 = Object.assign({}, d0Slots[1]);
    ctx.reorderDayTimeSlot(0, 1, 0);
    assert.strictEqual(ctx.state.dataEn.days[0].timeSlots[0].id, orig1.id);
    assert.strictEqual(ctx.state.dataEn.days[0].timeSlots[0].timeFrom, orig1.timeFrom, "Drag reorder must NOT alter timeFrom");
    assert.strictEqual(ctx.state.dataEn.days[0].timeSlots[0].timeTo, orig1.timeTo, "Drag reorder must NOT alter timeTo");
    assert.strictEqual(ctx.state.dataEn.days[0].timeSlots[1].id, orig0.id);

    // 5. Tab 3 split-stay on Tab 2 drag & auto-remerge
    const splitDays = [
      { day: 1, date: "2027-05-10", region: "Tokyo", hotel: "Hotel A", stay: 15000 },
      { day: 2, date: "2027-05-11", region: "Tokyo", hotel: "Hotel A", stay: 15000 },
      { day: 3, date: "2027-05-12", region: "Kyoto", hotel: "Hotel B", stay: 20000 },
      { day: 4, date: "2027-05-13", region: "Kyoto", hotel: "Hotel B", stay: 20000 }
    ];
    const beforeSplit = ctx.deriveHotelStaysFromDays(splitDays, { "hotel a": { url: "https://a.jp/", access: "Stn A", highlights: "" } }, {});
    assert.strictEqual(beforeSplit.length, 2);
    // Drag Day 3 (Hotel B) between Day 1 & Day 2 (Hotel A)
    const afterDragDays = [
      { day: 1, date: "2027-05-10", region: "Tokyo", hotel: "Hotel A", stay: 15000 },
      { day: 2, date: "2027-05-11", region: "Kyoto", hotel: "Hotel B", stay: 20000 },
      { day: 3, date: "2027-05-12", region: "Tokyo", hotel: "Hotel A", stay: 15000 },
      { day: 4, date: "2027-05-13", region: "Kyoto", hotel: "Hotel B", stay: 20000 }
    ];
    const afterSplit = ctx.deriveHotelStaysFromDays(afterDragDays, { "hotel a": { url: "https://a.jp/", access: "Stn A", highlights: "" } }, {});
    assert.strictEqual(afterSplit.length, 4, "Dragging Hotel B between Hotel A days must split into 4 chronological stays");
    assert.strictEqual(afterSplit[0].url, "https://a.jp/");
    assert.strictEqual(afterSplit[2].url, "https://a.jp/", "Shared hotel metadata URL must apply to both split stays");
    assert.strictEqual(afterSplit[2].occurrenceNum, 2, "Second Hotel A stay must be marked Return Stay (2/2)");

    // 6. Tab 6 dynamic D# updates on reorderItineraryDay
    ctx.loadTripPreset("userpreset_kyushu_unique_feb2027_v2", { skipUndo: true, force: true });
    const revBefore = ctx.buildReverseLinkIndex(ctx.state.dataEn);
    const hakataFoodId = "food_hakata_issou";
    const daysBefore = (revBefore.foodDays[hakataFoodId] || []).slice();
    assert(daysBefore.length > 0, "Hakata Issou must link to at least one day");
    const firstLinkedDayIdx = daysBefore[0] - 1;
    ctx.reorderItineraryDay(firstLinkedDayIdx, firstLinkedDayIdx + 1);
    const revAfter = ctx.buildReverseLinkIndex(ctx.state.dataEn);
    assert(revAfter.foodDays[hakataFoodId].includes(daysBefore[0] + 1), "Moving linked day must dynamically update Tab 6 D# chip");
  }

  // v3.2.3: Strict auto [Season] <Name> (N days) formatting + Detailed 16-day Kyushu slots + tokyoKobe11 hygiene
  {
    assert.strictEqual(
      ctx.formatPresetLabel("[Winter] XXX (5 days)", "2027-02-20", 5, false),
      "[Winter] [Winter] XXX (5 days) (5 days)",
      "formatPresetLabel must wrap user input literally without stripping [Season] or (N days)"
    );
    assert.strictEqual(
      ctx.formatPresetLabel("[Winter] XXX (5 days)", "2027-02-20", 6, false),
      "[Winter] [Winter] XXX (5 days) (6 days)",
      "formatPresetLabel must use actual day count (6 days) rather than user-typed (5 days)"
    );

    // Save a 6-day Winter trip with "[Winter] XXX (5 days)" and verify dropdown formatting
    ctx.loadTripPreset("hokkaido7", { skipUndo: true, force: true });
    ctx.state.startDate = "2027-02-20";
    ctx.state.dataEn.days = ctx.state.dataEn.days.slice(0, 6);
    ctx.state.dataJa.days = ctx.state.dataJa.days.slice(0, 6);
    getEl("savePresetNameInput").value = "[Winter] XXX (5 days)";
    ctx.confirmSaveAsNewPreset();
    ctx.populatePresetSelectDropdown();
    const selHtml = getEl("tripPresetSelect").innerHTML;
    assert(
      selHtml.includes("[Winter] [Winter] XXX (5 days) (6 days)"),
      "Dropdown must render saved preset as [Winter] [Winter] XXX (5 days) (6 days)"
    );

    // Kyushu preset dropdown label & all 16 days have >= 4 canonical detailed slots (EN & JA)
    assert(
      selHtml.includes("[Winter] Kyushu Nature, Shrines &amp; 36+3 (16 days)"),
      "Kyushu preset dropdown option must follow [Winter] <Name> (16 days)"
    );
    ctx.loadTripPreset("userpreset_kyushu_unique_feb2027_v2", { skipUndo: true, force: true });
    const validCats = new Set(["travel", "meal", "sightseeing", "stay", "meet", "shopping", "other"]);
    ["dataEn", "dataJa"].forEach(langKey => {
      const days = ctx.state[langKey].days;
      assert.strictEqual(days.length, 16, `${langKey} Kyushu must have 16 days`);
      days.forEach((d, idx) => {
        const slots = d.timeSlots || [];
        assert(slots.length >= 4, `${langKey} Kyushu Day ${idx + 1} must have >= 4 detailed slots (got ${slots.length})`);
        const cats = new Set();
        slots.forEach(s => {
          assert(s.timeFrom && s.timeTo && s.desc, `${langKey} Kyushu Day ${idx + 1} slot must have timeFrom, timeTo, desc`);
          assert(validCats.has(s.category), `${langKey} Kyushu Day ${idx + 1} slot has invalid category: ${s.category}`);
          cats.add(s.category);
        });
        assert(cats.size >= 2, `${langKey} Kyushu Day ${idx + 1} must have multiple distinct categories (not just sightseeing)`);
      });
    });

    // tokyoKobe11 slots must never contain "undefined"
    ctx.loadTripPreset("tokyoKobe11", { skipUndo: true, force: true });
    const tkSlotsJson = JSON.stringify(ctx.state.dataEn.days.map(d => d.timeSlots));
    assert(
      !tkSlotsJson.includes("undefined"),
      "tokyoKobe11 EN timeSlots must not contain undefined: " + tkSlotsJson.slice(Math.max(0, tkSlotsJson.indexOf("undefined") - 80), tkSlotsJson.indexOf("undefined") + 80)
    );
  }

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
    ["date-utils.js", "schema.js", "budget-engine.js", "rail-engine.js", "itinerary-model.js", "link-resolver.js"].forEach(f => {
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

  console.log("ALL_UNIT_AND_AUDIT_TESTS_PASSED");
}

run();
