const _undoStack = [];
let _lastUndoRev = -1;

window.pushUndoSnapshot = function(label, includePresets = false) {
  if (_undoStack.length > 0 && _lastUndoRev === state._rev) return;
  try {
    const snap = JSON.stringify({
      label: label || "",
      ...(includePresets ? { savedCustomPresets: state.savedCustomPresets, _seededPresetIds: state._seededPresetIds,
        lang: state.lang, darkMode: state.darkMode, animationsPaused: state.animationsPaused, heroPeek: state.heroPeek } : {}),
      activeTab: state.activeTab,
      scheduleViewMode: state.scheduleViewMode,
      selectedScheduleDay: state.selectedScheduleDay,
      cleanBlank: state.cleanBlank,
      emptySlots: state.emptySlots,
      activePreset: state.activePreset,
      startDate: state.startDate,
      endDate: state.endDate,
      customTitleEn: state.customTitleEn,
      customTitleJa: state.customTitleJa,
      customSubtitleEn: state.customSubtitleEn,
      customSubtitleJa: state.customSubtitleJa,
      customMapLocations: state.customMapLocations || [],
      mapScopeMode: state.mapScopeMode || "schedule",
      currencyCode: state.currencyCode || "SGD",
      fxRate: state.fxRate !== undefined ? state.fxRate : 122,
      fxManualOverride: !!state.fxManualOverride,
      fxSource: state.fxSource || "default",
      fxLastUpdated: state.fxLastUpdated || null,
      paxCount: state.paxCount || 1,
      budgetMode: state.budgetMode || "group",
      shareHotelRoom: typeof state.shareHotelRoom === "boolean" ? state.shareHotelRoom : true,
      budgetTargetJpy: Number(state.budgetTargetJpy) || 0,
      taxFreeEnabled: !!state.taxFreeEnabled,
      selectedPassId: state.selectedPassId,
      passStartDay: state.passStartDay,
      customPassPrice: state.customPassPrice,
      syncedLocalTransit: state.syncedLocalTransit,
      syncedPass: state.syncedPass,
      syncedRailPassCost: Number(state.syncedRailPassCost) || 0,
      syncedRailPassNameEn: state.syncedRailPassNameEn || null,
      syncedRailPassNameJa: state.syncedRailPassNameJa || null,
      prepDone: state.prepDone || {},
      expandedDays: state.expandedDays || { 1: true },
      shoppingList: state.shoppingList,
      dataEn: state.dataEn,
      dataJa: state.dataJa
    });
    if (_undoStack.length > 0 && _undoStack[_undoStack.length - 1] === snap) {
      _lastUndoRev = state._rev;
      return;
    }
    _undoStack.push(snap);
    _lastUndoRev = state._rev;
    if (_undoStack.length > 15) _undoStack.shift();
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to capture undo snapshot:", e);
  }
};

window.canUndo = function() {
  return _undoStack.length > 0;
};

window.undoLastChange = function() {
  if (_undoStack.length === 0) return;
  try {
    const raw = _undoStack.pop();
    const snap = JSON.parse(raw);
    delete snap.label;
    Object.assign(state, snap);
    _lastUndoRev = -1;
    window.restoreVisibleTrip();
    window.saveState({ immediate: true, syncPresets: !!snap.savedCustomPresets });
    window.showToast(window.isEn() ? "↩ Undid last change" : "↩ 直前の操作を取り消しました");
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to restore undo snapshot:", e);
  }
};
