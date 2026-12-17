const assert = require("node:assert/strict");

module.exports = function({ ctx, getEl }) {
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
    assert.strictEqual(ctx.APP_VERSION, require("../../package.json").version);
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

    const dayInTokyo = { region: "Tokyo", day: 1 };
    for (const [category, locTo] of [["meal", "Omoide Yokocho"], ["travel", "Odawara"], ["sightseeing", "Meiji Jingu"]]) {
      const slot = { category, locTo, desc: "Ramen in Tokyo" };
      const result = ctx.resolveSlotLinks(slot, dayInTokyo, sampleDs, true);
      assert.strictEqual(result.venueName, locTo);
      assert(result.googleMapsUrl.includes(encodeURIComponent(locTo)));
      if (category === "travel") assert.strictEqual(decodeURIComponent(result.googleMapsUrl.split("query=")[1]), "Odawara, Japan");
      assert(!result.linkedEntityId && !result.officialUrl && !result.tabelogUrl && !result.refUrl);
    }
    const withGuide = ctx.resolveSlotLinks({category:"sightseeing", locTo:"Asakusa", linkType:"guide", linkId:"g1"}, dayInTokyo, sampleDs, true);
    assert.strictEqual(withGuide.refUrl, sampleDs.guides[0].url);
    assert.strictEqual(withGuide.venueName, "Asakusa");

    // Tab 2 Timeline -> Day Detail -> Collapse to Edit List -> Timeline
    ctx.loadTripPreset("tohoku22", { skipUndo: true, force: true });
    ctx.setScheduleViewMode("timeline");
    assert(getEl("itineraryList").innerHTML.includes("tl-cat-bar"), "Timeline view must render proportional category bars");
    assert(getEl("itineraryList").innerHTML.includes("tl-transit-card"), "Timeline view must render inter-day transit connectors");
    ctx.openScheduleDayDetail(3);
    assert.strictEqual(ctx.state.scheduleViewMode, "day");
    assert.strictEqual(ctx.state.selectedScheduleDay, 3);
    assert(getEl("dateIndex").innerHTML.includes('data-action="open-day-detail"'), "Day Detail view must render Day-Picker strip");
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
    assert(getEl("budgetHeroDashboard").innerHTML.includes("budget-cap-track"), "Budget summary must render category proportions");
    assert(getEl("regionalBars").innerHTML.includes("budget-donut-svg"), "Budget charts must render SVG Donut");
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
};
