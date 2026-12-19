const assert = require("node:assert/strict");

module.exports = function({ ctx, getEl, dispatchDocumentEvent }) {
  // 18. v2.3.0 Google Maps MLIT Geography & City vs Prefecture Highlight
  assert.strictEqual(Object.keys(ctx.JAPAN_PREF_PATHS || {}).length, 47, "MLIT geometry must include all 47 prefectures");
  assert(Object.keys(ctx.JAPAN_CITY_PATHS || {}).length >= 820, "MLIT geometry must include all 792 shi + curated tourist areas");
  ctx.loadTripPreset("goldenRoute", { skipUndo: true, force: true });
  ctx.selectMapLocationPin("kyoto", "PREF:kyoto");
  const kyotoHighlightHtml = ctx.buildInteractiveJapanMapHtml();
  assert(kyotoHighlightHtml.includes('data-highlight-scope="city"') && kyotoHighlightHtml.includes('data-city-id="kyoto"'), "Selecting common city (Kyoto) must highlight its exact city boundary");
  assert(kyotoHighlightHtml.includes('id="gmapsPlaceCard"') && kyotoHighlightHtml.includes('data-place-kind="city"'), "City selection must open Google Maps Place Card with city scope");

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

  // Hotel suggestions are opt-in at ¥0.
  getEl("newTripTitleInput").value = "Clean Blank Map Add";
  getEl("newTripStartInput").value = "2027-07-01";
  getEl("newTripDaysInput").value = "3";
  getEl("newTripCostMode").value = "suggest";
  getEl("newTripEmptySlots").checked = true;
  ctx.renderNewTripWizardChips(["Tokyo"]);
  ctx.submitNewBlankTrip();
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
  // Start on Day 15 and drop on Day 2 through the shared document handlers.
  const dragged={matches:()=>true, dataset:{reorder:"day",dayIdx:"14"},classList:{remove(){},add(){}}};
  dispatchDocumentEvent("dragstart",{target:dragged});
  dispatchDocumentEvent("drop",{target:{closest:()=>({dataset:{dayIdx:"1"}})},preventDefault(){}});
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
  assert(miyagiLod.labels.some(item=>item.label && Number.isFinite(item.x) && Number.isFinite(item.y)), "Further zoom inside Miyagi must reveal city labels");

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
    { day: 1, date: "2027-06-01", dow: "Tue", region: "Tokyo", routeJp: "Arrival", routeEn: "", hotel: "Tokyo Hotel", suggestedHotel: true, stay: 12000, travelBase: 500, fun: 3000, legs: [], timeSlots: [] }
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
  for (const [tab,value] of [["gourmet",firstEnFoodReg],["access",firstEnAccArea],["guides",firstEnGuideArea]]) {
    ctx.state.activeTab=tab;
    const input={value,dataset:{changeAction:"library-area"}};
    dispatchDocumentEvent("change",{target:{closest:()=>input}});
  }
  assert.equal(ctx.state.activeFoodKey,firstEnFoodReg);
  assert.equal(ctx.state.activeAccessKey,firstEnAccArea);
  assert.equal(ctx.state.activeGuideKey,firstEnGuideArea);
  ctx.state.activeTab="gourmet";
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
};
