// Integration checks for state shared across multiple views and export formats.
const assert = require("node:assert/strict");
const { createDomSandbox } = require("../lib/dom-sandbox");
const create = () => createDomSandbox({fakeTimers:true});

function checkLodging() {
  const {ctx:c, getEl} = create();
  const s = c.state;
  function compare(mode, count, share, expected) {
    Object.assign(s, {budgetMode:mode, paxCount:count, shareHotelRoom:share});
    c.renderHotelsTab();
    assert.equal(c.computeBudgetSummary().stayGroup, expected);
    assert.ok(getEl("hotelsHead").innerHTML.includes(c.fmtJpy(expected)));
    const sheets = c.buildTripSheets(c.tripExportData());
    assert.equal(sheets[3].rows.at(-1)[7].v, expected);
  }
  compare("group",2,false,266949);
  compare("per_person",2,true,266949);
  compare("per_person",2,false,533898);
  const three = c.getDerivedHotelStays(c.curData()).find(h=>h.nights === 3);
  for (const total of [10000,0]) {
    c.tripTools.view("hotels").selected = String(three.stayIndex);
    assert.ok(c.applyStayTotal(three.stayKey,total));
    compare("per_person",2,false,533898 + 2*(total-three.totalJpy));
    const html = getEl("hotelGrid").innerHTML;
    assert.ok(html.includes('required step="1" value="' + total + '"'), "Quote retains the input amount");
    assert.ok(html.includes("Avg "+c.fmtJpy(Math.round(2*total/3))), "Round only after multiplying");
    for (const ds of [s.dataEn,s.dataJa]) {
      assert.equal(three.dayNums.reduce((sum,n)=>sum+ds.days[n-1].stay,0),total);
    }
    c.undoLastChange();
    compare("per_person",2,false,533898);
  }
  compare("per_person",1,false,266949);
}

function checkInputs() {
  const {ctx:c,getEl} = create();
  const s = c.state;
  for (const ds of [s.dataEn,s.dataJa]) {
    const tea = ds.food.find(x=>/Taisho Roman|大正浪漫/.test(x.place));
    assert.ok(tea);
    assert.match(c.resolveTabelogUrlForItem(tea,ds===s.dataJa), /\/aomori\//);
    ds.days[0].timeSlots = ["10:00","9:00","9:00",""].map((timeFrom,i)=>({
      id:"a"+i, timeFrom, timeTo:"11:00", desc:"Plan "+i
    }));
  }
  const cafe = {place:"Cafe",region:"Aomori & Morioka"};
  assert.match(c.resolveTabelogUrlForItem(cafe),/\/en\/rstLst/);
  assert.match(c.resolveTabelogUrlForItem({...cafe,region:"Aomori",transitText:"From Morioka"}),/\/aomori\//);
  const tabelogUrl = "https://tabelog.com/en/tokyo/A00001/";
  assert.equal(c.resolveTabelogUrlForItem({...cafe,tabelogUrl}),tabelogUrl);

  const ids = ds => ds.days[0].timeSlots.map(x=>x.id).join(",");
  c.sortDayTimeSlots(0);
  for (const ds of [s.dataEn,s.dataJa]) assert.equal(ids(ds),"a1,a2,a0,a3");
  c.sortDayTimeSlots(0);
  c.undoLastChange();
  for (const ds of [s.dataEn,s.dataJa]) assert.equal(ids(ds),"a0,a1,a2,a3");

  getEl("newShopName").value = "Tea";
  getEl("newShopUrl").value = "ftp://example.org/tea";
  c.addShoppingItem();
  assert.equal(s.shoppingList.length,0);
  const url = "https://example.org/tea";
  getEl("newShopUrl").value = url;
  c.addShoppingItem();
  const item = s.shoppingList[0];
  c.updateShoppingItem(item.id,"url","ftp://example.org/tea");
  assert.equal(item.url,url);
  s.prepDone = undefined;
  assert.equal(c.buildTripSheets(c.tripExportData()).length,8);
}

function checkRoundTrips() {
  const {ctx:c} = create();
  const s = c.state;
  const leg = {kind:"mixed",fare:910,jrFare:700,line:"JR + bus",added:true,operator:"local",needsReview:false};
  const user = {airfareJpy:7000,_syncedRailYouPay:910,_hotelManual:true,extraTransitJpy:200,bookingRef:"Ref"};
  const raw = {days:[{...user, legs:["Trip"],transitLegs:[{...leg,unknown:42}],timeSlots:[],unknown:42},{}]};
  const [day, starter] = c.normalizeTripDataset(raw).days;
  for (const [key,value] of Object.entries(user)) assert.equal(day[key],value);
  assert.deepEqual({...day.transitLegs[0]},leg);
  assert.equal(day.unknown,undefined);
  assert.equal(day.timeSlots.length,0);
  assert.equal(starter.timeSlots,undefined);
  for (const {id} of [...c.PRESET_CATALOG_META,...s.savedCustomPresets]) {
    c.loadTripPreset(id,{force:true,skipUndo:true,silent:true});
    assert.ok(!c.isActiveTripDirty(),"Untouched example marked modified: "+id);
  }
}

async function checkRates() {
  const {ctx:c} = create();
  const s = c.state;
  const cached = {ok:true, fromCache:true, stale:true, fetchedAt:Date.now()-3*86400000,rates:{SGD:123,USD:150}};
  c.fetchLiveFxRates = async()=>cached;
  await c.applyFxRateForCurrency("SGD",{force:true,silent:true});
  assert.equal(s.fxSource,"stale");
  for (const en of [true,false]) assert.match(c.getFxStatusMeta(en).text,/\d{4}/);
  c.getCachedFxEntry = ()=>cached;
  c.updateCurrencyCode("USD");
  assert.equal(c.getFxStatusMeta(true).mode,"stale");
  await Promise.resolve();
  Object.assign(s,{fxManualOverride:true,fxSource:"manual",fxRate:88,fxLastUpdated:1234,animationsPaused:false});
  const values = ()=>[s.currencyCode,s.fxRate,s.fxSource,s.fxManualOverride,s.fxLastUpdated];
  const before = values(), saved = s.savedCustomPresets.map(p=>p.id).join();
  c.showConfirmModal = (_title,_body,accept)=>accept();
  c.confirmResetDefaultData();
  assert.deepEqual(values(),["SGD",122,"default",false,null]);
  assert.equal(s.animationsPaused,false);
  assert.equal(s.savedCustomPresets.map(p=>p.id).join(),saved);
  c.undoLastChange();
  assert.deepEqual(values(),before);
}

module.exports = async function() {
  checkLodging();
  checkInputs();
  checkRoundTrips();
  await checkRates();
};
