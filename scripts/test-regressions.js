// Scenario tests share the exact script order used by the browser and exported HTML.
const assert = require("node:assert/strict");
const { createDomSandbox } = require("./lib/dom-sandbox");
const create = initialStorage => createDomSandbox({ fakeTimers: true, initialStorage });
const clone = value => JSON.parse(JSON.stringify(value));
const load = (ctx, id) => ctx.loadTripPreset(id, { force: true, silent: true, skipUndo: true });
const kyushu = "userpreset_kyushu_unique_feb2027_v2";

function checkStayAreas() {
  const {ctx:c} = create();
  load(c,kyushu);
  for (const [lang,area,sight] of [["en","Kumamoto","Takachiho"],["ja","熊本","高千穂"]]) {
    c.state.lang = lang;
    const ds=c.curData(), stays=c.getDerivedHotelStays(ds), day=ds.days[8];
    assert.equal(day.region,sight);
    assert.equal(stays[4].region,area);
    assert.equal(stays[6].region,area);
    assert.deepEqual(Array.from(stays.filter(h=>h.bookingNote),h=>[h.dayNums[0],h.totalJpy]),
      [[2,25000],[4,25000],[7,29800],[9,4500],[10,67650],[11,5000],[12,20300]]);
    const links=c.resolveSlotLinks(day.timeSlots.at(-1),day,ds,lang==="en",stays);
    const query=new URL(links.googleMapsUrl).searchParams.get("query");
    assert.ok(query.includes(area) && !query.includes(sight),query);
    c.buildXlsxFromSheets=sheets=>{
      assert.equal(sheets[3].rows[5][1],area);
      assert.equal(sheets[3].rows[0].at(-1),lang==="en"?"Booking note":"予約メモ");
      return {};
    };
    c.buildExcelWorkbookPayload();
  }
  const area=hotel=>c.deriveHotelStaysFromDays([{hotel,region:"Day area",stay:100}])[0].region;
  assert.equal(area("Hotel Nikko Kanazawa"),"Kanazawa");
  assert.equal(area("JR Kyushu Hotel Blossom Hakata Central"),"Fukuoka");
  assert.equal(area("JR九州ホテル ブラッサム博多中央"),"福岡");
  assert.equal(area("Kyoto or Osaka"),"Day area");
  assert.equal(area("The Lantern"),"Day area");
}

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
    const shared=ds=>ds.days.map(d=>d.timeSlots.map(slot=>[
      slot.id,slot.timeFrom,slot.timeTo,slot.category,slot.linkType,slot.linkId
    ]));
    assert.deepEqual(clone(shared(s.dataEn)),clone(shared(s.dataJa)),id+" shared plan details");
    for (const data of [s.dataEn,s.dataJa]) {
      assert.ok(data.guides.every(g=>g.location && g.url),id+" missing guide");
      assert.ok(data.access.every(a=>a.place && a.url),id+" missing transit link");
      if (id==="tokyoKobe11") assert.ok(data.food.every(f=>f.tabelogScore && f.transitText && f.sourceTag));
      const hotels=c.getDerivedHotelStays(data);
      for (const d of data.days) for (const slot of d.timeSlots) {
        if (!slot.linkId) continue;
        const resolved=c.resolveSlotLinks(slot,d,data,data===s.dataEn,hotels);
        assert.ok(resolved.linkedEntityName,id+" D"+d.day+" stale link "+slot.linkId);
      }
    }

    const mapTrip=lang=>{
      s.lang=lang;
      const {stops,path,unplaced}=c.plannerRoute.build();
      assert.equal(unplaced.length,0,id+" missing map visit in "+lang);
      return clone({path:path.map(stop=>stop?.id),visits:stops.map(stop=>[stop.id,stop.plans.map(p=>p.slot.id)])});
    };
    assert.deepEqual(mapTrip("ja"),mapTrip("en"),id+" changed map on translation");

    const originalDays=clone(s.dataEn.days);
    c.applyStateFromParsed(clone(s));
    assert.equal(c.isActiveTripDirty(),false,"Reopened untouched sample "+id);
    assert.deepEqual(clone(s.dataEn.days),originalDays);
    for (const d of s.dataEn.days) {
      const legs=c.transitLegRecords(d);
      assert.equal(legs.filter(l=>l.kind!=="air").reduce((sum,l)=>sum+l.fare,0),d.totalAllLegs,id+" ground D"+d.day);
      assert.equal(legs.reduce((sum,l)=>sum+c.jrPortion(l),0),d.jrOnly,id+" JR D"+d.day);
    }
    c.togglePrepTask("draft-check");
    assert.ok(c.isActiveTripDirty(),"Edited sample "+id);
    load(c,id);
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

function checkExampleUpdate() {
  const { ctx:c }=create();
  const id="userpreset_feb2027_16d";
  load(c,id);
  const original=c.state.dataEn.days[0].timeSlots[0].locTo;
  const old=clone(c.state);
  old.savedCustomPresets=old.savedCustomPresets.filter(p=>p.id===id);
  const sample=old.savedCustomPresets[0];
  delete sample.appVersion;
  delete sample.isExample;
  for (const target of [old,sample]) target.dataEn.days[0].timeSlots[0].locTo="Earlier destination";
  c.applyStateFromParsed(clone(old));
  assert.equal(c.state.dataEn.days[0].timeSlots[0].locTo,original);
  assert.equal(c.state.savedCustomPresets.length,1,"A deleted example must stay deleted");
  assert.equal(c.isActiveTripDirty(),false);
  old.dataEn.days[0].tip="Unfinished changes";
  c.applyStateFromParsed(clone(old));
  assert.equal(c.state.dataEn.days[0].tip,"Unfinished changes");
  assert.equal(c.state.savedCustomPresets[0].dataEn.days[0].timeSlots[0].locTo,original);
  assert.equal(c.isActiveTripDirty(),true);
  sample.updatedAt=new Date().toISOString();
  sample.dataEn.days[0].tip="Personal bookings";
  c.applyStateFromParsed(clone(old));
  const saved=c.state.savedCustomPresets[0];
  assert.equal(saved.appVersion,c.APP_VERSION);
  assert.equal(saved.dataEn.days[0].tip,"Personal bookings");
  assert.equal(c.state.dataEn.days[0].tip,"Unfinished changes");
}

function checkItineraryRevision() {
  const {ctx:c} = create();
  load(c,kyushu);
  const old=clone(c.state);
  const sample=old.savedCustomPresets.find(p=>p.id===kyushu);
  assert.equal(sample.appVersion,c.APP_VERSION);
  sample.updatedAt="2026-12-17T19:07:44.828Z";
  for (const trip of [old,sample]) {
    trip.dataEn.days[0].hotel="Previous hotel";
    trip.dataJa.days[0].hotel="以前の宿";
    trip.prepDone={prep_yamamizuki:true,prep_nh273:true};
    trip.customSubtitleEn="Earlier itinerary";
  }
  c.applyStateFromParsed(clone(old));
  assert.match(c.state.dataEn.days[0].hotel,/Ritz Carlton Omiya/);
  assert.match(c.state.dataJa.days[0].hotel,/リッツカールトン大宮/);
  assert.equal(c.state.prepDone.prep_sq12,true);
  assert.equal(c.isActiveTripDirty(),false);
  assert.equal(c.ensureSeededUserPresets(clone(c.state.savedCustomPresets)),false,"Revision must be installed only once");

  old.prepDone.prep_personal=true;
  c.applyStateFromParsed(clone(old));
  assert.equal(c.state.prepDone.prep_personal,true);
  assert.equal(c.state.dataEn.days[0].hotel,"Previous hotel","Preserve the open draft");
  assert.equal(c.isActiveTripDirty(),true);
  delete sample.isExample;
  c.applyStateFromParsed(clone(old));
  assert.equal(c.state.savedCustomPresets.find(p=>p.id===kyushu).dataEn.days[0].hotel,"Previous hotel","Do not replace a personal save");
  old.savedCustomPresets=old.savedCustomPresets.filter(p=>p.id!==kyushu);
  c.applyStateFromParsed(clone(old));
  assert.ok(!c.state.savedCustomPresets.some(p=>p.id===kyushu),"Do not reinstall a deleted itinerary");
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
    assert.equal(c.computeRailPassMetrics().currentEval.totalWithPass, 76080);
    const pass = c.JR_PASS_CATALOG.find(p=>p.id==="kyushuSouth3");
    const day = c.curData().days[6];
    const result = c.evaluateRailDay(day,pass,5,7);
    assert.equal(result.coveredJr,2860);
    assert.equal(result.excludedJr,5100);
    assert.equal(result.youPay,5100+3630,"Car 5 supplement and prepaid suitcase remain payable");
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
  const { ctx: c, getEl, dispatchDocumentEvent } = create();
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
  getEl("pmTimeTo").value = "18:48";
  c.savePlanModalEdit(1, slot.id);
  assert.equal(pair.desc, original);
  assert.equal(pair.timeTo, "18:48");
  const old = JSON.stringify(s.dataEn.days[0].timeSlots);
  dispatchDocumentEvent("dragstart",{target:{matches:()=>true,dataset:{reorder:"slot",dayIdx:"1",slotIdx:"0"},classList:{remove(){},add(){}}}});
  dispatchDocumentEvent("drop",{target:{closest:()=>({dataset:{dayIdx:"0",slotIdx:"1"}})},preventDefault(){}});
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
function checkDraftAndPins() {
  const {ctx:c}=create();
  const {tripDraft:d, routeGeometry:g}=c;
  for (let total=1;total<=60;total++) {
    for (let length=1;length<=Math.min(12,total);length++) {
      const base=d.allocateDays(total,length);
      const moved=d.moveDays(base,0,total);
      assert.equal(moved.reduce((a,b)=>a+b),total);
      assert.ok(moved.every(x=>x>=1));
      assert.equal(moved[0],total-length+1);
      assert.deepEqual(clone(d.fitDays(total,moved)),clone(moved));
    }
  }
  assert.deepEqual(clone(d.allocateDays(6,4,[2,1,2,1])),[2,1,2,1]);
  const rows=d.parsePlans("9:00 – 10:00 Museum\n11:00\t10:30\tInvalid\n10:00\t11:00\tLunch\tmeal\tA\tB",c.SLOT_CATEGORIES);
  assert.deepEqual(clone(rows.errors),[2]);
  assert.deepEqual(clone(rows.rows.map(x=>x.timeFrom)),["09:00","10:00"]);
  assert.equal(rows.rows[1].locTo,"B");
  assert.equal(c.normalizeTimeSlot({locFrom:"",locTo:"",placeName:"Museum"},"Tokyo",0).locFrom,"");
  assert.ok(!d.validRange("10:00","10:00") && !d.validRange("17:05","13:48"));
  assert.equal(c.readFareEntry("JR Rapid ¥2,000","auto","1300","").error,"conflict");
  assert.equal(c.readFareEntry("Bus ¥300 + taxi ¥500","auto","","").error,"prices");
  assert.equal(c.readFareEntry("Rail + bus","mixed","580","580").error,"split");
  assert.equal(c.readFareEntry("Flight","auto","27000","").record.kind,"air");
  const leg=c.readFareEntry("Local & JR","mixed","1700","1250").record;
  const review=c.reviewTransitLeg({totalAllLegs:1700,jrOnly:1250,legs:["Mixed"],transitLegs:[leg]},0,"mixed","JR","Main","900");
  assert.equal(review.jrOnly,900);

  assert.equal(g.pointFromUrl("https://www.google.com/maps/@35.66,139.2,13z"),null);
  assert.equal(g.coordinates("91,0"),null);
  const point="34.967, 135.772";
  assert.deepEqual(clone(g.pointFromUrl(g.mapsUrl(point))),{lat:34.967,lng:135.772});
  assert.notDeepEqual(c.projectJapanLatLng(34.967,135.772,true),c.projectJapanLatLng(34.9671,135.772,true));
  const stops=[{id:"a",x:10,y:10,label:"A"},{id:"b",x:11,y:10,label:"B"}];
  const layout=w=>g.layout(stops,{vx:9,vy:9,vw:w,vh:w},400,300,text=>text.length*7,"b");
  assert.equal(layout(20).groups.length,1);
  assert.equal(layout(20).groups[0].stop.id,"b");
  assert.equal(layout(4).groups.length,2);
  load(c,kyushu);
  const route=c.plannerRoute.build();
  assert.ok(route.stops.some(s=>s.id==="anchor_kirishima_station" && s.days.includes(6)));
  assert.ok(route.stops.some(s=>s.id==="anchor_udo" && s.plans.some(p=>p.day===8)));
  for(const lang of ["ja","en"]) {
    c.state.lang=lang;
    const planned=c.plannerRoute.build();
    assert.equal(planned.unplaced.length,0,lang+" unmapped Kyushu activities");
    const visits=planned.stops.flatMap(s=>s.plans.map(p=>p.day+"-"+p.slot.id));
    assert.equal(new Set(visits).size,141);
    assert.deepEqual(clone(planned.stops.map(s=>s.id).sort()),clone(route.stops.map(s=>s.id).sort()),lang+" route changed on translation");
  }
  const mystery={day:1,region:"Tokyo",timeSlots:[
    {id:"known",locTo:"Tokyo Station"},{id:"new",locTo:"Example Unmapped Venue"}
  ]};
  assert.equal(c.plannerRoute.stopForDay(mystery,mystery.timeSlots[1]),undefined);
  const [unplaced]=c.plannerRoute.build(mystery).unplaced;
  assert.equal(unplaced.slot.id,"new");
  mystery.timeSlots[1].placeName="Nezu Shrine";
  mystery.timeSlots[1].linkType="guide";
  assert.equal(c.plannerRoute.stopForDay(mystery,mystery.timeSlots[1]).id,"anchor_nezu");

  for (const [name,expected] of [["清水寺","kyoto"],["清水区","shizuoka"],["熱海銀座","shizuoka"],["Menya Shirakawa","gifu"]]) {
    const slot={locTo:name};
    const match=c.plannerRoute.stopForDay({day:1,timeSlots:[slot]},slot);
    assert.equal(match?.prefId,expected,name);
    if (name==="Menya Shirakawa") assert.equal(match.id,"takayama");
  }
  const names=route.stops.map(s=>s.id);
  c.setMapQuickScope("tokyoOnly");
  c.resetInteractiveMapView();
  assert.deepEqual(c.plannerRoute.build().stops.map(s=>s.id),names);
  assert.ok(!c.isActiveTripDirty());

  const meals=()=>[c.state.dataEn,c.state.dataJa].map(data=>data.days.flatMap(d=>d.timeSlots)
    .filter(s=>s.linkType==="food"));
  const id=meals()[0].find(s=>s.linkId).linkId;
  const before=clone(meals());
  c.deleteFood(id);
  const expected=clone(before);
  for (const slots of expected) for (const s of slots) if (s.linkId===id) delete s.linkId;
  assert.deepEqual(clone(meals()),expected,"Removing a restaurant must preserve the visit");
  c.undoLastChange();
  assert.deepEqual(clone(meals()),before,"Undo restores both language links");
  assert.ok(!c.isActiveTripDirty());
}

checkDraftAndPins();
checkDayCopies();
checkServiceReview();
checkExcludedLine();
checkPlannerV4();
checkStayAreas();
checkCatalog();
checkExampleUpdate();
checkItineraryRevision();
checkTransit();
checkSchedule();
checkCreationAndReset();
checkRecovery();
require("./tests/planning-regressions")().then(() => {
  console.log("PLANNER_REGRESSIONS_PASSED");
}).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
