// Tab 2 Schedule Hourly Time-Slot Categories, Starter Templates & CRUD

(function() {
  window.SLOT_CATEGORIES = [
    { key: "travel", icon: "🚆", labelEn: "Travel", labelJa: "移動・交通" },
    { key: "sightseeing", icon: "⛩️", labelEn: "Sightseeing", labelJa: "観光・体験" },
    { key: "meal", icon: "🍜", labelEn: "Meal", labelJa: "食事・グルメ" },
    { key: "shopping", icon: "🛍️", labelEn: "Shopping", labelJa: "買い物" },
    { key: "stay", icon: "🏨", labelEn: "Stay / Hotel", labelJa: "宿泊・ホテル" },
    { key: "other", icon: "📌", labelEn: "Other", labelJa: "その他" }
  ];

  window.buildDefaultTimeSlotsForDay = function(d, isJa, idx, totalDays) {
    const routeParts = String(d.routeJp || "").split(/→|↔/).map(s => s.trim()).filter(Boolean);
    const origin = routeParts[0] || (d.region || (isJa ? "出発地" : "Origin"));
    const dest = routeParts[1] || routeParts[0] || (d.region || (isJa ? "目的地" : "Destination"));
    const secondDest = routeParts[2] || dest;
    const firstLeg = (d.legs && d.legs[0]) ? d.legs[0] : (d.routeEn || d.routeJp || "");
    const hotelName = d.hotel || (isJa ? "宿泊ホテル" : "Hotel Base");
    const isDepartureDay = idx === totalDays - 1 && (Number(d.stay) === 0 || /departure|airport|帰国|出発/i.test(`${d.hotel} ${d.routeJp}`));
    const isArrivalDay = idx === 0 && /arrive|arrival|airport|到着/i.test(`${d.routeJp} ${d.routeEn}`);

    if (isDepartureDay) {
      return isJa ? [
        { id: `slot_${d.day}_1`, timeFrom: "09:00", timeTo: "10:30", locFrom: origin, locTo: origin, category: "stay", desc: "ホテルチェックアウト・荷物整理" },
        { id: `slot_${d.day}_2`, timeFrom: "10:30", timeTo: "13:00", locFrom: origin, locTo: dest, category: "shopping", desc: "最後のお土産ショッピング・ランチ" },
        { id: `slot_${d.day}_3`, timeFrom: "13:30", timeTo: "15:30", locFrom: origin, locTo: secondDest, category: "travel", desc: `空港アクセス移動：${firstLeg}` }
      ] : [
        { id: `slot_${d.day}_1`, timeFrom: "09:00", timeTo: "10:30", locFrom: origin, locTo: origin, category: "stay", desc: "Hotel check-out & pack souvenirs" },
        { id: `slot_${d.day}_2`, timeFrom: "10:30", timeTo: "13:00", locFrom: origin, locTo: dest, category: "shopping", desc: "Last-minute souvenir shopping & farewell lunch" },
        { id: `slot_${d.day}_3`, timeFrom: "13:30", timeTo: "15:30", locFrom: origin, locTo: secondDest, category: "travel", desc: `Airport transfer & departure: ${firstLeg}` }
      ];
    }

    if (isArrivalDay) {
      return isJa ? [
        { id: `slot_${d.day}_1`, timeFrom: "10:00", timeTo: "12:30", locFrom: origin, locTo: dest, category: "travel", desc: `到着・空港アクセス：${firstLeg}` },
        { id: `slot_${d.day}_2`, timeFrom: "14:00", timeTo: "15:30", locFrom: dest, locTo: hotelName, category: "stay", desc: `「${hotelName}」チェックイン・パス/IC準備` },
        { id: `slot_${d.day}_3`, timeFrom: "16:00", timeTo: "19:30", locFrom: hotelName, locTo: secondDest, category: "meal", desc: `${d.region || secondDest}周辺散策＆初日ディナー` }
      ] : [
        { id: `slot_${d.day}_1`, timeFrom: "10:00", timeTo: "12:30", locFrom: origin, locTo: dest, category: "travel", desc: `Arrival & airport transit: ${firstLeg}` },
        { id: `slot_${d.day}_2`, timeFrom: "14:00", timeTo: "15:30", locFrom: dest, locTo: hotelName, category: "stay", desc: `Check in at ${hotelName} & pick up IC card / passes` },
        { id: `slot_${d.day}_3`, timeFrom: "16:00", timeTo: "19:30", locFrom: hotelName, locTo: secondDest, category: "meal", desc: `Evening neighborhood stroll & welcome dinner in ${d.region || secondDest}` }
      ];
    }

    return isJa ? [
      { id: `slot_${d.day}_1`, timeFrom: "08:30", timeTo: "10:30", locFrom: origin, locTo: dest, category: "travel", desc: `移動：${firstLeg}` },
      { id: `slot_${d.day}_2`, timeFrom: "10:45", timeTo: "12:30", locFrom: dest, locTo: secondDest, category: "sightseeing", desc: `${secondDest}エリアの主要スポット観光・散策` },
      { id: `slot_${d.day}_3`, timeFrom: "12:30", timeTo: "14:00", locFrom: secondDest, locTo: secondDest, category: "meal", desc: `${d.region || dest}のご当地グルメランチ・休憩` },
      { id: `slot_${d.day}_4`, timeFrom: "14:15", timeTo: "17:30", locFrom: secondDest, locTo: hotelName, category: "stay", desc: `お土産散策＆「${hotelName}」へ帰着・休憩` }
    ] : [
      { id: `slot_${d.day}_1`, timeFrom: "08:30", timeTo: "10:30", locFrom: origin, locTo: dest, category: "travel", desc: `Transit: ${firstLeg}` },
      { id: `slot_${d.day}_2`, timeFrom: "10:45", timeTo: "12:30", locFrom: dest, locTo: secondDest, category: "sightseeing", desc: `Explore ${secondDest} highlights & scenic sights` },
      { id: `slot_${d.day}_3`, timeFrom: "12:30", timeTo: "14:00", locFrom: secondDest, locTo: secondDest, category: "meal", desc: `Local specialty lunch & café break in ${d.region || dest}` },
      { id: `slot_${d.day}_4`, timeFrom: "14:15", timeTo: "17:30", locFrom: secondDest, locTo: hotelName, category: "stay", desc: `Afternoon shopping & return to ${hotelName}` }
    ];
  };

  window.ensureAllDaysHaveTimeSlots = function() {
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = { 1: true };
    const enDays = (state.dataEn && state.dataEn.days) || [];
    const jaDays = (state.dataJa && state.dataJa.days) || [];
    enDays.forEach((d, idx) => {
      if (!Array.isArray(d.timeSlots)) d.timeSlots = window.buildDefaultTimeSlotsForDay(d, false, idx, enDays.length);
      if (jaDays[idx] && !Array.isArray(jaDays[idx].timeSlots)) jaDays[idx].timeSlots = window.buildDefaultTimeSlotsForDay(jaDays[idx], true, idx, jaDays.length);
    });
  };

  window.updateDayTimeSlotField = function(dayIdx, slotId, field, val) {
    window.ensureAllDaysHaveTimeSlots();
    const activeDays = window.curData().days;
    const otherDays = window.isEn() ? state.dataJa.days : state.dataEn.days;
    const mirrorText = typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText();
    if (activeDays[dayIdx] && Array.isArray(activeDays[dayIdx].timeSlots)) {
      const s = activeDays[dayIdx].timeSlots.find(x => x.id === slotId);
      if (s) {
        s[field] = val;
        if ((field === "timeFrom" || field === "timeTo") && s.timeFrom && s.timeTo && s.timeTo < s.timeFrom) {
          window.showToast(window.isEn()
            ? `⚠️ End time (${s.timeTo}) is earlier than start time (${s.timeFrom})`
            : `⚠️ 終了時刻 (${s.timeTo}) が開始時刻 (${s.timeFrom}) より前になっています`);
        }
      }
    }
    if (otherDays[dayIdx] && Array.isArray(otherDays[dayIdx].timeSlots)) {
      const sOther = otherDays[dayIdx].timeSlots.find(x => x.id === slotId);
      if (sOther && (mirrorText || field === "timeFrom" || field === "timeTo" || field === "category")) {
        sOther[field] = val;
      }
    }
    window.saveState();
    if (field === "category" || field === "timeFrom" || field === "timeTo") window.renderItineraryCards();
  };

  window.fillStarterTimeSlots = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const enDays = state.dataEn.days || [];
    const jaDays = state.dataJa.days || [];
    if (!enDays[dayIdx]) return;
    window.pushUndoSnapshot("Fill starter time slots");
    enDays[dayIdx].timeSlots = window.buildDefaultTimeSlotsForDay(enDays[dayIdx], false, dayIdx, enDays.length);
    if (jaDays[dayIdx]) {
      jaDays[dayIdx].timeSlots = window.buildDefaultTimeSlotsForDay(jaDays[dayIdx], true, dayIdx, jaDays.length);
    }
    state.expandedDays[enDays[dayIdx].day] = true;
    window.saveState();
    window.renderItineraryCards();
    window.showToast(window.isEn() ? `✨ Generated starter hourly slots for Day ${dayIdx + 1}` : `✨ Day ${dayIdx + 1} の基本時間帯プランを生成しました`);
  };

  window.addDayTimeSlot = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    window.ensureAllDaysHaveTimeSlots();
    const en = window.isEn();
    const d = window.curData().days[dayIdx];
    if (!d) return;
    const dayNum = d.day;

    const timeFrom = (document.getElementById(`newSlotTimeFrom_${dayNum}`)?.value || "09:00").trim() || "09:00";
    const timeTo = (document.getElementById(`newSlotTimeTo_${dayNum}`)?.value || "10:30").trim() || "10:30";
    const category = (document.getElementById(`newSlotCat_${dayNum}`)?.value || "sightseeing") || "sightseeing";
    const locFrom = (document.getElementById(`newSlotLocFrom_${dayNum}`)?.value || "").trim();
    const locTo = (document.getElementById(`newSlotLocTo_${dayNum}`)?.value || "").trim();
    const desc = (document.getElementById(`newSlotDesc_${dayNum}`)?.value || "").trim();

    if (!desc && !locFrom && !locTo) {
      window.showToast(en ? "⚠️ Enter an activity description or From/To details." : "⚠️ 予定内容（または出発地・目的地）を入力してください。");
      return;
    }
    const isReversedTime = !!(timeFrom && timeTo && timeTo < timeFrom);

    window.pushUndoSnapshot(`Add slot to Day ${dayNum}`);
    const newSlot = {
      id: typeof window.makeUid === "function" ? window.makeUid(`slot_${dayNum}`) : `slot_${dayNum}_${Date.now()}`,
      timeFrom, timeTo,
      locFrom: locFrom || (d.region || ""),
      locTo: locTo || (d.region || ""),
      category,
      desc: desc || `${locFrom || "Start"} → ${locTo || "Destination"}`
    };

    [state.dataEn.days[dayIdx], state.dataJa.days[dayIdx]].forEach(target => {
      if (!target) return;
      if (!Array.isArray(target.timeSlots)) target.timeSlots = [];
      target.timeSlots.push(Object.assign({}, newSlot));
    });
    state.expandedDays[dayNum] = true;
    window.saveState();
    window.renderItineraryCards();
    const catMeta = window.SLOT_CATEGORIES.find(c => c.key === category) || window.SLOT_CATEGORIES[1];
    if (isReversedTime) {
      window.showToast(en
        ? `⚠️ Added slot, but end time (${timeTo}) is earlier than start time (${timeFrom})`
        : `⚠️ 追加しましたが、終了時刻 (${timeTo}) が開始時刻 (${timeFrom}) より前になっています`);
    } else {
      window.showToast(en
        ? `${catMeta.icon} Added ${catMeta.labelEn} (${timeFrom}–${timeTo}) to Day ${dayNum}`
        : `${catMeta.icon} Day ${dayNum}に「${catMeta.labelJa}」を追加しました`);
    }
  };

  window.deleteDayTimeSlot = function(dayIdx, slotId, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    window.ensureAllDaysHaveTimeSlots();
    window.pushUndoSnapshot(`Delete slot on Day ${dayIdx + 1}`);
    [state.dataEn.days[dayIdx], state.dataJa.days[dayIdx]].forEach(target => {
      if (target && Array.isArray(target.timeSlots)) {
        target.timeSlots = target.timeSlots.filter(s => s.id !== slotId);
      }
    });
    window.saveState();
    window.renderItineraryCards();
    window.showToast(window.isEn() ? "🗑️ Removed time slot" : "🗑️ 時間枠を削除しました");
  };

  window.sortDayTimeSlots = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    window.ensureAllDaysHaveTimeSlots();
    [state.dataEn.days[dayIdx], state.dataJa.days[dayIdx]].forEach(target => {
      if (target && Array.isArray(target.timeSlots)) {
        target.timeSlots.sort((a, b) => String(a.timeFrom || "").localeCompare(String(b.timeFrom || "")));
      }
    });
    window.saveState();
    window.renderItineraryCards();
    window.showToast(window.isEn() ? "⇅ Sorted time slots chronologically" : "⇅ 時間順に整列しました");
  };
})();
