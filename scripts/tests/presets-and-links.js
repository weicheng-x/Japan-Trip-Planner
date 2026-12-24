const assert = require("node:assert/strict");
const path = require("node:path");

module.exports = function({ ctx, getEl, rootDir }) {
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
    assert.strictEqual(ctx.state.fxRate, 124.64);
    assert.strictEqual(ctx.state.selectedPassId, "none");

    const derivedKyushuStays = ctx.getDerivedHotelStays(ctx.state.dataEn);
    assert.strictEqual(derivedKyushuStays.length, 9, "Kyushu must derive 9 chronological stays");
    const totalHotelNights = derivedKyushuStays.reduce((s, h) => s + h.nights, 0);
    const totalHotelJpy = derivedKyushuStays.reduce((s, h) => s + h.totalJpy, 0);
    const totalDayStay = ctx.state.dataEn.days.reduce((s, d) => s + d.stay, 0);
    assert.strictEqual(totalHotelNights, 15, "Kyushu preset must cover 15 hotel nights");
    assert.strictEqual(totalHotelJpy, 189250);
    assert.strictEqual(totalDayStay, totalHotelJpy, "Daily stay sum must match derived hotel totalJpy");

    // Verify exact non-overlapping day references for APA Kumamoto #1 (D9), Yamamizuki (D10), APA Kumamoto #2 (D11), and Tokyo stays (D12-13, D14-15)
    assert.deepStrictEqual(Array.from(derivedKyushuStays[4].dayNums), [9], "APA Kumamoto #1 must reference only D9");
    assert.deepStrictEqual(Array.from(derivedKyushuStays[5].dayNums), [10], "Yamamizuki must reference only D10");
    assert.deepStrictEqual(Array.from(derivedKyushuStays[6].dayNums), [11], "APA Kumamoto #2 must reference only D11");
    assert.strictEqual(derivedKyushuStays[6].occurrenceNum, 2, "APA Kumamoto #2 must be marked as Return Stay (2/2)");
    assert.strictEqual(derivedKyushuStays[7].name, "APA Hotel Komagome");
    assert.strictEqual(derivedKyushuStays[8].name, "Ritz Carlton Omiya");
    assert.strictEqual(derivedKyushuStays[8].occurrenceNum, 2, "Ritz Carlton Omiya #2 must be marked as Return Stay (2/2)");

    // Verify Tabs 6, 7, 8 canonical fields on Kyushu (fixing blank Tabs 7 & 8)
    assert.strictEqual(ctx.state.dataEn.access.length, 60);
    assert.strictEqual(ctx.state.dataEn.guides.length, 36);
    assert.strictEqual(ctx.state.dataEn.food.length, 9);
    ctx.state.dataEn.access.forEach(a => assert(a.area && a.place && a.url, "Kyushu access item must have area, place, url"));
    ctx.state.dataEn.guides.forEach(g => assert(g.area && g.location && g.url, "Kyushu guide item must have area, location, url"));
    ctx.state.dataEn.food.forEach(f => assert(f.region && f.dish && f.place && f.transitText, "Kyushu food item must have region, dish, place, transitText"));
    assert.strictEqual(ctx.state.dataEn.access.find(a => a.id === "acc_kr_train").url, "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2900702/");
    assert.strictEqual(ctx.state.dataEn.access.find(a => a.id === "acc_kokubu").url, "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2895901/");
    assert.strictEqual(ctx.state.dataEn.access.find(a => a.id === "acc_fukuma_return").url, "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2830501/");
    assert.strictEqual(ctx.state.dataEn.access.find(a => a.id === "acc_kagoshima_to_sengan").url, "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2893301/");
    assert.ok(ctx.state.dataEn.access.find(a => a.id === "acc_aso_direct_pdf").url.endsWith("tt-asosanjo-fromaso-20230401.pdf"));

    const bSum = ctx.computeBudgetSummary();
    assert.strictEqual(bSum.shoppingGross, 12400, "Approved 7-item shoppingList must total ¥12,400");
    assert.strictEqual(bSum.finalGrandTotalGroup, 378580, "Kyushu grand total must equal ¥378,580");
    const seed = ctx.buildUserKyushuFeb2027Preset();
    assert.deepStrictEqual(JSON.parse(JSON.stringify(seed)), JSON.parse(rawText).preset, "Kyushu seed and portable itinerary must match");
    const confirmed = ["prep_hakata","prep_hotel_kuma2","prep_hotel_tokyo","prep_hotels","prep_kagoshima","prep_miyajidake","prep_miyazaki","prep_nh273","prep_sq12","prep_yamamizuki"];
    assert.deepStrictEqual(Object.keys(ctx.state.prepDone).filter(id => ctx.state.prepDone[id]).sort(), confirmed);
    for (const lang of ["dataEn", "dataJa"]) {
      const data = ctx.state[lang];
      const slots = n => data.days[n - 1].timeSlots;
      const times = (n, id) => Array.from(slots(n).filter(s => s.linkId === id), s => s.timeFrom + "-" + s.timeTo);
      assert.deepStrictEqual(times(2, "acc_ana_fuk"), ["16:45-19:35", "19:35-21:40"]);
      assert.deepStrictEqual(times(4, "acc_sakura"), ["15:01-16:34"]);
      assert.deepStrictEqual(times(6, "acc_kirishima"), ["09:51-10:04", "13:09-13:24", "14:08-15:02"]);
      assert.deepStrictEqual(times(6, "acc_kirishima_loop"), []);
      assert.deepStrictEqual(times(7, "acc_jr36p3"), ["11:22-15:40"]);
      assert.match(data.prep.find(t => t.id === "prep_36p3_seat").title, /Car 5 only|5号車限定/);
      assert.deepStrictEqual(Array.from(data.prep.filter(t => ctx.state.prepDone[t.id]), t => t.id).sort(), confirmed);
      assert.deepStrictEqual(times(8, "acc_nichinan"), ["07:40-08:28", "12:03-12:37", "15:27-16:01", "17:06-18:00"]);
      assert.deepStrictEqual(times(9, "acc_iwato"), ["13:54-14:09", "16:10-16:25"]);
      assert.deepStrictEqual(times(9, "acc_takachiho_bus"), ["16:57-19:50"]);
      assert.ok(times(9, "guide_takachiho").includes("12:00-12:30"));
      assert.ok(times(11, "acc_aso_direct").includes("16:07-17:47"));
      assert.deepStrictEqual(times(12, "acc_town"), ["10:30-10:46", "13:56-14:24"]);
      assert.deepStrictEqual(times(12, "acc_takamori_bus"), ["15:00-16:03"]);
      assert.ok(times(12, "acc_ana_kmj").includes("19:00-20:35"));
      assert.deepStrictEqual(times(16, "acc_nex"), ["09:05-10:28"]);
      assert.ok(data.guides.find(g => g.id === "guide_kamishikimi").url.endsWith("/1951.html"));
      assert.ok(data.food.find(f => f.id === "food_aso_akaushi").url.includes("newkusasenri.com"));
      for (const day of data.days) {
        let lastEnd = "00:00";
        for (const slot of day.timeSlots) {
          assert.ok(lastEnd <= slot.timeFrom && slot.timeFrom < slot.timeTo, "Invalid Kyushu timing " + slot.id);
          lastEnd = slot.timeTo;
          const list = { guide: data.guides, food: data.food, access: data.access, shopping: seed.shoppingList }[slot.linkType];
          if (list && slot.linkId) assert.ok(list.some(item => item.id === slot.linkId), "Missing Kyushu link " + slot.linkId);
        }
      }
      for (const { days } of [seed[lang], ctx.state[lang]]) {
        assert.strictEqual(days[6].jrOnly, 7960, "36+3 fare must also count as rail travel");
        for (const [day, ground, flight] of [[2, 1730, 12500], [4, 13530, 0], [6, 4480, 0], [7, 11590, 0], [8, 2000, 0], [9, 11100, 0], [10, 3400, 0], [11, 4600, 0], [12, 4280, 15000], [14, 1960, 0], [16, 3510, 0]]) {
          assert.strictEqual(days[day - 1].totalAllLegs, ground, `Kyushu D${day} ground travel`);
          assert.strictEqual(days[day - 1].travelBase, ground + flight, `Kyushu D${day} travel including flights`);
        }
      }
    }

    const railM = ctx.computeRailPassMetrics();
    assert.strictEqual(railM.passObj.id, "none", "Point-to-point beats JR Kyushu passes on Option 2 Improved");
    assert.ok(!railM.bestAlt || railM.bestAlt.eval.netSavings <= 0, "Do not advertise savings on the Car 5 supplement");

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
    ctx.toggleNavMoreMenu();
    assert(getEl("navMoreMenu").classList.contains("open"), "Clicking ⋯ must open navMoreMenu");
    assert(!getEl("navMoreTabsSection").innerHTML.includes("1. Overview"),"A fully visible tab must not be duplicated");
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
};
