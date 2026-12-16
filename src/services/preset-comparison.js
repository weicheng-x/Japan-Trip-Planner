// Compare small settings first. Currency, title and checklist edits should not
// normalize or serialize the entire itinerary on every keystroke.
(function() {
  const savedCache = new WeakMap();
  let activeCache = null;

  function settings(obj) {
    return JSON.stringify({
      cleanBlank: obj.cleanBlank ?? null,
      emptySlots: obj.emptySlots ?? null,
      prepDone: obj.prepDone || {},
      mapScopeMode: obj.mapScopeMode || "schedule",
      customMapLocations: obj.customMapLocations || [],
      startDate: obj.startDate || "",
      endDate: obj.endDate || "",
      currencyCode: obj.currencyCode || "SGD",
      fxRate: window.roundFxRate(obj.fxRate) || 122,
      paxCount: parseInt(obj.paxCount, 10) || 1,
      budgetMode: obj.budgetMode || "group",
      shareHotelRoom: obj.shareHotelRoom !== false,
      budgetTargetJpy: Number(obj.budgetTargetJpy) || 0,
      taxFreeEnabled: !!obj.taxFreeEnabled,
      selectedPassId: obj.selectedPassId || "none",
      passStartDay: parseInt(obj.passStartDay, 10) || 1,
      customPassPrice: obj.customPassPrice != null ? Number(obj.customPassPrice) : null,
      syncedLocalTransit: !!obj.syncedLocalTransit,
      syncedPass: obj.syncedPass || null,
      syncedRailPassCost: Number(obj.syncedRailPassCost) || 0,
      customSubtitleEn: obj.customSubtitleEn || "",
      customSubtitleJa: obj.customSubtitleJa || "",
      shoppingList: obj.shoppingList || []
    });
  }

  function datasets(obj) {
    if (obj === window.state) {
      if (activeCache?.rev !== obj._rev) {
        activeCache = { rev: obj._rev, value: JSON.stringify([
          window.normalizeTripDataset(obj.dataEn), window.normalizeTripDataset(obj.dataJa)
        ]) };
      }
      return activeCache.value;
    }
    // A save replaces the snapshot object. Older snapshots may lack hydrated slots.
    const cached = savedCache.get(obj);
    if (cached && cached.updatedAt === obj.updatedAt) return cached.value;
    const en = window.normalizeTripDataset(obj.dataEn);
    const ja = window.normalizeTripDataset(obj.dataJa || obj.dataEn);
    window.reconcileTripDays(en, ja);
    window.hydrateDatasetSlotLinks(en, false);
    window.hydrateDatasetSlotLinks(ja, true);
    const value = JSON.stringify([window.normalizeTripDataset(en), window.normalizeTripDataset(ja)]);
    savedCache.set(obj, { updatedAt: obj.updatedAt, value });
    return value;
  }

  window.matchesActivePreset = function(saved) {
    return !!saved && settings(saved) === settings(state) && datasets(saved) === datasets(state);
  };

  window.isActiveTripDirty = function() {
    if (!state?.dataEn) return false;
    const id = String(state.activePreset || "");
    if (id === "__draft__") return true;
    if (!id.startsWith("userpreset_")) return false;
    const saved = state.savedCustomPresets.find(p => p.id === id);
    if (!saved) return true;
    const en = String(saved.customTitleEn || window.sanitizeTripDescriptor(saved.labelEn || "")).trim();
    const ja = String(saved.customTitleJa || window.sanitizeTripDescriptor(saved.labelJa || "")).trim();
    return String(state.customTitleEn || "").trim() !== en ||
      String(state.customTitleJa || "").trim() !== ja || !window.matchesActivePreset(saved);
  };
})();
