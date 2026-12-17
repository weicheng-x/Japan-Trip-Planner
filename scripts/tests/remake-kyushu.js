// Chromium UI exercise. The sample supplies the keystrokes, never the app state.
module.exports = function remakeKyushu(trip) {
  const q=selector=>document.querySelector(selector);
  const check=(ok,msg)=>{if (!ok) throw Error(msg);};
  function control(selector) {
    const node=q(selector);
    check(node?.getClientRects().length && !node.disabled,"Cannot use "+selector);
    return node;
  }
  const click=selector=>control(selector).click();
  function fill(selector,value) {
    const node=control(selector);
    if (node.value===String(value)) return;
    node.focus();
    node.value=value;
    for (const type of ["input","change"]) node.dispatchEvent(new Event(type,{bubbles:true}));
    node.blur();
  }
  click("#btnNewBlankTrip");
  fill("#newTripTitleInput","Kyushu UI test");
  fill("#newTripDaysInput",trip.days.length);
  fill("#newTripStartInput",trip.startDate);
  fill("#newTripParty",1);
  click("#btnConfirmNewTrip");
  if (q("#confirmModalBackdrop[open]")) click("#confirmModalOk");
  check(state.dataEn.days.every(d=>!d.hotel && !d.timeSlots.length && !d.stay),"Blank trip had bookings or plans");

  const plans=d=>d.timeSlots.map(s=>[s.timeFrom,s.timeTo,s.desc,s.category,s.locFrom,s.locTo,s.placeName].join("\t")).join("\n");
  const enter=()=>{
    click(".plan-heading [data-action=new-plan]");
    click("[data-action=entry-mode][data-many]");
  };
  let count=0, fares=0;
  for (const d of trip.days) {
    const n=d.day;
    if (n>1) click(`.index-day[data-day-num="${n}"]`);
    click("#editDay");
    fill("#dayRegion",d.region);
    fill("#dayHotel",d.hotel || "");
    fill("#dayRate",d.stay);
    fill("#dayFun",d.fun);
    fill("#dayTitleInput",d.routeJp);
    click("#editDay");
    enter();
    if (n===1) {
      fill("#batchPlans","9:00 - 10:00 Arrival\n10:30 - 10:00 Backwards");
      check(q(".batch-entry .btn-primary").disabled && !state.dataEn.days[0].timeSlots.length,"Partial invalid paste");
    }
    const batch=plans(d);
    fill("#batchPlans",batch);
    click(".batch-entry .btn-primary");
    if (n===1) {
      click("#btnUndo");
      check(!state.dataEn.days[0].timeSlots.length,"Paste must undo as one change");
      enter();
      fill("#batchPlans",batch);
      click(".batch-entry .btn-primary");
    }
    const day=()=>state.dataEn.days[n-1];
    check(plans(day())===batch,`Time, title or place changed on D${n}`);
    check(q(".index-day.selected .day-count")?.textContent===String(d.timeSlots.length),`Stale day count ${n}`);
    count+=d.timeSlots.length;
    click(`#dayFares_${n} summary`);
    for (const [i,leg] of d.transitLegs.entries()) {
      fill("#newLegInput_"+n,d.legs[i]);
      fill("#newLegKind_"+n,leg.kind);
      fill("#newLegFare_"+n,leg.fare);
      if (leg.kind==="mixed") fill("#newLegJr_"+n,leg.jrFare);
      click(`#dayFares_${n} .new-fare button`);
      fares++;
    }
    for (const field of ["date","stay","hotel","fun","travelBase","totalAllLegs","jrOnly"]) {
      check(day()[field]===d[field],`D${n} ${field}: ${day()[field]} vs ${d[field]}`);
    }
  }
  const rail=computeRailPassMetrics().noPassEval;
  check(count===113 && fares===35 && rail.jrSum===33160 && rail.allSum===74990,"Incomplete fare or plan recreation");
  check(computeBudgetSummary().finalGrandTotalGroup===496540,"Itinerary total before shopping");
  preparePrint();
  check(q("#printTrip").querySelectorAll(".print-day").length===16 && q("#printTrip").textContent.includes(trip.days[15].timeSlots[0].desc),"Missing PDF detail");
  finishPrint();

  // The map, modal, spreadsheet and PDF must all agree on the same day.
  click("#btnNewBlankTrip");
  fill("#newTripTitleInput","Shared room");
  fill("#newTripDaysInput",2);
  fill("#newTripParty",2);
  fill("#newTripMode","per_person");
  if (!q("#newTripRoom").checked) click("#newTripRoom");
  click("#btnConfirmNewTrip");
  click("#confirmModalOk");
  click("#editDay");
  fill("#dayRegion","Kyoto");
  fill("#dayHotel","East");
  fill("#dayRate",18000);
  fill("#dayFun",4900);
  click("#editDay");
  enter();
  fill("#batchPlans","08:30 - 09:30 Fushimi Inari");
  click(".batch-entry .btn-primary");
  click("#dayFares_1 summary");
  fill("#newLegInput_1","JR");
  fill("#newLegFare_1",900);
  fill("#newLegKind_1","jr");
  click("#dayFares_1 .new-fare button");
  click(".hourly-slot-card");
  check(q("#planDetailModalBackdrop [data-action=jump-budget-day]").textContent.includes("29,600"),"Per-person budget shortcut");
  click('#planDetailModalBackdrop [data-action="add-pin"]');
  check(document.activeElement===q("#pmMapUrl"),"Pin action must focus map input");
  fill("#pmMapUrl","34.967, 135.772");
  click('#planDetailModalBackdrop [onclick^="savePlanModalEdit"]');
  click(".hourly-slot-card");
  click('#planDetailModalBackdrop [onclick^="focusDayOnOverviewMap"]');
  check(state.selectedMapStopId==="point_34.967_135.772","Map shortcut lost exact pin");
  click(".map-visits button");
  check(q("#planDetailModalBackdrop[open]")?.textContent.includes("Fushimi Inari"),"Map to plan");
  click('#planDetailModalBackdrop button[onclick="closeAllModals()"]');
  const sheets=buildTripSheets(tripExportData());
  check(sheets[2].rows[1][8].href.includes("34.967,135.772"),"Exact pin missing in Excel");
  check(sheets[1].rows[1][10].v===29600 && sheets[3].rows[1][7].v===18000,"Group cost spreadsheet");
  preparePrint();
  check(q("#printTrip .print-day").textContent.includes("29,600"),"Group cost print");
  finishPrint();
  click(".tab-btn[data-tab=hotels]");
  click(".stay-editor summary");
  const editor=q(".stay-editor");
  fill('[data-change-action="stay-booking"]',"Test reference");
  fill('.stay-editor [data-field="access"]',"Five minutes on foot");
  check(editor.isConnected && q(".stay-summary").textContent.includes("Test reference"),"Stay form lost focus or reference");

  return {count,fares};
};
