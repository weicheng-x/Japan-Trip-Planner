// Timed plan actions and editor categories.

(function() {
  window.SLOT_CATEGORIES = [
    { key: "travel", icon: "🚆", labelEn: "Travel", labelJa: "移動・交通" },
    { key: "sightseeing", icon: "⛩️", labelEn: "Sightseeing", labelJa: "観光・体験" },
    { key: "meal", icon: "🍜", labelEn: "Meal", labelJa: "食事・グルメ" },
    { key: "shopping", icon: "🛍️", labelEn: "Shopping", labelJa: "買い物" },
    { key: "stay", icon: "🏨", labelEn: "Stay / Hotel", labelJa: "宿泊・ホテル" },
    { key: "other", icon: "📌", labelEn: "Other", labelJa: "その他" }
  ];

  const preparedPairs = new WeakMap();
  window.ensureAllDaysHaveTimeSlots = function() {
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = { 1: true };
    if (state.dataEn && state.dataJa && preparedPairs.get(state.dataEn) !== state.dataJa) {
      window.reconcileTripDays(state.dataEn, state.dataJa);
      preparedPairs.set(state.dataEn, state.dataJa);
    }
    if (state.dataEn && state.dataJa) window.hydrateDatasetSlotLinks(state.dataEn,state.dataJa);
  };

  window.updateDayTimeSlotField = function(dayIdx, slotId, field, val) {
    if (!["timeFrom","timeTo","category","locFrom","locTo","desc"].includes(field)) return;
    const original = window.curData().days[dayIdx]?.timeSlots?.find(s => s.id === slotId);
    if (!original || original[field] === val) return;
    const previous = original[field];
    window.pushUndoSnapshot("Edit hourly plan");
    for (const ds of [state.dataEn,state.dataJa]) {
      const slots = ds.days[dayIdx]?.timeSlots;
      const slot = slots?.find(s => s.id === slotId);
      if (!slot || (!["timeFrom","timeTo","category"].includes(field) && slot[field] && slot[field] !== previous)) continue;
      if (field === "category") {
        for (const k of ["linkType","linkId","manualHotel","tabelogUrl"]) delete slot[k];
      }
      if (field === "locTo" && slot.placeName === previous && !slot.linkId) slot.placeName = val;
      if (field === "timeFrom") window.moveSlotStart(slots,slot,val);
      else slot[field] = val;
    }
    window.saveState({ debounce:true });
    window.refreshAfterEdit("slots", !["category", "timeFrom", "timeTo"].includes(field));
  };

  window.fillStarterTimeSlots = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const enDays = state.dataEn.days || [];
    if (!enDays[dayIdx] || !state.dataJa.days[dayIdx]) return;
    window.pushUndoSnapshot("Fill starter time slots");
    window.hydrateDatasetSlotLinks(state.dataEn,state.dataJa,dayIdx);
    state.expandedDays[enDays[dayIdx].day] = true;
    window.saveState();
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? `✨ Generated starter hourly slots for Day ${dayIdx + 1}` : `✨ Day ${dayIdx + 1} の基本時間帯プランを生成しました`);
  };

  // Keep the intended catalog when no item is linked yet.
  const defaultLinks={meal:"food",sightseeing:"guide",travel:"access",shopping:"shopping",stay:"hotel"};

  // Commit a preview as one undoable edit. Each locale owns its own slot objects.
  window.addTimeSlotRows = function(index, rows) {
    const targets = [state.dataEn.days[index],state.dataJa.days[index]];
    if (!rows.length || targets.some(d=>!d) || rows.some(r => !window.tripDraft.validRange(r.timeFrom,r.timeTo))) return;
    window.pushUndoSnapshot("Add plans");
    for (const row of rows) {
      const id = window.makeUid(`slot_${index+1}`);
      for (const day of targets) {
        const slot = { linkType:defaultLinks[row.category], locFrom:"", locTo:"", ...row, id };
        window.insertTimeSlotByStartTime(day.timeSlots ??= [], slot);
      }
    }
    if (state.scheduleViewMode === "compact") state.expandedDays[index+1] = true;
    window.ensureAllDaysHaveTimeSlots();
    window.saveState({debounce:true});
    window.refreshAfterEdit("slots");
    document.querySelector?.('.plan-heading [data-action="new-plan"]')?.focus?.({preventScroll:true});
    window.showToast(window.isEn()
      ? `Added ${rows.length} ${rows.length===1?"plan":"plans"} to day ${index+1}`
      : `${index+1}日目に予定を${rows.length}件追加しました`);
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
    const days = [state.dataEn.days[dayIdx], state.dataJa.days[dayIdx]];
    const start = slot => window.parseTimeMinutes(slot.timeFrom) ?? Infinity;
    if (!days.some(d => d?.timeSlots.some((s,i,a) => i && start(s) < start(a[i-1])))) return;
    window.pushUndoSnapshot("Sort plans by time");
    for (const day of days) day?.timeSlots.sort((a,b) => start(a) - start(b));
    window.saveState();
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? "⇅ Sorted time slots chronologically" : "⇅ 時間順に整列しました");
  };
})();
