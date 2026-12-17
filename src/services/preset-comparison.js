// Compare small settings first. Currency, title and checklist edits should not
// normalize or serialize the entire itinerary on every keystroke.
(function() {
  const savedCache = new WeakMap();
  let activeCache, catalog;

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
      if (activeCache?.rev !== obj._rev || activeCache.en !== obj.dataEn || activeCache.ja !== obj.dataJa) {
        activeCache = { rev:obj._rev, en:obj.dataEn, ja:obj.dataJa, value:JSON.stringify([obj.dataEn,obj.dataJa]) };
      }
      return activeCache.value;
    }
    const cached = savedCache.get(obj);
    if (cached && cached.updatedAt === obj.updatedAt) return cached.value;
    const value=JSON.stringify([obj.dataEn,obj.dataJa]);
    savedCache.set(obj,{updatedAt:obj.updatedAt,value});
    return value;
  }

  window.matchesActivePreset = function(saved) {
    return !!saved && settings(saved) === settings(state) && datasets(saved) === datasets(state);
  };

  // Only the last opened sample is cached. Personal FX and room settings
  // persist when switching samples, so they are not sample edits.
  window.rememberCatalogTrip = function(id,payload) {
    catalog = {
      id, startDate:payload.startDate, endDate:payload.endDate, passStartDay:payload.passStartDay,
      selectedPassId:payload.selectedPassId, customSubtitleEn:payload.subtitleEn, customSubtitleJa:payload.subtitleJa,
      en:window.sanitizeTripDescriptor(payload.titleEn), ja:window.sanitizeTripDescriptor(payload.titleJa),
      contents:JSON.stringify([payload.dataEn,payload.dataJa])
    };
  };
  function catalogChanged(id) {
    if (catalog?.id!==id) window.rememberCatalogTrip(id,window.getPresetPayload(id));
    const {currencyCode,fxRate,paxCount,budgetMode,shareHotelRoom} = state;
    return state.customTitleEn!==catalog.en || state.customTitleJa!==catalog.ja ||
      settings({...catalog,currencyCode,fxRate,paxCount,budgetMode,shareHotelRoom})!==settings(state) ||
      datasets(state)!==catalog.contents;
  }

  window.isActiveTripDirty = function() {
    if (!state?.dataEn) return false;
    const id = String(state.activePreset || "");
    if (id === "__draft__") return true;
    if (!id.startsWith("userpreset_")) return id ? catalogChanged(id) : false;
    const saved = state.savedCustomPresets.find(p => p.id === id);
    if (!saved) return true;
    const en = String(saved.customTitleEn || window.sanitizeTripDescriptor(saved.labelEn || "")).trim();
    const ja = String(saved.customTitleJa || window.sanitizeTripDescriptor(saved.labelJa || "")).trim();
    return String(state.customTitleEn || "").trim() !== en ||
      String(state.customTitleJa || "").trim() !== ja || !window.matchesActivePreset(saved);
  };
})();
