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

  function pickCatalogItemForDay(list, fieldName, day, usedSet) {
    if (!Array.isArray(list) || list.length === 0) return null;
    const reg = String((day && day.region) || "").toLowerCase();
    const route = String((day && day.routeJp) || "").toLowerCase();
    const hay = `${reg} ${route}`;
    const matches = list.filter(it => {
      const key = String((it && it[fieldName]) || "").toLowerCase();
      if (!key) return false;
      if (reg && (reg.includes(key) || key.includes(reg))) return true;
      const tokens = key.split(/[\s\-・,&/()（）]+/).filter(t => t.length >= 2);
      return tokens.some(t => hay.includes(t));
    });
    if (matches.length === 0) return null;
    const fresh = usedSet ? matches.find(m => !usedSet.has(String(m.id || m.name || m.place))) : null;
    const chosen = fresh || matches[0];
    if (usedSet && chosen) usedSet.add(String(chosen.id || chosen.name || chosen.place));
    return chosen;
  }

  function findHotelIdxForDay(ds, day) {
    if (!ds || !day) return -1;
    const stays = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(ds) : [];
    const dayNum = Number(day.day) || 0;
    if (dayNum > 0) {
      const byDay = stays.findIndex(h => Array.isArray(h.dayNums) && h.dayNums.includes(dayNum));
      if (byDay >= 0) return byDay;
    }
    if (!day.hotel) return -1;
    const target = String(day.hotel).toLowerCase();
    return stays.findIndex(h => {
      const hn = String((h && h.name) || "").toLowerCase();
      return hn && (hn === target || hn.includes(target) || target.includes(hn));
    });
  }

  window.buildDefaultTimeSlotsForDay = function(d, isJa, idx, totalDays, dataset, usedTracker) {
    const routeParts = String(d.routeJp || "").split(/→|↔/).map(s => s.trim()).filter(Boolean);
    const origin = routeParts[0] || (d.region || (isJa ? "出発地" : "Origin"));
    const dest = routeParts[1] || routeParts[0] || (d.region || (isJa ? "目的地" : "Destination"));
    const secondDest = routeParts[2] || dest;
    const firstLeg = (d.legs && d.legs[0]) ? d.legs[0] : (d.routeEn || d.routeJp || "");
    const hotelName = d.hotel || (isJa ? "宿泊ホテル" : "Hotel Base");
    const isDepartureDay = idx === totalDays - 1 && (Number(d.stay) === 0 || /departure|airport|帰国|出発/i.test(`${d.hotel} ${d.routeJp}`));
    const isArrivalDay = idx === 0 && /arrive|arrival|airport|到着/i.test(`${d.routeJp} ${d.routeEn}`);

    const ds = dataset && typeof dataset === "object" ? dataset : null;
    const hIdx = ds ? findHotelIdxForDay(ds, d) : -1;
    const foodItem = ds ? pickCatalogItemForDay(ds.food, "region", d, usedTracker && usedTracker.food) : null;
    const guideItem = ds ? pickCatalogItemForDay(ds.guides, "area", d, usedTracker && usedTracker.guides) : null;
    const accessItem = ds ? pickCatalogItemForDay(ds.access, "area", d, usedTracker && usedTracker.access) : null;

    const stayMeta = hIdx >= 0 ? { placeName: hotelName, linkType: "hotel", linkId: String(hIdx), refUrl: d.hotelUrl || "" } : { placeName: hotelName };
    const foodMeta = foodItem ? {
      placeName: foodItem.place || "",
      linkType: "food",
      linkId: String(foodItem.id || ""),
      tabelogUrl: typeof window.resolveTabelogUrlForItem === "function" ? window.resolveTabelogUrlForItem(foodItem, isJa) : (foodItem.tabelogUrl || "")
    } : {};
    const guideLoc = guideItem ? (guideItem.location || guideItem.loc || secondDest) : secondDest;
    const guideMeta = guideItem ? {
      placeName: guideLoc,
      linkType: "guide",
      linkId: String(guideItem.id || ""),
      refUrl: guideItem.url || ""
    } : { placeName: secondDest };
    const travelMeta = accessItem ? {
      placeName: dest,
      linkType: "access",
      linkId: String(accessItem.id || ""),
      refUrl: accessItem.url || ""
    } : { placeName: dest, linkType: "rail" };

    if (isDepartureDay) {
      return isJa ? [
        Object.assign({ id: `slot_${d.day}_1`, timeFrom: "09:00", timeTo: "10:30", locFrom: origin, locTo: origin, category: "stay", desc: "ホテルチェックアウト・荷物整理" }, stayMeta),
        Object.assign({ id: `slot_${d.day}_2`, timeFrom: "10:30", timeTo: "13:00", locFrom: origin, locTo: dest, category: "shopping", desc: "最後のお土産ショッピング・ランチ", linkType: "shopping" }),
        Object.assign({ id: `slot_${d.day}_3`, timeFrom: "13:30", timeTo: "15:30", locFrom: origin, locTo: secondDest, category: "travel", desc: `空港アクセス移動：${firstLeg}` }, travelMeta)
      ] : [
        Object.assign({ id: `slot_${d.day}_1`, timeFrom: "09:00", timeTo: "10:30", locFrom: origin, locTo: origin, category: "stay", desc: "Hotel check-out & pack souvenirs" }, stayMeta),
        Object.assign({ id: `slot_${d.day}_2`, timeFrom: "10:30", timeTo: "13:00", locFrom: origin, locTo: dest, category: "shopping", desc: "Last-minute souvenir shopping & farewell lunch", linkType: "shopping" }),
        Object.assign({ id: `slot_${d.day}_3`, timeFrom: "13:30", timeTo: "15:30", locFrom: origin, locTo: secondDest, category: "travel", desc: `Airport transfer & departure: ${firstLeg}` }, travelMeta)
      ];
    }

    if (isArrivalDay) {
      const mealDescJa = foodItem ? `${foodItem.dish}（${foodItem.place}）で初日ディナー` : `${d.region || secondDest}周辺散策＆初日ディナー`;
      const mealDescEn = foodItem ? `Welcome dinner: ${foodItem.dish} at ${foodItem.place}` : `Evening neighborhood stroll & welcome dinner in ${d.region || secondDest}`;
      return isJa ? [
        Object.assign({ id: `slot_${d.day}_1`, timeFrom: "10:00", timeTo: "12:30", locFrom: origin, locTo: dest, category: "travel", desc: `到着・空港アクセス：${firstLeg}` }, travelMeta),
        Object.assign({ id: `slot_${d.day}_2`, timeFrom: "14:00", timeTo: "15:30", locFrom: dest, locTo: hotelName, category: "stay", desc: `「${hotelName}」チェックイン・パス/IC準備` }, stayMeta),
        Object.assign({ id: `slot_${d.day}_3`, timeFrom: "17:30", timeTo: "19:30", locFrom: hotelName, locTo: foodItem ? foodItem.place : secondDest, category: "meal", desc: mealDescJa }, foodMeta)
      ] : [
        Object.assign({ id: `slot_${d.day}_1`, timeFrom: "10:00", timeTo: "12:30", locFrom: origin, locTo: dest, category: "travel", desc: `Arrival & airport transit: ${firstLeg}` }, travelMeta),
        Object.assign({ id: `slot_${d.day}_2`, timeFrom: "14:00", timeTo: "15:30", locFrom: dest, locTo: hotelName, category: "stay", desc: `Check in at ${hotelName} & pick up IC card / passes` }, stayMeta),
        Object.assign({ id: `slot_${d.day}_3`, timeFrom: "17:30", timeTo: "19:30", locFrom: hotelName, locTo: foodItem ? foodItem.place : secondDest, category: "meal", desc: mealDescEn }, foodMeta)
      ];
    }

    const sightDescJa = guideItem ? `${guideLoc} 観光・散策` : `${secondDest}エリアの主要スポット観光・散策`;
    const sightDescEn = guideItem ? `Explore ${guideLoc}` : `Explore ${secondDest} highlights & scenic sights`;
    const lunchDescJa = foodItem ? `${foodItem.dish}（${foodItem.place}）ランチ` : `${d.region || dest}のご当地グルメランチ・休憩`;
    const lunchDescEn = foodItem ? `${foodItem.dish} at ${foodItem.place}` : `Local specialty lunch & café break in ${d.region || dest}`;

    return isJa ? [
      Object.assign({ id: `slot_${d.day}_1`, timeFrom: "08:30", timeTo: "10:30", locFrom: origin, locTo: dest, category: "travel", desc: `移動：${firstLeg}` }, travelMeta),
      Object.assign({ id: `slot_${d.day}_2`, timeFrom: "10:45", timeTo: "12:30", locFrom: dest, locTo: guideLoc, category: "sightseeing", desc: sightDescJa }, guideMeta),
      Object.assign({ id: `slot_${d.day}_3`, timeFrom: "12:30", timeTo: "14:00", locFrom: secondDest, locTo: foodItem ? foodItem.place : secondDest, category: "meal", desc: lunchDescJa }, foodMeta),
      Object.assign({ id: `slot_${d.day}_4`, timeFrom: "15:00", timeTo: "17:30", locFrom: secondDest, locTo: hotelName, category: "stay", desc: `お土産散策＆「${hotelName}」へ帰着・休憩` }, stayMeta)
    ] : [
      Object.assign({ id: `slot_${d.day}_1`, timeFrom: "08:30", timeTo: "10:30", locFrom: origin, locTo: dest, category: "travel", desc: `Transit: ${firstLeg}` }, travelMeta),
      Object.assign({ id: `slot_${d.day}_2`, timeFrom: "10:45", timeTo: "12:30", locFrom: dest, locTo: guideLoc, category: "sightseeing", desc: sightDescEn }, guideMeta),
      Object.assign({ id: `slot_${d.day}_3`, timeFrom: "12:30", timeTo: "14:00", locFrom: secondDest, locTo: foodItem ? foodItem.place : secondDest, category: "meal", desc: lunchDescEn }, foodMeta),
      Object.assign({ id: `slot_${d.day}_4`, timeFrom: "15:00", timeTo: "17:30", locFrom: secondDest, locTo: hotelName, category: "stay", desc: `Afternoon shopping & return to ${hotelName}` }, stayMeta)
    ];
  };

  const _hydratedDatasetSig = typeof WeakMap === "function" ? new WeakMap() : null;

  function computeHydrationSig(dataset) {
    const days = dataset.days || [];
    let s = String(days.length);
    for (let i = 0; i < days.length; i++) {
      const d = days[i];
      if (!d || !Array.isArray(d.timeSlots)) return "";
      s += `|${d.timeSlots.length}`;
    }
    return s;
  }

  window.hydrateDatasetSlotLinks = function(dataset, isJa) {
    if (!dataset || !Array.isArray(dataset.days)) return;
    const fastSig = computeHydrationSig(dataset);
    if (fastSig && _hydratedDatasetSig && _hydratedDatasetSig.get(dataset) === fastSig) {
      return;
    }
    const days = dataset.days;
    const derivedHotels = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(dataset) : [];
    const usedTracker = { food: new Set(), guides: new Set(), access: new Set() };
    days.forEach((d, idx) => {
      if (!Array.isArray(d.timeSlots)) {
        d.timeSlots = window.buildDefaultTimeSlotsForDay(d, isJa, idx, days.length, dataset, usedTracker);
        // Resolve generated slots in this pass so a reload cannot change the saved snapshot.
      }
      if (d.timeSlots.length === 0 || typeof window.resolveSlotLinks !== "function") return;
      d.timeSlots.forEach(s => {
        if (!s || typeof s !== "object") return;
        const alreadyLinked = !!(s.linkType && s.placeName && (s.linkType === "rail" || s.linkType === "shopping" || (s.linkId != null && s.linkId !== "")));
        if (alreadyLinked) return;
        const resolved = window.resolveSlotLinks(s, d, dataset, !isJa, derivedHotels);
        if (!s.linkType && resolved.linkedEntityType) s.linkType = resolved.linkedEntityType;
        if ((s.linkId == null || s.linkId === "") && resolved.linkedEntityId !== "") s.linkId = resolved.linkedEntityId;
        if (!s.placeName && resolved.venueName) s.placeName = resolved.venueName;
      });
    });
    if (_hydratedDatasetSig) {
      const postSig = computeHydrationSig(dataset);
      if (postSig) _hydratedDatasetSig.set(dataset, postSig);
    }
  };

  const preparedPairs = new WeakMap();
  window.ensureAllDaysHaveTimeSlots = function() {
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = { 1: true };
    if (state.dataEn && state.dataJa && preparedPairs.get(state.dataEn) !== state.dataJa) {
      window.reconcileTripDays(state.dataEn, state.dataJa);
      preparedPairs.set(state.dataEn, state.dataJa);
    }
    if (state.dataEn) window.hydrateDatasetSlotLinks(state.dataEn, false);
    if (state.dataJa) window.hydrateDatasetSlotLinks(state.dataJa, true);
  };

  window.updateDayTimeSlotField = function(dayIdx, slotId, field, val) {
    window.ensureAllDaysHaveTimeSlots();
    const activeDays = window.curData().days;
    const otherDays = window.isEn() ? state.dataJa.days : state.dataEn.days;
    let previous;
    const update = slot => {
      if (field === "category" && slot.category !== val) {
        for (const k of ["linkType", "linkId", "manualHotel", "tabelogUrl"]) delete slot[k];
      }
      slot[field] = val;
    };
    if (activeDays[dayIdx] && Array.isArray(activeDays[dayIdx].timeSlots)) {
      const slotsArr = activeDays[dayIdx].timeSlots;
      const sIdx = slotsArr.findIndex(x => x.id === slotId);
      const s = sIdx >= 0 ? slotsArr[sIdx] : null;
      if (s) {
        const prevTimeFrom = s.timeFrom;
        previous = s[field];
        if (val === previous) return;
        window.pushUndoSnapshot("Edit hourly plan");
        update(s);
        if (field === "timeFrom" && val !== prevTimeFrom && typeof window.insertTimeSlotByStartTime === "function") {
          slotsArr.splice(sIdx, 1);
          window.insertTimeSlotByStartTime(slotsArr, s);
        }
        if ((field === "timeFrom" || field === "timeTo") && s.timeFrom && s.timeTo && s.timeTo < s.timeFrom) {
          window.showToast(window.isEn()
            ? `⚠️ End time (${s.timeTo}) is earlier than start time (${s.timeFrom})`
            : `⚠️ 終了時刻 (${s.timeTo}) が開始時刻 (${s.timeFrom}) より前になっています`);
        }
      }
    }
    if (otherDays[dayIdx] && Array.isArray(otherDays[dayIdx].timeSlots)) {
      const otherSlots = otherDays[dayIdx].timeSlots;
      const oIdx = otherSlots.findIndex(x => x.id === slotId);
      const sOther = oIdx >= 0 ? otherSlots[oIdx] : null;
      if (sOther && (field === "timeFrom" || field === "timeTo" || field === "category" || sOther[field] === previous || !sOther[field])) {
        const prevOtherFrom = sOther.timeFrom;
        update(sOther);
        if (field === "timeFrom" && val !== prevOtherFrom && typeof window.insertTimeSlotByStartTime === "function") {
          otherSlots.splice(oIdx, 1);
          window.insertTimeSlotByStartTime(otherSlots, sOther);
        }
      }
    }
    window.saveState({ debounce: true });
    window.refreshAfterEdit("slots", !["category", "timeFrom", "timeTo"].includes(field));
  };

  window.fillStarterTimeSlots = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const enDays = state.dataEn.days || [];
    const jaDays = state.dataJa.days || [];
    if (!enDays[dayIdx]) return;
    window.pushUndoSnapshot("Fill starter time slots");
    enDays[dayIdx].timeSlots = window.buildDefaultTimeSlotsForDay(enDays[dayIdx], false, dayIdx, enDays.length, state.dataEn);
    if (jaDays[dayIdx]) {
      jaDays[dayIdx].timeSlots = window.buildDefaultTimeSlotsForDay(jaDays[dayIdx], true, dayIdx, jaDays.length, state.dataJa);
    }
    state.expandedDays[enDays[dayIdx].day] = true;
    window.saveState();
    window.refreshAfterEdit("slots");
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
      const copy = Object.assign({}, newSlot);
      if (typeof window.insertTimeSlotByStartTime === "function") {
        window.insertTimeSlotByStartTime(target.timeSlots, copy);
      } else {
        target.timeSlots.push(copy);
      }
    });
    state.expandedDays[dayNum] = true;
    window.saveState();
    window.refreshAfterEdit("slots");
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
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? "🗑️ Removed time slot" : "🗑️ 時間枠を削除しました");
  };

  window.reorderDayTimeSlot = function(dayIdx, fromSlotIdx, toSlotIdx) {
    window.ensureAllDaysHaveTimeSlots();
    const enDay = state.dataEn && state.dataEn.days && state.dataEn.days[dayIdx];
    const jaDay = state.dataJa && state.dataJa.days && state.dataJa.days[dayIdx];
    const enSlots = enDay && Array.isArray(enDay.timeSlots) ? enDay.timeSlots : [];
    const n = enSlots.length;
    if (fromSlotIdx < 0 || fromSlotIdx >= n || toSlotIdx < 0 || toSlotIdx >= n || fromSlotIdx === toSlotIdx) {
      return false;
    }
    window.pushUndoSnapshot(`Reorder slot on Day ${dayIdx + 1}`);
    [enDay, jaDay].forEach(target => {
      if (!target || !Array.isArray(target.timeSlots) || target.timeSlots.length <= Math.max(fromSlotIdx, toSlotIdx)) return;
      const [moved] = target.timeSlots.splice(fromSlotIdx, 1);
      target.timeSlots.splice(toSlotIdx, 0, moved);
    });
    window.saveState();
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? "↕ Reordered plan (timings preserved)" : "↕ 予定の順序を変更しました（時刻は保持）");
    return true;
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
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? "⇅ Sorted time slots chronologically" : "⇅ 時間順に整列しました");
  };
})();
