// Exercise the app in a real, offline Chromium renderer without touching the user's profile.
const { app, BrowserWindow } = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const temp = fs.mkdtempSync(path.join(app.getPath("temp"), "jp-trip-ui-"));
app.setPath("userData", temp);

// HTMLElement.click() bypasses pointer hit testing, including pointer-events:none.
async function checkNavigation(page) {
  const read = code => page.executeJavaScript(code);
  const frame = () => read("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))");
  async function press(selector) {
    const point=await read(`(() => {
      const button=document.querySelector(${JSON.stringify(selector)});
      const rect=button.getBoundingClientRect();
      const x=Math.round(rect.left+rect.width/2), y=Math.round(rect.top+rect.height/2);
      const hit=document.elementFromPoint(x,y);
      if (!rect.width || !button.contains(hit)) return {blockedBy:hit?.id || hit?.className || "outside viewport"};
      return {x,y};
    })()`);
    assert.ok(!point.blockedBy,selector+" blocked by "+point.blockedBy);
    for (const type of ["mouseMove","mouseDown","mouseUp"]) {
      page.sendInputEvent({type,...point,button:"left",clickCount:1});
    }
    await frame();
  }
  await frame();
  for (const tab of ["itinerary","hotels","budget","rail","guides","overview"]) {
    if (tab==="guides") await press("#btnNavMoreActions");
    const list=tab==="guides" ? "#navMoreMenu" : "#navTabList";
    await press(`${list} [data-tab="${tab}"]`);
    assert.equal(await read("document.querySelector('.tab-pane.active')?.id"),"tab-"+tab);
  }
}

function checkAuditFixes() {
  const q=selector=>document.querySelector(selector);
  const check=(value,label)=>{ if(!value) throw new Error(label); };
  const go=tab=>switchTab(tab,null,{skipScroll:true});
  loadTripPreset("userpreset_feb2027_16d",{force:true,skipUndo:true});
  state.lang="en";
  const first=state.dataEn.days[0];
  Object.assign(first,{legs:["JR Yamanote ¥300"],jrOnly:300,totalAllLegs:300,transitLegs:[]});
  state.dataJa.days[0].legs=["JR山手線 300円"];
  for (const data of [state.dataEn,state.dataJa]) {
    Object.assign(data.days[1],{hotel:"",stay:0,bookingRef:"",legs:[],transitLegs:[],jrOnly:0,totalAllLegs:0,travelActualAdd:0});
    data.days[2].bookingRef="protected";
  }
  state.selectedPassId="jrall7";
  state.passStartDay=1;
  syncRailFaresToBudget({force:true,silent:true});
  refreshActiveViews();
  go("itinerary");
  openScheduleDayDetail(1);
  const before=computeBudgetSummary().finalGrandTotalGroup;
  q(".plan-heading [data-action=copy-days]").click();
  const dialog=q("dialog.copy-days[open]");
  dialog.querySelector("[name=dest1]").click();
  dialog.querySelector("[name=dest2]").click();
  check(dialog.querySelector(".copy-preview").textContent.includes("protected"),"Copy preview missed booking");
  dialog.querySelector("[value=apply]").click();
  check(state.dataEn.days[1].hotel===first.hotel && state.dataJa.days[1].hotel===state.dataJa.days[0].hotel,"Stay copy");
  check(state.dataJa.days[1].legs[0]==="JR山手線 300円" && state.dataEn.days[1].jrOnly===300,"Trip legs out of sync");
  check(state.dataEn.days[2].bookingRef==="protected" && state.dataEn.days[1]._syncedRailYouPay===0,"Applied pass or reference lost");
  undoLastChange();
  check(!state.dataEn.days[1].legs.length && !state.dataEn.days[1].hotel && computeBudgetSummary().finalGrandTotalGroup===before,"Copy needs a single undo");

  go("gourmet");
  const search=q("#gourmetQuery"), row=q("#gourmetGrid .resource-row");
  search.focus();
  const query=value=>{search.value=value;search.dispatchEvent(new Event("input",{bubbles:true}));};
  query("nothing-matches-xyz");
  check(!q("#gourmetGrid .resource-row") && !q("#gourmetGrid .tool-panel"),"Empty search");
  query("");
  check(document.activeElement===search && row===q("#gourmetGrid .resource-row") && q("#gourmetGrid .tool-panel"),"Search lost focus or replaced rows");
  state.lang="ja";
  refreshActiveViews();
  check(q("#newTripModalTitle").textContent==="新しい旅" && q("#gourmetQuery")!==search,"Labels or search cache stale");
  state.lang="en";

  const d=state.dataEn.days[0];
  Object.assign(d,{legs:["Shinkansen ¥300"],jrOnly:300,totalAllLegs:300,transitLegs:[]});
  state.selectedPassId="hokuriku7";
  refreshActiveViews();
  go("rail");
  q("#railHead [data-action=rail-fares]").click();
  const form=q("#fare-0 .review-leg");
  const current=()=>evaluateRailDay(state.dataEn.days[0],JR_PASS_CATALOG.find(p=>p.id==="hokuriku7"),1,7,new Set(["Tokyo"]));
  check(current().pendingJr===300 && !current().coveredJr,"Unconfirmed service counted");
  form.closest("details").open=true;
  form.elements.namedItem("operator").value="JR East";
  form.elements.namedItem("line").value="Hokuriku Shinkansen";
  form.requestSubmit();
  check(current().coveredJr===300 && state.dataJa.days[0].transitLegs[0].line==="Hokuriku Shinkansen","Review failed");
  check(state.syncedPass.selectedPassId==="jrall7","Review changed applied pass");
  undoLastChange();
  check(current().pendingJr===300,"Undo lost review state");

  go("itinerary");
  const slot=state.dataEn.days[0].timeSlots.find(s=>s.category==="meal"),food=state.dataEn.food[0];
  Object.assign(slot,{linkType:"food",linkId:String(food.id),placeName:food.place,locTo:"Omoide Yokocho"});
  openPlanDetailModal(0,slot.id);
  check(slot.placeName===food.place,"Saved venue was rewritten on open");
  q("[data-action=use-destination]").click();
  check(slot.placeName===slot.locTo && !slot.linkId,"Manual venue correction failed");
  closeAllModals();
  undoLastChange();
  check(state.dataEn.days[0].timeSlots.find(s=>s.id===slot.id).placeName===food.place,"Venue correction undo");
  return "PASS";
}

async function checkTools() {
  const el = id => document.getElementById(id);
  const one = selector => document.querySelector(selector);
  const change = (node, value, type="change") => {
    node.value = value;
    node.dispatchEvent(new Event(type, {bubbles:true}));
  };
  const check = (flag, msg) => { if (!flag) throw Error(msg); };
  const switchTrip = id => loadTripPreset(id, {skipUndo:true, force:true});
  const total = () => computeBudgetSummary().finalGrandTotalGroup;
  const go = tab => switchTab(tab,null,{skipScroll:true});
  switchTrip("userpreset_feb2027_16d");
  go("budget");
  const start = total();
  openTripSettings();
  const end = el("tripEndDate");
  const originalEnd = state.endDate;
  end.focus();
  change(end,"");
  check(end.value === originalEnd && state.endDate === originalEnd,"End date disappeared on clear");
  closeAllModals();
  check(!one(".kpi-strip, #kpiPassSavingsJpy") && !el("tab-budget").textContent.includes("Trip totals & pass"),"Old pass comparison returned");
  check(el("amount-2-1").textContent === fmtJpy(dayEstimate(curData().days[1],computeBudgetSummary()).travel),"Missing local fares");
  one("#tab-budget .regional").open = true;
  go("rail");
  const pass = one('#railStrategyCards [data-pass-id]:not([data-pass-id="none"])');
  pass.click();
  check(total() === start && state.selectedPassId === pass.dataset.passId,"Preview modified trip costs");
  one("#passStartSelect button").click();
  change(el("passPrice"),"17890");
  check(total() === start && state.customPassPrice===17890,"Preview leaked into budget");
  syncRailFaresToBudget({force:true});
  go("budget");
  check(computeBudgetSummary().railPassGroup>0 && el("budgetRailPassJpy"),"Missing applied pass");
  one("#tab-budget .regional").open = true;
  switchTrip("goldenRoute");
  go("budget");
  check(!state.syncedPass && !state.syncedRailPassCost && !state.syncedRailPassNameEn && state.customPassPrice == null && !el("budgetRailPassJpy"),"Pass leaked across presets");
  check(!one("#tab-budget .regional").open && el("budgetFinalGrandTotalJpy").textContent === fmtJpy(total()),"Old budget disclosure or ledger");
  switchTrip("userpreset_feb2027_16d");
  check(start === total(),"Trip price changed after revisiting");
  go("hotels");
  const stay = getDerivedHotelStays(curData())[1];
  jumpToLinkedEntity("hotels",{entityId:stay.stayIndex});
  check(one("#hotelGrid .tool-inner h2").textContent === stay.name,"Stay selection not linked");
  check(one("#hotelGrid .stay-summary").textContent.includes("Booking note (optional)"),"Unclear booking note");
  check(!one("#hotelGrid .pending, #hotelGrid .stay-note:not([hidden]), #hotelGrid .tool-chips"),"Empty notes treated as alerts");
  one("#hotelGrid .stay-editor").open=true;
  change(one("[data-change-action=stay-booking]"),"F-1");
  check(getDerivedHotelStays(curData())[1].bookingNote === "F-1","Booking not mirrored");
  check(!one("#hotelGrid .picked .stay-note").hidden,"Missing saved note indicator");
  go("gourmet");
  const count = curData().food.length;
  change(el("gourmetQuery"),"zzzz-no-match","input");
  check(!one("#gourmetGrid .resource-row"),"Search left stale results");
  switchTrip("goldenRoute");
  check(!el("gourmetQuery").value && one(".resource-row"),"Search leaked across trips");
  switchTrip("userpreset_feb2027_16d");
  go("gourmet");
  check(curData().food.length===count,"Filter damaged catalogue");
  const visit = one("[data-action=toggle-food-tried]");
  visit.focus();
  visit.click();
  check(visit.isConnected && document.activeElement===visit && visit.textContent.includes("Undo"),"Dining update lost focus");
  check(one("#gourmetGrid .picked .tool-subject b svg"),"Missing visit indicator");
  check(curData().food.some(f=>f.tried),"Mark tried");
  for (const [tab,prefix] of [["access","Access"],["guides","Guide"]]) {
    go(tab);
    const field = tab==="guides"?"Location":"Place";
    el("new"+prefix+field).value="Test resource";
    el("new"+prefix+"Url").value="https://example.org/guide";
    one("#tab-"+tab+" .tool-form button").click();
    check(one("#tab-"+tab+" .tool-inner h2").textContent==="Test resource","Resource selection "+tab);
    one("#tab-"+tab+" .tool-inner [data-action^=delete]").click();
    check(!curData()[tab].some(x=>x.url==="https://example.org/guide"),"Delete "+tab);
  }
  go("shopping");
  one('#shoppingView [data-action="start-shopping"]').click();
  check(document.activeElement===el("newShopName"),"Shopping starter did not open the form");
  el("newShopName").value="Tea";
  el("newShopQty").value="2";
  el("newShopPrice").value="5500";
  el("btnAddShoppingItem").click();
  check(total()===start+11000,"Shopping not added");
  one(".shop-item summary").click();
  const itemName=one(".shop-item input[data-field=name]");
  itemName.focus();
  change(itemName,"Matcha");
  check(itemName.isConnected && document.activeElement===itemName,"Shopping edit lost focus");
  one('#shoppingView [data-key="need"]').click();
  one("#shoppingView input[data-field=bought]").click();
  check(!one(".shop-item") && document.activeElement===one('#shoppingView [data-key="need"]'),"Empty filter lost focus");
  check(state.shoppingList[0].bought && total()===start+11000,"Bought double counted");
  el("chkTaxFreeToggle").click();
  check(total()===start+10000,"Tax estimate mismatch");
  go("budget");
  check(el("budgetFinalGrandTotalJpy").textContent===fmtJpy(total()),"Budget stale after shopping");
  go("itinerary");
  setScheduleViewMode("compact");
  const food = one('#itineraryList input[data-field="fun"]');
  change(food, "-100");
  check(food.value === "0" && curData().days[0].fun === 0, "Compact editor retained a negative value");
  return "PASS";
}

async function exercisePlanner() {
  const byId = id => document.getElementById(id);
  const expect = (ok, message) => { if (!ok) throw Error(message); };
  const click = id => byId(id).click();
  const input = (el, value, type = "change") => {
    el.value = value;
    el.dispatchEvent(new Event(type, { bubbles: true }));
  };
  const events = { overview: 0, itinerary: 0, hotels: 0 };
  for (const [tab, fn] of Object.entries({ overview: "renderOverviewTab", itinerary: "renderItineraryCards", hotels: "renderHotelsTab" })) {
    const original = window[fn];
    window[fn] = (...args) => { events[tab]++; return original(...args); };
  }
  expect(state.darkMode && document.body.classList.contains("dark-mode"), "Fresh install must start in dark mode");
  click("openSettings");
  expect(byId("tripSettingsBackdrop").classList.contains("open"), "Trip settings");
  const fx = byId("fxRateInput");
  fx.focus();
  for (const value of ["0.0", "0.01", "0.0109"]) input(fx, value, "input");
  expect(events.overview === 0 && state.fxRate === 0.01, "FX precision or map redraw");
  input(fx, "123.456");
  expect(state.fxRate === 123.46 && fx.value === "123.46", "Displayed and applied FX");
  fx.blur();
  closeAllModals();
  jumpToLinkedEntity("hotels", {});
  expect(events.hotels === 1, "Duplicate hotel render");
  openScheduleDayDetail(1);
  expect(events.itinerary === 1 && byId("tab-itinerary").classList.contains("active"), "Day navigation");
  const stay = state.dataEn.days[0].timeSlots.find(slot => slot.category === "stay");
  openPlanDetailModal(0, stay.id);
  document.querySelector('[data-action="plan-edit"]').click();
  byId("pmLinkEntity").value = "hotel:1";
  byId("planModalEditForm").querySelector(".btn-primary").click();
  const resolved = resolveSlotLinks(stay, state.dataEn.days[0], state.dataEn, true);
  expect(resolved.linkedEntityId === "1", "Manual link ignored");
  expect(byId("btnUndo").style.display !== "none", "Undo hidden");
  click("tabBtnBudget");
  const cell = byId("budgetTableBody").querySelector("input[type=number]");
  const before = byId("budgetHeroDashboard").textContent;
  const oldLead = byId("budgetAnalyticsLead").textContent;
  const dateButton=document.querySelector("#dateIndex button");
  cell.focus();
  input(cell, "98765");
  expect(document.querySelector("#dateIndex button")===dateButton,"Ledger edit rebuilt the day picker");
  expect(document.activeElement === cell && cell.isConnected, "Lost active ledger cell");
  expect(before !== byId("budgetHeroDashboard").textContent && oldLead !== byId("budgetAnalyticsLead").textContent, "Stale analytics");
  expect(byId("budgetFinalGrandTotalJpy").textContent === fmtJpy(computeBudgetSummary().finalGrandTotalGroup), "Stale footer");
  const one = q => document.querySelector(q);
  for (const btn of document.querySelectorAll(".tab-btn[data-tab]")) {
    btn.click();
    expect(byId("tab-"+btn.dataset.tab).getClientRects().length, "Inactive tab "+btn.dataset.tab);
  }
  click("btnNavMoreActions");
  one("#navMoreTabsSection [data-tab=guides]").click();
  expect(state.activeTab === "guides", "More menu routing");
  one(".tab-btn[data-tab=rail]").click();
  const option = one("#railStrategyCards button[data-pass-id]");
  const id = option.dataset.passId;
  const prior = computeBudgetSummary().finalGrandTotalGroup;
  option.click();
  expect(state.selectedPassId === id && computeBudgetSummary().finalGrandTotalGroup === prior, "Rail comparison changed the budget");
  one(".index-day").click();
  expect(one(".date-arrows button").disabled && state.selectedScheduleDay === 1, "Day 1 boundary");
  one(".date-arrows button:last-child").click();
  expect(state.selectedScheduleDay === 2 && !one(".date-arrows button:last-child").disabled, "Next day");
  one('[data-layout="split"]').click();
  expect(one("#dayMapHost #dynamicJapanMapSvg") && window.routeMapDay.day === 2, "Split map");
  const zoom = async () => {
    const old = byId("dynamicJapanMapSvg").getAttribute("viewBox");
    one("#overviewMapCard .gmaps-ctrl-btn").click();
    await new Promise(requestAnimationFrame);
    expect(old !== byId("dynamicJapanMapSvg").getAttribute("viewBox"), `Map zoom did not change at ${state.activeTab} from ${old} to ${JSON.stringify(window._liveMapViewBox)}`);
  };
  await zoom();
  one('[data-layout="map"]').click();
  one(".date-arrows button:last-child").click();
  expect(window.routeMapDay.day === 3, "Map did not follow the selected day");
  one(".tab-btn[data-tab=overview]").click();
  expect(!window.routeMapDay && one("#mapHome #dynamicJapanMapSvg"), "Overview map not restored");
  await zoom();
  one(".index-day").click();
  one('[data-layout="list"]').click();
  click("btnHeroShareExport");
  expect(byId("shareExportModalBackdrop").classList.contains("open"), "Share and export");
  closeAllModals();
  click("btnNewBlankTrip");
  byId("newTripParty").value = "2";
  click("btnConfirmNewTrip");
  if (byId("confirmModalBackdrop").open) click("confirmModalOk");
  expect(!state.startDate && state.selectedScheduleDay === 1 && state.paxCount === 2 && !getMatchedJapanLocations().length, "Blank trip defaults");
  expect(!computeBudgetSummary().finalGrandTotalGroup && !state.dataEn.days[0].timeSlots.length, "Unexpected estimates");
  one(".tab-btn[data-tab=overview]").click();
  one(".map-layers").click();
  expect(!one("#mapToolsPanel").hidden && one(".map-note").offsetWidth, "Stops & layers on a blank map");
  one(".map-layers").click();
  one(".index-day").click();
  one(".plan-heading button").click();
  expect(one("#newPlanSheet.open") && document.activeElement === byId("newSlotDesc_1"), "Add plan modal");
  byId("newSlotDesc_1").value = "Visit Kyoto";
  byId("newSlotLocTo_1").value = "Kyoto";
  one("#newPlanSheet .btn-primary").click();
  expect(state.dataEn.days[0].timeSlots.length === 1 && !one("#newPlanSheet.open"), "Plan was not added");
  for (let i=0; i<3; i++) updateDayField(i,"hotel","Test hotel");
  one(".tab-btn[data-tab=hotels]").click();
  one(".stay-editor summary").click();
  one(".stay-editor input").value = "10000";
  one('[data-action="split-stay"]').click();
  expect(one(".stay-editor[open]") && one(".night-prices button:last-child").textContent.includes("3,334"), "Remainder missing in stay editor");
  expect(state.dataEn.days.map(d=>d.stay).join() === "3333,3333,3334,0,0,0,0", "Nightly allocation");
  click("openSettings");
  click("heroLangJa");
  expect(state.lang === "ja" && byId("settingsHeading").textContent.includes("設定"), "JP settings");
  click("heroLangEn");
  click("themeBtn");
  expect(!state.darkMode, "Light theme");
  click("themeBtn");
  closeAllModals();
  click("btnNewBlankTrip");
  byId("newTripTitleInput").value = "Long trip";
  byId("newTripDaysInput").value = "60";
  byId("newTripEmptySlots").checked = false;
  byId("newTripCostMode").value = "estimate";
  click("btnConfirmNewTrip");
  expect(byId("confirmModalBackdrop").open, "Creating another trip must guard the draft");
  click("confirmModalCancel");
  expect(byId("newTripModalBackdrop").open && state.dataEn.days.length===7, "Cancelling must return to the wizard");
  click("btnConfirmNewTrip");
  click("confirmModalOk");
  expect(state.dataEn.days.length === 60, "Wizard length");
  switchTab("itinerary");
  state.scheduleViewMode = "compact";
  state.expandedDays = {};
  renderItineraryCards();
  const list = byId("itineraryList");
  const compact = {
    days: list.querySelectorAll("article").length,
    inputs: list.querySelectorAll("input").length,
    hiddenInputs: list.querySelectorAll(".day-detail-drawer input").length,
    characters: list.innerHTML.length
  };
  expect(compact.days === 60 && !compact.hiddenInputs, "Closed editors were constructed");
  const pickers=list.querySelectorAll(".day-move-select");
  expect(pickers.length===60 && [...pickers].every(p=>p.options.length===1),"Hidden move destinations mounted");
  pickers[5].dispatchEvent(new FocusEvent("focus"));
  expect(pickers[5].options.length===60 && pickers[5].value==="5","Move picker lost current day");
  click("toggle-slots-2");
  expect(byId("toggle-slots-2").getAttribute("aria-expanded")==="true","Expand state lost");
  expect(byId("newSlotDesc_2"), "Lazy editor unavailable");
  const rows = byId("day-detail-drawer-2").querySelectorAll("tbody tr");
  const second = state.dataEn.days[1].timeSlots[1].id;
  const transfer = new DataTransfer();
  const drag = (el, name) => el.dispatchEvent(new DragEvent(name, { bubbles: true, dataTransfer: transfer, cancelable: true }));
  drag(rows[0], "dragstart");
  drag(rows[1], "drop");
  expect(state.dataEn.days[1].timeSlots[0].id === second, "Slot drag failed");
  expect(state.dataEn.days[1].day === 2, "Slot drag moved a day");
  input(byId("day-detail-drawer-2").querySelector(".slot-desc-input"),"New plan after drag");
  expect(state.dataEn.days[1].timeSlots[0].desc==="New plan after drag","Compact edit reached wrong slot");
  click("toggle-slots-2");
  expect(byId("toggle-slots-2").getAttribute("aria-expanded")==="false","Collapse state lost");
  byId("itinerarySearch").value = "no matches";
  filterRegionKey("ALL");
  expect(!byId("itinerarySearch").value && list.querySelectorAll("article").length === 60, "Search reset");
  byId("itinerarySearch").value = "no matches";
  preparePrint();
  expect(byId("printTrip").querySelectorAll(".print-day").length === 60, "Incomplete print data");
  finishPrint();
  expect(!byId("printTrip") && byId("itinerarySearch").value === "no matches", "Print lost search");
  clearItinerarySearch();
  openScheduleDayDetail(1);
  debouncedUpdateCustomTitle("Saved on close");
  window.dispatchEvent(new Event("pagehide"));
  return compact;
}

app.whenReady().then(async () => {
  const errors = [];
  const win = new BrowserWindow({ width: 1400, height: 980, show: false, webPreferences: { sandbox: true, backgroundThrottling: false } });
  const page = win.webContents;
  page.session.webRequest.onBeforeRequest({ urls: ["https://*/*", "http://*/*"] }, (_details, done) => done({ cancel: true }));
  page.on("console-message", (_, level, message) => {
    if (level >= 3 && !/ERR_BLOCKED_BY_CLIENT/.test(message)) errors.push(message);
  });
  const file = path.resolve(process.argv[2] || path.join(__dirname, "../src/index.html"));
  await win.loadFile(file);
  const run = code => page.executeJavaScript(code);
  await checkNavigation(page);
  await require("./tests/responsive-layout")(page);
  assert.equal(await run("window.APP_VERSION"),require("../package.json").version);
  const result = await run("(" + exercisePlanner.toString() + ")()");
  await win.loadFile(file);
  assert.equal(await run("state.customTitleEn"), "Saved on close");
  assert.equal(await run("state.dataEn.days.length"), 60);
  if (process.env.JP_TEST_SCREENSHOT) {
    await page.insertCSS("* { animation: none !important; transition: none !important; }");
    await new Promise(resolve => setTimeout(resolve, 700));
    const shot = await page.capturePage();
    const name = path.join(temp, "planner.png");
    fs.writeFileSync(name, shot.toPNG());
    console.log(name);
  }
  assert.equal(await run("(" + checkTools.toString() + ")()"), "PASS");
  assert.equal(await run("(" + checkAuditFixes.toString() + ")()"), "PASS");
  const {preset} = require("../itineraries/Kyushu_Unique_16d_Feb2027.jptrip.json");
  const trip = {startDate:preset.startDate,days:preset.dataEn.days};
  const remake = require("./tests/remake-kyushu");
  result.kyushu=await run("("+remake.toString()+")("+JSON.stringify(trip)+")");
  assert.deepEqual(errors, []);
  console.log("UI_TESTS_PASSED", JSON.stringify(result));
  app.exit(0);
}).catch(error => {
  console.error(error);
  app.exit(1);
});
