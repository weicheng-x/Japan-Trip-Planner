// Scenario tests share the exact script order used by the browser and exported HTML.
const assert = require("node:assert/strict");
const { createDomSandbox } = require("./lib/dom-sandbox");
const create = initialStorage => createDomSandbox({ fakeTimers: true, initialStorage });
const clone = value => JSON.parse(JSON.stringify(value));
const load = (ctx, id) => ctx.loadTripPreset(id, { force: true, silent: true, skipUndo: true });
const kyushu = "userpreset_kyushu_unique_feb2027_v2";

function checkCatalog() {
  const { ctx: c } = create();
  const s = c.state;
  const ids = [...c.PRESET_CATALOG_META, ...s.savedCustomPresets].map(p => p.id);
  const total = () => c.computeBudgetSummary().finalGrandTotalGroup;
  let sheets;
  c.buildXlsxFromSheets = rows => { sheets = rows; return {}; };
  for (const id of ids) {
    load(c, id);
    assert.equal(c.isActiveTripDirty(), false, id);
    const p = c.buildSnapshotFromActiveState("Copy " + id, "旅 " + id);
    const saved = c.validatePresetEnvelopeV3({ schema: c.PRESET_SCHEMA_ID, preset: clone(p) });
    assert.ok(saved.ok);
    s.savedCustomPresets.push(saved.preset);
    load(c, p.id);
    assert.equal(c.isActiveTripDirty(), false, "Reloaded " + id);
    const original = JSON.stringify(saved.preset);
    s.dataEn.days[0].legs.push("test");
    assert.equal(JSON.stringify(saved.preset), original, "Mutable snapshot " + id);

    const outcomes = new Set();
    for (const lang of ["en", "ja"]) {
      for (const mergeFirst of [true, false]) {
        s.lang = lang;
        load(c, id);
        if (mergeFirst) c.syncLocalTransitToBudget();
        c.syncRailFaresToBudget({ force: true });
        const first = total();
        c.syncLocalTransitToBudget();
        c.syncRailFaresToBudget({ force: true });
        outcomes.add(total());
        assert.equal(total(), first, "Unstable sync " + id);
        assert.equal(c.computeBudgetSummary().unmergedTransitGroup, 0);
        c.buildExcelWorkbookPayload();
        assert.equal(sheets.length,8);
        assert.equal(new Set(sheets.map(sheet=>sheet.name)).size,8);
        assert.ok(sheets.every(sheet=>sheet.rows.length && sheet.cols.length));
        assert.equal(sheets[1].rows.at(-1)[13].v, 0, "Excel unmerged column " + id);
        assert.equal(sheets[1].rows.length, s.dataEn.days.length + 2);
      }
    }
    assert.equal(outcomes.size, 1, "Sync order or language affected " + id);
    if (id === "tohoku22") assert.equal(total(), 718517);
  }
}

function checkTransit() {
  const { ctx: c, getEl } = create();
  const s = c.state;
  c.removeDayTransitLeg(12, 0);
  assert.equal(s.dataEn.days[12].travelActualAdd, 0);
  assert.equal(s.dataJa.days[12].totalAllLegs, 0);
  assert.equal(s.dataJa.days[12].legs.length, 0);
  c.updateDayField(12, "travelBase", 800);
  c.updateDayField(12, "travelBase", 1700);
  assert.equal(s.dataEn.days[12].totalAllLegs, 1700);
  c.updateRailDayFare(12, "jr", 700.75);
  assert.equal(s.dataJa.days[12].jrOnly, 701);

  const fare = c.transitAmounts(s.dataEn.days[0], false);
  assert.equal(fare.airfareJpy, 56059);
  getEl("newLegInput_1").value = "Subway ¥330 plus taxi";
  getEl("newLegKind_1").value = "nonJr";
  getEl("newLegFare_1").value = "825";
  c.addDayTransitLeg(0);
  assert.equal(s.dataJa.days[0].travelBase, 56059 + 825);
  c.removeDayTransitLeg(0, 1);
  assert.equal(s.dataEn.days[0].travelBase, 56059);
  assert.equal(s.dataJa.days[0].totalAllLegs, 0);
  const subway = c.JR_PASS_CATALOG.find(p => p.id === "tokyosub3");
  const mixed = { day: 1, region: "Tokyo", legs: ["Tokyo Metro ¥310", "Taxi ¥900"], jrOnly: 0, totalAllLegs: 1210 };
  assert.equal(c.evaluateRailDay(mixed, subway, 1, 3, new Set(["Tokyo"])).youPay, 900);

  load(c, kyushu);
  s.selectedPassId = "kyushu7";
  s.passStartDay = 1;
  for (const lang of ["ja", "en"]) {
    s.lang = lang;
    assert.equal(c.computeRailPassMetrics().currentEval.totalWithPass, 76880);
  }
  assert.deepEqual(Array.from(c.findMatchingGazetteerStops("鹿児島"), g => g.nameEn), ["Kagoshima"]);
  assert.deepEqual(Array.from(c.findMatchingGazetteerStops("東京都"), g => g.nameEn), ["Tokyo Central"]);
  c.syncRailFaresToBudget({ force: true });
  const price = s.syncedRailPassCost;
  s.selectedPassId = "none";
  c.reorderItineraryDay(5, 9);
  assert.equal(s.syncedRailPassCost, price, "Pass preview silently applied");
  assert.equal(s.dataEn.days[9].passCovered, false);
  assert.equal(s.dataJa.days[9].passCovered, false);

  const estimate = c.buildBlankTripPayload({ cities: ["Tokyo", "Hakone", "Kyoto", "Osaka"], daysCount: 6, costMode: "estimate" });
  c.resetTransientViewState(s);
  Object.assign(s, { dataEn: estimate.dataEn, dataJa: estimate.dataJa });
  const before = c.computeBudgetSummary().finalGrandTotalGroup;
  assert.equal(before, 263500);
  c.syncRailFaresToBudget({ force: true });
  assert.equal(c.computeBudgetSummary().finalGrandTotalGroup, before);
}

function checkSchedule() {
  const { ctx: c, getEl } = create();
  const s = c.state;
  const stays = () => c.getDerivedHotelStays(c.curData());
  c.updateStayBookingNote(stays()[0].stayKey, "BOOK-A");
  s.lang = "ja";
  assert.equal(stays()[0].bookingNote, "BOOK-A");
  c.reorderItineraryDay(2, 1);
  assert.equal(stays()[2].bookingNote, "BOOK-A");
  c.updateStayBookingNote(stays()[2].stayKey, "BOOK-B");
  c.reorderItineraryDay(1, 2);
  assert.equal(stays()[0].bookingNote, "BOOK-A / BOOK-B");
  s.lang = "en";
  c.updateTripDates("2027-01-01", null);
  assert.equal(stays()[0].bookingNote, "BOOK-A / BOOK-B");
  c.updateStayBookingNote(stays()[0].stayKey, "");
  assert.equal(Object.keys(s.dataJa.stayBookingRefs).length, 0);
  c.updateDayField(0, "hotel", "Booked Hotel");
  c.updateDayField(0, "stay", 13000);
  c.updateDayRegionAndMap(0, "Kyoto");
  assert.equal(s.dataEn.days[0].stay, 13000);
  assert.equal(s.dataEn.days[0].hotel, "Booked Hotel");
  c.undoLastChange();
  assert.notEqual(s.dataEn.days[0].region, "Kyoto");
  load(c, kyushu);
  c.duplicateDay(0);
  const slot = s.dataEn.days[1].timeSlots[0];
  const pair = s.dataJa.days[1].timeSlots[0];
  const original = pair.desc;
  assert.notEqual(slot.id, s.dataEn.days[0].timeSlots[0].id);
  assert.equal(slot.id, pair.id);
  c.updateDayTimeSlotField(1, slot.id, "timeTo", "13:32");
  assert.equal(pair.timeTo, "13:32");
  Object.assign(getEl("pmDesc"), { value: slot.desc });
  getEl("pmTimeTo").value = "13:48";
  c.savePlanModalEdit(1, slot.id);
  assert.equal(pair.desc, original);
  assert.equal(pair.timeTo, "13:48");
  const old = JSON.stringify(s.dataEn.days[0].timeSlots);
  c.handleSlotDragStart(1, 0);
  c.handleSlotDrop(0, 1);
  assert.equal(JSON.stringify(s.dataEn.days[0].timeSlots), old);
  for (const tab of ["gourmet", "access", "guides", "hotels"]) assert.ok(c._dirtyTabs.has(tab));
}

function checkCreationAndReset() {
  const { ctx: c, getEl } = create();
  const s = c.state;
  const short = c.buildBlankTripPayload({ cities: ["Tokyo", "Kyoto", "Osaka"], daysCount: 3 });
  assert.deepEqual(Array.from(short.dataEn.days, d => d.region), ["Tokyo", "Kyoto", "Osaka"]);
  assert.equal(short.dataEn.days[2].stay, 0);
  s.budgetTargetJpy = 350000;
  s.taxFreeEnabled = true;
  s.shoppingList = [{ name: "Old" }];
  getEl("itinerarySearch").value = "stale";
  load(c, "kyushu8");
  assert.equal(getEl("itinerarySearch").value, "");
  assert.equal(s.budgetTargetJpy, 0);
  assert.equal(s.shoppingList.length, 0);
  assert.equal(s.taxFreeEnabled, false);
  for (const mode of ["blank", "estimate"]) {
    c.openNewTripModal();
    getEl("newTripDaysInput").value = "3";
    getEl("newTripCostMode").value = mode;
    getEl("newTripEmptySlots").checked = true;
    c.submitNewBlankTrip();
    c.updateDayField(0, "fun", 6300);
    getEl("savePresetNameInput").value = "Saved " + mode;
    const created = c.confirmSaveAsNewPreset();
    load(c, created.id);
    c.insertDayAfter(0);
    c.appendDayFromMapStop("Osaka");
    c.addItineraryDay();
    for (const n of [1, 4, 5]) {
      const day = s.dataEn.days[n];
      assert.equal(day.timeSlots.length, 0);
      assert.equal(day.fun === 0, mode === "blank");
    }
  }
  const full = c.buildBlankTripPayload({ daysCount: 60 });
  Object.assign(s, { dataEn: full.dataEn, dataJa: full.dataJa });
  c.addItineraryDay();
  c.insertDayAfter(2);
  c.duplicateDay(1);
  c.appendDayFromMapStop("Osaka");
  assert.equal(s.dataEn.days.length, 60);
  assert.equal(s.dataJa.days.length, 60);
}

function checkRecovery() {
  const { ctx: c, getEl, dispatchWindowEvent, storage } = create();
  const s = c.state;
  load(c, kyushu);
  c.togglePrepTask("check");
  assert.ok(c.isActiveTripDirty());
  assert.match(getEl("btnSaveCustomPreset").textContent, /●/);
  c.loadTripPreset("tohoku22");
  assert.equal(s.activePreset, kyushu);
  c.closeConfirmModal();
  load(c, kyushu);
  s.customMapLocations = ["Hakone"];
  c.saveState();
  assert.ok(c.isActiveTripDirty());
  c.debouncedUpdateCustomTitle("Immediately saved");
  c.debouncedUpdateCustomSubtitle("Custom details");
  let disk;
  c.jpDesktopAPI = { saveState() {}, saveStateSync: data => { disk = clone(data); return { ok: true }; } };
  c.saveState({ debounce: true });
  dispatchWindowEvent("beforeunload");
  assert.equal(disk.customTitleEn, "Immediately saved");
  assert.equal(disk.customSubtitleEn, "Custom details");
  c.loadStateSync({ ...disk, _rev: 1, customTitleEn: "Outdated" });
  assert.equal(s.customTitleEn, "Immediately saved");
  const copy = clone(s.savedCustomPresets);
  copy.find(p => p.id === kyushu).customTitleEn = "Keep my changes";
  for (const raw of [null, "{", '{"version":6,"dataEn":{},"dataJa":{}}']) {
    const initial = [[c.PRESETS_STORAGE_KEY, JSON.stringify(copy)]];
    if (raw) initial.push([c.STORAGE_KEY, raw]);
    const warnings = [];
    const recovered = createDomSandbox({
      fakeTimers: true, initialStorage: initial,
      console: { ...console, warn: (...args) => warnings.push(args) }
    }).ctx.state;
    assert.equal(warnings.length, raw === "{" ? 1 : 0);
    assert.equal(recovered.savedCustomPresets.find(p => p.id === kyushu).customTitleEn, "Keep my changes");
  }
  assert.equal(c.validatePresetEnvelopeV3({ schema: c.PRESET_SCHEMA_ID, preset: { dataEn: { days: [] } } }).ok, false);
  assert.equal(c.normalizeAppState({ ...s, dataJa: { days: [] } }, c.CURRENCY_META), null);
  const count = s.savedCustomPresets.length;
  const backup = { ...disk, activeTab: "budget", savedCustomPresets: [], customTitleEn: "Restore" };
  assert.ok(c.applyImportedPresetText(JSON.stringify(backup)).confirmationRequired);
  assert.equal(s.savedCustomPresets.length, count);
  getEl("confirmModalOk").onclick();
  assert.equal(s.customTitleEn, "Restore");
  assert.equal(s.activeTab, "budget");
  assert.equal(s.savedCustomPresets.length, 0);
  c.undoLastChange();
  assert.equal(s.savedCustomPresets.length, count);
  assert.equal(JSON.parse(storage.get(c.PRESETS_STORAGE_KEY)).length, count);
  assert.equal(s.customTitleEn, "Immediately saved");
}

function checkPlannerV4() {
  const { ctx: c, getEl } = create();
  const s = c.state;
  assert.equal(s.darkMode, true);
  assert.equal(c.roundFxRate(121.235), 121.24);
  assert.equal(c.roundFxRate(0.0949), 0.09);
  assert.equal(c.convertJpyToCurrency(10000, 121.235), 82.48);
  assert.equal(c.normalizeAppState({ ...s, darkMode: false, fxRate: 134.567 }, c.CURRENCY_META).darkMode, false);
  assert.equal(c.normalizeAppState({ ...s, fxRate: 134.567 }, c.CURRENCY_META).fxRate, 134.57);
  assert.deepEqual(clone(c.splitStayTotal(10000, 3)), [3333,3333,3334]);
  assert.deepEqual(clone(c.splitStayTotal(10001, 3)), [3333,3333,3335]);
  assert.deepEqual(clone(c.splitStayTotal(2, 3)), [0,0,2]);
  assert.equal(c.splitStayTotal(100, 0).length, 0);
  assert.equal(c.splitStayTotal(-1, 3).length, 0);
  for (let n=1; n<=60; n++) {
    const rates = c.splitStayTotal(10201, n);
    assert.equal(rates.reduce((sum,x) => sum+x,0), 10201);
    assert.ok(rates.every(Number.isInteger));
  }

  c.openNewTripModal();
  getEl("newTripDaysInput").value = "4";
  c.submitNewBlankTrip();
  assert.equal(s.startDate, "");
  assert.equal(c.computeBudgetSummary().finalGrandTotalGroup, 0);
  assert.ok(s.dataEn.days.every(d => !d.region && !d.hotel && !d.date && !d.timeSlots.length));
  c.addItineraryDay();
  assert.equal(s.dataEn.days.length,5);
  assert.equal(s.dataEn.days.at(-1).date,"");
  c.removeLastItineraryDay();
  assert.equal(s.dataEn.days.length,4);
  for (let i=0; i<3; i++) c.updateDayField(i, "hotel", "Test hotel");
  const stay = () => c.getDerivedHotelStays(s.dataEn)[0];
  c.updateStayBookingNote(stay().stayKey,"A101");
  assert.equal(c.applyStayTotal(stay().stayKey,10000), true);
  assert.equal(stay().totalJpy, 10000);
  assert.equal(stay().perNightJpy, 3333);
  assert.equal(c.computeBudgetSummary().stayGroup,10000);
  for (const ds of [s.dataEn,s.dataJa]) assert.deepEqual(clone(ds.days.map(d=>d.stay)), [3333,3333,3334,0]);
  c.undoLastChange();
  assert.equal(c.computeBudgetSummary().stayGroup,0);
  c.applyStayTotal(stay().stayKey,10000);
  c.updateTripDates("2027-01-20", null);
  assert.equal(stay().checkIn,"2027-01-20");
  assert.equal(stay().bookingNote,"A101");
  c.updateTripDates("", null);
  assert.equal(stay().bookingNote,"A101");
  assert.ok(s.dataJa.days.every(d=>!d.date));
  const preset = c.buildSnapshotFromActiveState("Open itinerary","旅程");
  const file = c.validatePresetEnvelopeV3({schema:c.PRESET_SCHEMA_ID, preset:{...clone(preset),fxRate:145.786}});
  assert.ok(file.ok);
  assert.equal(file.preset.fxRate,145.79);
  s.savedCustomPresets.push(file.preset);
  load(c,preset.id);
  assert.equal(stay().totalJpy,10000);
  assert.equal(s.dataEn.days[0].date,"");
  assert.equal(s.dataEn.days[0].timeSlots.length,0);
}

function checkExcludedLine() {
  const {ctx:c} = create();
  const catalog = c.JR_PASS_CATALOG;
  const pass = catalog.find(x=>x.id==="hokuriku7");
  const day = {day:1,region:"Kyoto",routeJp:"Hakone to Kyoto",jrOnly:11500,totalAllLegs:12200,
    legs:["Odawara to Kyoto, Tokaido Shinkansen ¥11,500", "Bus ¥700"]};
  const evalDay = () => c.evaluateRailDay(day,pass,1,7,new Set(["Kansai"]));
  assert.equal(evalDay().coveredJr,0);
  assert.equal(evalDay().youPay,12200);
  day.legs.push("JR Nara Line ¥300");
  day.jrOnly += 300;
  day.totalAllLegs += 300;
  for(const label of ["Tokaido Shinkansen ¥11,500","Tōkaidō Shinkansen ¥11,500","東海道新幹線 11,500円"]) {
    day.legs[0]=label;
    const ev=evalDay();
    assert.equal(ev.coveredJr,300);
    assert.equal(ev.youPay,12200);
    assert.equal(c.computeSyncedDayTravel(day,ev,pass,pass.price,1,false).travelBase,12200);
    const opts={days:[day],catalog,selectedPassId:pass.id};
    const m=c.computeRailPassMetricsPure(opts);
    assert.equal(m.currentEval.coveredJrSum,300);
    assert.equal(m.bestWindow.totalWithPass,pass.price+12200);
    const choices=c.computeRailPassMetricsPure({...opts,selectedPassId:"none"}).alternatives;
    assert.equal(choices.find(x=>x.pass.id===pass.id).eval.coveredJrSum,300);
  }
  day.jrOnly=12000;
  assert.equal(evalDay().coveredJr,0,"Ambiguous mixed day must not overstate coverage");
  day.legs=["Hokuriku Shinkansen ¥12,000"];
  assert.equal(evalDay().coveredJr,12000);
}

function checkDayCopies() {
  const {ctx:c}=create();
  const days=Array.from({length:5},(_,i)=>({day:i+1,hotel:"",stay:0,legs:[],jrOnly:0,totalAllLegs:0,travelBase:0,timeSlots:[]}));
  Object.assign(days[0],{hotel:"Fuji",stay:3334,bookingRef:"source",legs:["JR ¥310"],jrOnly:310,totalAllLegs:310});
  days[2].legs=["JR ¥310"];
  days[2].hotel="Other";
  days[3].bookingRef="keep";
  const en={days}, ja=clone(en);
  ja.days[0].hotel="富士";
  const opts={stay:true,legs:[0,0]};
  const plan=c.dayCopy.preview(en,ja,0,[0,1,1,2,3,4,100],opts);
  assert.equal(plan.length,4);
  assert.equal(plan[0].legs.length,1);
  assert.ok(plan[1].conflicts.includes("occupied") && plan[1].conflicts.includes("duplicate"));
  assert.ok(plan[2].conflicts.includes("booked") && plan[3].conflicts.includes("departure"));
  const replace=c.dayCopy.preview(en,ja,0,[2,3],{...opts,replace:true});
  assert.ok(replace[0].stay && !replace[1].stay);
  c.dayCopy.apply(en,ja,0,plan,false);
  assert.equal(days[1].bookingRef,undefined);
  assert.equal(days[1].stay,3334);
  assert.equal(ja.days[1].hotel,"富士");
  assert.equal(days[1].travelBase,310);
  assert.equal(days[2].hotel,"Other");
  assert.equal(days[3].bookingRef,"keep");
  assert.equal(days[4].stay,0);
}

function checkServiceReview() {
  const {ctx:c}=create();
  const d={day:1,region:"Tokyo",legs:["Shinkansen ¥11000","JR Local ¥300"],totalAllLegs:11300,jrOnly:11300};
  const pass=c.JR_PASS_CATALOG.find(p=>p.id==="hokuriku7");
  const evaluate=()=>c.evaluateRailDay(d,pass,1,7,new Set(["Tokyo"]));
  assert.equal(evaluate().coveredJr,300);
  assert.equal(evaluate().pendingJr,11000);
  assert.equal(c.reviewTransitLeg(d,0,"jr","","Line"),null);
  Object.assign(d,c.reviewTransitLeg(d,0,"jr","JR Central","Tokaido Shinkansen"));
  assert.equal(evaluate().excludedJr,11000);
  Object.assign(d,c.reviewTransitLeg(d,0,"jr","JR East","Hokuriku Shinkansen"));
  assert.equal(evaluate().coveredJr,11300);
  Object.assign(d,c.reviewTransitLeg(d,1,"nonJr","Tokyo Metro","Ginza"));
  assert.equal(evaluate().coveredJr,11000);
  assert.equal(evaluate().youPay,300);
  assert.equal(d.totalAllLegs,11300);
  load(c,"goldenRoute");
  Object.assign(c.state.dataEn.days[0],d);
  const preset=c.buildSnapshotFromActiveState("Review","確認");
  const roundTrip=c.validatePresetEnvelopeV3({schema:c.PRESET_SCHEMA_ID,preset:clone(preset)});
  assert.equal(roundTrip.preset.dataEn.days[0].transitLegs[0].line,"Hokuriku Shinkansen");
  const ds={days:[{day:1,timeSlots:[{category:"meal",locTo:"Alpha"}]}],food:[{id:"one",place:"Alpha"}]};
  assert.ok(c.buildReverseLinkIndex(ds).foodDays.one);
  ds.food[0].place="Beta";
  assert.equal(c.buildReverseLinkIndex(ds).foodDays.one,undefined);
}
checkDayCopies();
checkServiceReview();
checkExcludedLine();
checkPlannerV4();
checkCatalog();
checkTransit();
checkSchedule();
checkCreationAndReset();
checkRecovery();
console.log("PLANNER_REGRESSIONS_PASSED");
