// Exercise the app in a real, offline Chromium renderer without touching the user's profile.
const { app, BrowserWindow } = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const temp = fs.mkdtempSync(path.join(app.getPath("temp"), "jp-trip-ui-"));
app.setPath("userData", temp);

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
  expect(window.APP_VERSION === "3.5.0", "Unexpected version");
  const fx = byId("fxRateInput");
  fx.focus();
  for (const value of ["0.0", "0.01", "0.0109"]) input(fx, value, "input");
  expect(events.overview === 0 && state.fxRate === 0.0109, "FX precision or map redraw");
  fx.blur();
  jumpToLinkedEntity("hotels", {});
  expect(events.hotels === 1, "Duplicate hotel render");
  openScheduleDayDetail(1);
  expect(events.itinerary === 1 && byId("tab-itinerary").classList.contains("active"), "Day navigation");
  const stay = state.dataEn.days[0].timeSlots.find(slot => slot.category === "stay");
  openPlanDetailModal(0, stay.id);
  togglePlanModalEdit(true);
  byId("pmLinkEntity").value = "hotel:1";
  byId("planModalEditForm").querySelector(".btn-primary").click();
  const resolved = resolveSlotLinks(stay, state.dataEn.days[0], state.dataEn, true);
  expect(resolved.linkedEntityId === "1", "Manual link ignored");
  expect(byId("btnUndo").style.display !== "none", "Undo hidden");
  click("tabBtnBudget");
  const cell = byId("budgetTableBody").querySelector("input[type=number]");
  const before = byId("budgetHeroDashboard").textContent;
  const oldLead = byId("budgetAnalyticsLead").textContent;
  cell.focus();
  input(cell, "98765");
  expect(document.activeElement === cell && cell.isConnected, "Lost active ledger cell");
  expect(before !== byId("budgetHeroDashboard").textContent && oldLead !== byId("budgetAnalyticsLead").textContent, "Stale analytics");
  expect(byId("budgetFinalGrandTotalJpy").textContent === fmtJpy(computeBudgetSummary().finalGrandTotalGroup), "Stale footer");
  for (const btn of document.querySelectorAll(".tab-btn[data-tab]")) btn.click();
  click("btnNewBlankTrip");
  byId("newTripTitleInput").value = "Long trip";
  byId("newTripDaysInput").value = "60";
  byId("newTripEmptySlots").checked = false;
  byId("newTripCostMode").value = "estimate";
  click("btnConfirmNewTrip");
  expect(state.dataEn.days.length === 60, "Wizard length");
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
  toggleDayDetail(2);
  expect(byId("newSlotDesc_2"), "Lazy editor unavailable");
  const rows = byId("day-detail-drawer-2").querySelectorAll("tbody tr");
  const second = state.dataEn.days[1].timeSlots[1].id;
  const transfer = new DataTransfer();
  const drag = (el, name) => el.dispatchEvent(new DragEvent(name, { bubbles: true, dataTransfer: transfer, cancelable: true }));
  drag(rows[0], "dragstart");
  drag(rows[1], "drop");
  expect(state.dataEn.days[1].timeSlots[0].id === second, "Slot drag failed");
  expect(state.dataEn.days[1].day === 2, "Slot drag moved a day");
  byId("itinerarySearch").value = "no matches";
  filterRegionKey("ALL");
  expect(!byId("itinerarySearch").value && list.querySelectorAll("article").length === 60, "Search reset");
  byId("itinerarySearch").value = "no matches";
  preparePrint();
  expect(byId("budgetTableBody").rows.length === 60 && !list.textContent.includes("No days match"), "Incomplete print data");
  finishPrint();
  expect(byId("itinerarySearch").value === "no matches", "Print lost search");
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
  assert.deepEqual(errors, []);
  console.log("UI_TESTS_PASSED", JSON.stringify(result));
  app.exit(0);
}).catch(error => {
  console.error(error);
  app.exit(1);
});
