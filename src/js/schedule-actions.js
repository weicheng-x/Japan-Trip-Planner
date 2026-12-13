// Tab 2 Schedule Domain Actions: Day Add/Map-Sync, 3-4 Star Hotel Auto-Default, Drag-and-Drop Reorder & Time Slots

(function() {
  function shiftExpandedDaysOnInsert(insertDay1Based) {
    const next = {};
    Object.keys(state.expandedDays || {}).forEach(k => {
      if (!state.expandedDays[k]) return;
      const num = parseInt(k, 10);
      if (isNaN(num)) return;
      next[num >= insertDay1Based ? num + 1 : num] = true;
    });
    state.expandedDays = next;
  }

  function remapExpandedDaysOnDelete(delDay1Based) {
    const next = {};
    Object.keys(state.expandedDays || {}).forEach(k => {
      if (!state.expandedDays[k]) return;
      const num = parseInt(k, 10);
      if (isNaN(num) || num === delDay1Based) return;
      next[num > delDay1Based ? num - 1 : num] = true;
    });
    state.expandedDays = next;
  }

  function isCleanBlankTrip(enDays) {
    return state.activePreset === "__draft__" &&
      (enDays || []).length > 0 &&
      enDays.every(d => (Number(d.stay) || 0) === 0 && (Number(d.fun) || 0) === 0);
  }

  window.reindexDatesKeepingStart = function() {
    const range = window.reindexDayDates(state.dataEn.days || [], state.dataJa.days || [], state.startDate || "2026-10-21");
    state.startDate = range.startDate;
    state.endDate = range.endDate;
  };

  window.addItineraryDay = function() {
    const curLen = (state.dataEn.days || []).length;
    const startDt = window.parseDateLocal(state.startDate || "2026-10-21") || new Date(2026, 9, 21);
    const newEnd = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate() + curLen);
    window.updateTripDates(state.startDate, window.formatDateYMD(newEnd));
    window.showToast(window.isEn() ? `➕ Added Day ${curLen + 1} to schedule!` : `➕ Day ${curLen + 1} を追加しました！`);
  };

  window.appendDayFromMapStop = function(rawInput) {
    const label = String(rawInput || "").trim();
    if (!label) return null;
    window.pushUndoSnapshot(`Add map stop ${label}`);
    if (!state.dataEn || !Array.isArray(state.dataEn.days)) state.dataEn.days = [];
    if (!state.dataJa || !Array.isArray(state.dataJa.days)) state.dataJa.days = [];

    const enDays = state.dataEn.days;
    const jaDays = state.dataJa.days;
    const cleanBlank = isCleanBlankTrip(enDays);
    const newNum = enDays.length + 1;

    const disEn = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(label, false) : null;
    const disJa = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(label, true) : null;
    const resolved = (disEn && disEn.stop)
      ? [disEn.stop]
      : (typeof window.resolveLocationInputStops === "function"
        ? window.resolveLocationInputStops(label)
        : (typeof window.findMatchingGazetteerStops === "function" ? window.findMatchingGazetteerStops(label) : []));
    const primaryStop = resolved[0] || null;
    const regionEn = (disEn && disEn.corrected) ? disEn.text : (primaryStop ? primaryStop.nameEn : label);
    const regionJa = (disJa && disJa.corrected) ? disJa.text : (primaryStop ? primaryStop.nameJa : label);

    const defH = typeof window.resolveDefaultHotelForLocation === "function"
      ? window.resolveDefaultHotelForLocation(regionEn)
      : null;
    const hotelEn = (defH && defH.nameEn) || `${regionEn} Hotel`;
    const hotelJa = (defH && defH.nameJa) || `${regionJa} ホテル`;
    const hotelUrl = (defH && defH.url) || "";
    const stayRate = cleanBlank ? 0 : ((defH && defH.perNightJpy) || 12500);
    const funAmt = cleanBlank ? 0 : 8000;
    const transitAmt = cleanBlank ? 0 : 1500;

    enDays.push(window.createTripDay({
      day: newNum, dow: "Mon", date: state.endDate || state.startDate,
      region: regionEn,
      _regionOverridden: true,
      routeJp: `Day ${newNum}: ${regionEn} Sightseeing & Stay`,
      routeEn: defH ? `${defH.stars || 4}★ Hotel: ${hotelEn} (${defH.accessEn})` : "Explore local attractions & dining",
      stay: stayRate,
      travelBase: transitAmt,
      fun: funAmt,
      hotel: hotelEn,
      hotelUrl,
      jrOnly: transitAmt,
      totalAllLegs: transitAmt,
      legs: cleanBlank ? [] : [`Local transit in ${regionEn} (¥1,500 est.)`],
      tip: defH
        ? `Defaulted to curated ${defH.stars || 4}★ stay: ${hotelEn}. Drag-and-drop in Tab 2 to reorder this day anytime.`
        : "Edit hotel, transit & daily activities in Tab 2 anytime.",
      timeSlots: cleanBlank ? [] : undefined
    }));

    jaDays.push(window.createTripDay({
      day: newNum, dow: "月", date: state.endDate || state.startDate,
      region: regionJa,
      _regionOverridden: true,
      routeJp: `Day ${newNum}：${regionJa} 観光＆宿泊`,
      routeEn: defH ? `${defH.stars || 4}★ホテル目安：${hotelJa}（${defH.accessJa}）` : "ご当地グルメ＆観光散策",
      stay: stayRate,
      travelBase: transitAmt,
      fun: funAmt,
      hotel: hotelJa,
      hotelUrl,
      jrOnly: transitAmt,
      totalAllLegs: transitAmt,
      legs: cleanBlank ? [] : [`${regionJa} 現地移動（約¥1,500）`],
      tip: defH
        ? `標準${defH.stars || 4}★ホテル「${hotelJa}」を自動設定しました。タブ2でドラッグ並べ替えも可能です。`
        : "日程・宿泊・費用はタブ2からいつでも変更できます。",
      timeSlots: cleanBlank ? [] : undefined
    }));

    window.reindexDatesKeepingStart();
    window.ensureAllDaysHaveTimeSlots();
    if (typeof window.applySeasonThemeFromStartDate === "function") {
      window.applySeasonThemeFromStartDate();
    }
    return {
      day: newNum,
      regionEn,
      regionJa,
      corrected: !!(disEn && disEn.corrected),
      stop: primaryStop,
      hotelName: window.isEn() ? hotelEn : hotelJa
    };
  };

  window.removeLastItineraryDay = function() {
    const curLen = (state.dataEn.days || []).length;
    if (curLen <= 1) {
      window.showToast(window.isEn() ? "⚠️ Trip must have at least 1 day" : "⚠️ 最低1日の日程が必要です");
      return;
    }
    const startDt = window.parseDateLocal(state.startDate || "2026-10-21") || new Date(2026, 9, 21);
    const newEnd = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate() + curLen - 2);
    window.updateTripDates(state.startDate, window.formatDateYMD(newEnd));
    window.showToast(window.isEn() ? `➖ Removed Day ${curLen}` : `➖ Day ${curLen} を削除しました`);
  };

  window.insertDayAfter = function(idx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    window.pushUndoSnapshot("Insert day");
    const refEn = state.dataEn.days[idx] || {};
    const refJa = state.dataJa.days[idx] || {};
    const isClean = isCleanBlankTrip(state.dataEn.days) || (state.activePreset === "__draft__" && (Number(refEn.stay) || 0) === 0 && (Number(refEn.fun) || 0) === 0);
    const newNum = idx + 2;
    state.dataEn.days.splice(idx + 1, 0, window.createTripDay({
      day: newNum, dow: "Mon", date: refEn.date || state.startDate,
      region: refEn.region || "Tokyo",
      routeJp: `${refEn.region || "Tokyo"} Exploration Day`,
      routeEn: "Inserted custom sightseeing & dining day",
      stay: isClean ? 0 : (refEn.stay || 12000),
      travelBase: isClean ? 0 : 1500,
      fun: isClean ? 0 : 8000,
      hotel: refEn.hotel || "Hotel Base", hotelUrl: refEn.hotelUrl || "",
      jrOnly: isClean ? 0 : 1500,
      totalAllLegs: isClean ? 0 : 1500,
      legs: isClean ? [] : ["Local Transit (¥1,500)"],
      tip: "Edit this inserted day's route, hotel, or costs anytime.",
      timeSlots: isClean ? [] : undefined
    }));
    if (state.dataJa.days) {
      state.dataJa.days.splice(idx + 1, 0, window.createTripDay({
        day: newNum, dow: "月", date: refJa.date || state.startDate,
        region: refJa.region || "東京",
        routeJp: `${refJa.region || "東京"} 観光・追加日`,
        routeEn: "自由散策・ご当地グルメ・現地移動",
        stay: isClean ? 0 : (refJa.stay || 12000),
        travelBase: isClean ? 0 : 1500,
        fun: isClean ? 0 : 8000,
        hotel: refJa.hotel || "ホテル拠点", hotelUrl: refJa.hotelUrl || "",
        jrOnly: isClean ? 0 : 1500,
        totalAllLegs: isClean ? 0 : 1500,
        legs: isClean ? [] : ["現地移動（¥1,500）"],
        tip: "追加した日程のルート・ホテル・予算を自由に編集できます。",
        timeSlots: isClean ? [] : undefined
      }));
    }
    shiftExpandedDaysOnInsert(newNum);
    window.reindexDatesKeepingStart();
    window.ensureAllDaysHaveTimeSlots();
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? `➕ Inserted new day after Day ${idx + 1}` : `➕ Day ${idx + 1} の後に新しい日程を挿入しました`);
  };

  window.duplicateDay = function(idx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const enSrc = state.dataEn.days && state.dataEn.days[idx];
    if (!enSrc) return;
    window.pushUndoSnapshot("Duplicate day");
    const cloneDayObj = (src) => {
      if (!src) return null;
      const copy = JSON.parse(JSON.stringify(src));
      copy.legs = Array.isArray(src.legs) ? src.legs.slice() : [];
      copy.timeSlots = Array.isArray(src.timeSlots)
        ? src.timeSlots.map(sl => Object.assign({}, sl, { id: typeof window.makeUid === "function" ? window.makeUid("slot_dup") : `slot_dup_${Date.now()}_${Math.random()}` }))
        : [];
      return copy;
    };
    state.dataEn.days.splice(idx + 1, 0, cloneDayObj(enSrc));
    if (state.dataJa.days && state.dataJa.days[idx]) {
      state.dataJa.days.splice(idx + 1, 0, cloneDayObj(state.dataJa.days[idx]));
    }
    shiftExpandedDaysOnInsert(idx + 2);
    window.reindexDatesKeepingStart();
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = {};
    state.expandedDays[idx + 2] = true;
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? `📋 Duplicated Day ${idx + 1} → Day ${idx + 2}` : `📋 Day ${idx + 1} を複製しました（Day ${idx + 2}）`);
  };

  window.reorderItineraryDay = function(fromIdx, toIdx) {
    const enDays = state.dataEn && state.dataEn.days ? state.dataEn.days : [];
    const jaDays = state.dataJa && state.dataJa.days ? state.dataJa.days : [];
    const n = enDays.length;
    if (fromIdx < 0 || fromIdx >= n || toIdx < 0 || toIdx >= n || fromIdx === toIdx) return false;

    window.pushUndoSnapshot(`Move Day ${fromIdx + 1} to Day ${toIdx + 1}`);

    // Remap expanded drawer states so they follow each moved day
    const oldExpanded = Object.assign({}, state.expandedDays || {});
    const orderIdx = Array.from({ length: n }, (_, k) => k);
    const [movedOrigIdx] = orderIdx.splice(fromIdx, 1);
    orderIdx.splice(toIdx, 0, movedOrigIdx);
    const nextExpanded = {};
    orderIdx.forEach((origIdx, newPos) => {
      if (oldExpanded[origIdx + 1]) nextExpanded[newPos + 1] = true;
    });
    state.expandedDays = nextExpanded;

    [enDays, jaDays].forEach(arr => {
      if (!arr || arr.length <= fromIdx) return;
      const [item] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, item);
    });

    window.reindexDatesKeepingStart();
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn()
      ? `↕ Moved Day ${fromIdx + 1} → Day ${toIdx + 1}`
      : `↕ Day ${fromIdx + 1} を Day ${toIdx + 1} へ移動しました`);
    return true;
  };

  window.moveDayOrder = function(idx, delta, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    return window.reorderItineraryDay(idx, idx + delta);
  };

  window.deleteSpecificDay = function(idx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    if ((state.dataEn.days || []).length <= 1) {
      window.showToast(window.isEn() ? "⚠️ Trip must have at least 1 day" : "⚠️ 最低1日の日程が必要です");
      return;
    }
    const en = window.isEn();
    window.showConfirmModal(
      en ? `Delete Day ${idx + 1}?` : `Day ${idx + 1} を削除しますか？`,
      en ? "Remaining days will be automatically re-numbered and re-dated (you can Undo)." : "残りの日程の日付は自動的に繰り上げられます（「元に戻す」で復元可）。",
      function() {
        window.pushUndoSnapshot(`Delete Day ${idx + 1}`);
        state.dataEn.days.splice(idx, 1);
        if (state.dataJa.days) state.dataJa.days.splice(idx, 1);
        remapExpandedDaysOnDelete(idx + 1);
        state.passStartDay = Math.max(1, Math.min(state.dataEn.days.length, parseInt(state.passStartDay, 10) || 1));
        window.reindexDatesKeepingStart();
        window.saveState();
        window.refreshActiveViews();
        window.showToast(en ? `🗑️ Deleted Day ${idx + 1}` : `🗑️ Day ${idx + 1} を削除しました`);
      },
      en ? "Delete Day" : "削除"
    );
  };

  window.addDayTransitLeg = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const en = window.isEn();
    const activeDays = window.curData().days || [];
    const d = activeDays[dayIdx];
    if (!d) return;
    const inp = document.getElementById(`newLegInput_${d.day}`);
    const kindSel = document.getElementById(`newLegKind_${d.day}`);
    const fareInp = document.getElementById(`newLegFare_${d.day}`);
    let text = inp ? inp.value.trim() : "";
    if (!text) return;

    const explicitKind = kindSel ? kindSel.value : "auto";
    const typedFare = fareInp ? Math.max(0, Math.round(Number(fareInp.value) || 0)) : 0;
    const parsed0 = typeof window.parseTransitLegMeta === "function"
      ? window.parseTransitLegMeta(text, explicitKind)
      : { fare: 0, kind: "nonJr" };
    const fare = parsed0.fare > 0 ? parsed0.fare : typedFare;
    const kind = parsed0.kind;

    if (typedFare > 0 && parsed0.fare === 0) {
      text = `${text} (¥${typedFare.toLocaleString()})`;
    }
    if (explicitKind === "jr" && !/\[jr\]/i.test(text) && typeof window.parseTransitLegMeta === "function" && window.parseTransitLegMeta(text, "auto").kind !== "jr") {
      text = `[JR] ${text}`;
    } else if (explicitKind === "nonJr" && !/\[non-jr\]/i.test(text) && typeof window.parseTransitLegMeta === "function" && window.parseTransitLegMeta(text, "auto").kind !== "nonJr") {
      text = `[Non-JR] ${text}`;
    }

    window.pushUndoSnapshot("Add transit leg");
    const applyLegAdd = (target) => {
      if (!target) return;
      if (!Array.isArray(target.legs)) target.legs = [];
      target.legs.push(text);
      if (fare > 0) {
        if (kind === "jr") target.jrOnly = Math.max(0, Math.round(Number(target.jrOnly) || 0)) + fare;
        target.totalAllLegs = Math.max(target.jrOnly || 0, Math.round(Number(target.totalAllLegs) || 0) + fare);
        target.travelBase = Math.max(0, Math.round(Number(target.travelBase) || 0)) + fare;
      }
    };
    applyLegAdd(d);
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const otherDays = en ? state.dataJa.days : state.dataEn.days;
      if (otherDays && otherDays[dayIdx]) applyLegAdd(otherDays[dayIdx]);
    } else if (fare > 0) {
      const otherDays = en ? state.dataJa.days : state.dataEn.days;
      const ot = otherDays && otherDays[dayIdx];
      if (ot) {
        if (kind === "jr") ot.jrOnly = Math.max(0, Math.round(Number(ot.jrOnly) || 0)) + fare;
        ot.totalAllLegs = Math.max(ot.jrOnly || 0, Math.round(Number(ot.totalAllLegs) || 0) + fare);
        ot.travelBase = Math.max(0, Math.round(Number(ot.travelBase) || 0)) + fare;
      }
    }
    if (inp) inp.value = "";
    if (fareInp) fareInp.value = "";
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (fare > 0 ? `🚆 Added ${kind === "jr" ? "JR" : "Non-JR"} leg (+${window.fmtJpy(fare)}) to Day ${d.day}` : `🚆 Added transit leg to Day ${d.day}`)
      : (fare > 0 ? `🚆 Day ${d.day} に移動区間（+${window.fmtJpy(fare)}）を追加しました` : `🚆 Day ${d.day} に移動区間を追加しました`));
  };

  window.removeDayTransitLeg = function(dayIdx, legIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const en = window.isEn();
    const activeDays = window.curData().days || [];
    const d = activeDays[dayIdx];
    if (!d || !Array.isArray(d.legs)) return;

    const removedText = d.legs[legIdx];
    const meta = typeof window.parseTransitLegMeta === "function"
      ? window.parseTransitLegMeta(removedText)
      : { fare: 0, kind: "nonJr" };

    window.pushUndoSnapshot("Remove transit leg");
    const applyLegRemove = (target, doSplice) => {
      if (!target) return;
      if (doSplice && Array.isArray(target.legs) && legIdx < target.legs.length) {
        target.legs.splice(legIdx, 1);
      }
      if (meta.fare > 0) {
        if (meta.kind === "jr") target.jrOnly = Math.max(0, Math.round(Number(target.jrOnly) || 0) - meta.fare);
        target.totalAllLegs = Math.max(target.jrOnly || 0, Math.round(Number(target.totalAllLegs) || 0) - meta.fare);
        target.travelBase = Math.max(0, Math.round(Number(target.travelBase) || 0) - meta.fare);
      }
    };
    applyLegRemove(d, true);
    const otherDays = en ? state.dataJa.days : state.dataEn.days;
    const mirror = typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText();
    if (otherDays && otherDays[dayIdx]) {
      applyLegRemove(otherDays[dayIdx], mirror);
    }
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "🗑️ Removed transit leg" : "🗑️ 移動区間を削除しました");
  };

  window.updateDayRegionAndMap = function(idx, val) {
    const en = window.isEn();
    const enDay = state.dataEn && state.dataEn.days && state.dataEn.days[idx];
    const jaDay = state.dataJa && state.dataJa.days && state.dataJa.days[idx];
    const curDay = window.curData().days[idx];

    const disCur = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(val, !en) : null;
    const disEn = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(val, false) : null;
    const disJa = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(val, true) : null;
    const finalCur = disCur ? disCur.text : val;

    if (curDay) curDay.region = finalCur;
    const mirror = typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText();
    if (mirror) {
      if (en && jaDay) jaDay.region = (disJa && (disJa.corrected || (disJa.stop && disJa.stop.isAmbiguous))) ? disJa.text : finalCur;
      else if (!en && enDay) enDay.region = (disEn && (disEn.corrected || (disEn.stop && disEn.stop.isAmbiguous))) ? disEn.text : finalCur;
    } else if (disCur && disCur.corrected) {
      if (en && jaDay && disJa) jaDay.region = disJa.text;
      if (!en && enDay && disEn) enDay.region = disEn.text;
    }

    if (enDay) enDay._regionOverridden = true;
    if (jaDay) jaDay._regionOverridden = true;

    const autoRouteRe = /Transit & Sightseeing|Exploration & Sightseeing|Exploration Day|観光・散策|観光・追加日/i;
    if (enDay && autoRouteRe.test(String(enDay.routeJp || ""))) {
      const enLoc = (disEn && disEn.text) ? disEn.text : finalCur;
      enDay.routeJp = `${enLoc} Exploration & Sightseeing`;
    }
    if (jaDay && autoRouteRe.test(String(jaDay.routeJp || ""))) {
      const jaLoc = (disJa && disJa.text) ? disJa.text : finalCur;
      jaDay.routeJp = `${jaLoc} 観光・散策`;
    }

    // Default 3-4 star city (or prefectural) hotel automatically when user enters a recognised location
    let hotelMsg = "";
    if (typeof window.resolveDefaultHotelForLocation === "function") {
      const defH = window.resolveDefaultHotelForLocation(finalCur);
      if (defH && defH.matchLevel !== "fallback") {
        if (enDay) {
          enDay.hotel = defH.nameEn;
          enDay.hotelUrl = defH.url || "";
          if (Number(enDay.stay) > 0 && defH.perNightJpy) enDay.stay = defH.perNightJpy;
        }
        if (jaDay) {
          jaDay.hotel = defH.nameJa;
          jaDay.hotelUrl = defH.url || "";
          if (Number(jaDay.stay) > 0 && defH.perNightJpy) jaDay.stay = defH.perNightJpy;
        }
        hotelMsg = en ? ` • 🏨 ${defH.nameEn}` : ` • 🏨 ${defH.nameJa}`;
      }
    }

    state.manualMapZoom = null;
    window.saveState();
    window.refreshActiveViews();
    if (disCur && disCur.corrected) {
      window.showToast(en
        ? `📍 Auto-set to "${finalCur}" (change prefecture in brackets to switch cities)${hotelMsg}`
        : `📍 「${finalCur}」に自動設定しました（括弧内の都道府県名を変えると都市を切替可能）${hotelMsg}`);
    } else {
      window.showToast(en
        ? `🗾 Updated Day ${idx + 1} region & refreshed Map${hotelMsg}`
        : `🗾 Day ${idx + 1} のエリアを更新し地図と連動しました${hotelMsg}`);
    }
  };

  window.updateDayRouteAndMap = function(idx, val) {
    const enDay = state.dataEn && state.dataEn.days && state.dataEn.days[idx];
    const jaDay = state.dataJa && state.dataJa.days && state.dataJa.days[idx];
    if (enDay) enDay._regionOverridden = false;
    if (jaDay) jaDay._regionOverridden = false;
    if (window.curData().days[idx]) window.curData().days[idx].routeJp = val;
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const otherDays = window.isEn() ? state.dataJa.days : state.dataEn.days;
      if (otherDays && otherDays[idx]) otherDays[idx].routeJp = val;
    }
    state.manualMapZoom = null;
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? `📍 Updated Day ${idx + 1} route & re-centered Map` : `📍 Day ${idx + 1} のルートを更新し日本地図を再調整しました`);
  };

  window.updateDayField = function(idx, field, val) {
    if (!["stay", "travelBase", "fun", "hotel", "routeJp", "routeEn", "region", "tip"].includes(field)) return;
    const enDay = state.dataEn && state.dataEn.days && state.dataEn.days[idx];
    const jaDay = state.dataJa && state.dataJa.days && state.dataJa.days[idx];
    if (field === "stay" || field === "travelBase" || field === "fun") {
      const numVal = Math.round(Math.max(0, Number(val) || 0));
      [enDay, jaDay].forEach(d => {
        if (!d) return;
        d[field] = numVal;
        if (field === "travelBase" && numVal > 0 && (Number(d.jrOnly) || 0) === 0 && (Number(d.totalAllLegs) || 0) === 0) {
          const hint = typeof window.parseTransitLegMeta === "function"
            ? window.parseTransitLegMeta(`${d.routeJp || ""} ${d.routeEn || ""}`)
            : { kind: "nonJr" };
          d.jrOnly = hint.kind === "jr" ? numVal : 0;
          d.totalAllLegs = numVal;
        }
      });
    } else {
      if (window.curData().days[idx]) window.curData().days[idx][field] = val;
      if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
        const otherDays = window.isEn() ? state.dataJa.days : state.dataEn.days;
        if (otherDays && otherDays[idx]) otherDays[idx][field] = val;
      }
      if (field === "hotel") {
        [enDay, jaDay].forEach(d => { if (d) d.hotelUrl = ""; });
      }
    }
    window.saveState({ debounce: true });

    // Preserve keyboard focus on Tab 2 Schedule (Compact & Day Detail) and Tab 4 Budget by patching summary DOM in-place
    const curDay = window.curData().days && window.curData().days[idx];
    const inPlaceFields = ["stay", "travelBase", "fun", "hotel", "routeEn", "tip"];
    if (curDay && inPlaceFields.includes(field) && typeof document !== "undefined") {
      const dayTotal = (Number(curDay.stay) || 0) + (Number(curDay.travelBase) || 0) + (Number(curDay.fun) || 0);
      if (state.activeTab === "itinerary" && (document.getElementById(`day-cost-pill-${curDay.day}`) || document.getElementById(`day-detail-cost-val-${curDay.day}`))) {
        const pillEl = document.getElementById(`day-cost-pill-${curDay.day}`);
        if (pillEl) pillEl.innerHTML = `${window.fmtJpy(dayTotal)} <small>(${window.fmtSgd(dayTotal)})</small>`;
        const detailCostEl = document.getElementById(`day-detail-cost-val-${curDay.day}`);
        if (detailCostEl) detailCostEl.textContent = window.fmtJpy(dayTotal);
        const stayFx = document.getElementById(`day-stay-fx-${curDay.day}`);
        if (stayFx) stayFx.textContent = `(${window.fmtSgd(curDay.stay)})`;
        const travelFx = document.getElementById(`day-travel-fx-${curDay.day}`);
        if (travelFx) travelFx.textContent = `(${window.fmtSgd(curDay.travelBase)})`;
        const funFx = document.getElementById(`day-fun-fx-${curDay.day}`);
        if (funFx) funFx.textContent = `(${window.fmtSgd(curDay.fun)})`;
        if (field === "hotel") {
          const linkEl = document.getElementById(`day-hotel-link-${curDay.day}`);
          if (linkEl) linkEl.style.display = "none";
        }
        if (typeof window.renderStaticChrome === "function") window.renderStaticChrome();
        if (typeof window.renderKpis === "function") window.renderKpis();
        if (window._dirtyTabs) {
          ["overview", "hotels", "budget", "rail", "gourmet", "access", "guides", "shopping"].forEach(t => window._dirtyTabs.add(t));
        }
        return;
      }
      if (state.activeTab === "budget" && ["stay", "travelBase", "fun"].includes(field) && typeof window.patchBudgetSummaryInPlace === "function") {
        window.patchBudgetSummaryInPlace(idx);
        if (typeof window.renderStaticChrome === "function") window.renderStaticChrome();
        if (typeof window.renderKpis === "function") window.renderKpis();
        if (window._dirtyTabs) {
          ["overview", "itinerary", "hotels", "rail", "gourmet", "access", "guides", "shopping"].forEach(t => window._dirtyTabs.add(t));
        }
        return;
      }
    }
    window.refreshActiveViews();
  };
})();
