// Compatibility and validation for browser, desktop, portable preset and backup data.
(function() {
  const ALLOWED_TABS = new Set([
    "overview", "itinerary", "hotels", "budget", "rail", "gourmet", "access", "guides", "shopping"
  ]);
  const ALLOWED_FX_SOURCES = new Set(["default", "live", "cached", "manual", "offline", "stale", "saved"]);

  function sanitizeBoolMap(raw, fallbackObj) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return fallbackObj ? Object.assign({}, fallbackObj) : {};
    }
    const out = {};
    const keys = Object.keys(window.stripUnsafeKeys(raw));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      out[k] = !!raw[k];
    }
    return out;
  }

  function sanitizeShoppingList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(it => it && typeof it === "object").map((it, idx) => {
      const clean = window.stripUnsafeKeys(it);
      return {
        id: clean.id != null ? String(clean.id) : `shop_${idx + 1}`,
        name: clean.name != null ? String(clean.name) : "",
        store: clean.store != null ? String(clean.store) : "",
        url: clean.url != null ? String(clean.url) : "",
        price: Math.max(0, Math.round(Number(clean.price) || 0)),
        qty: Math.max(1, parseInt(clean.qty, 10) || 1),
        bought: !!clean.bought
      };
    });
  }

  function resolveValidCurrency(code, currencyMeta) {
    const metaMap = currencyMeta || window.CURRENCY_META || { SGD: { defaultRate: 122 } };
    const c = typeof code === "string" && Object.prototype.hasOwnProperty.call(metaMap, code) ? code : "SGD";
    const defRate = (metaMap[c] && Number(metaMap[c].defaultRate)) || 122;
    return { code: c, defaultRate: defRate };
  }

  function validDays(ds) {
    return Array.isArray(ds?.days) && ds.days.length >= 1 && ds.days.length <= 60 &&
      ds.days.every(d => d && typeof d === "object" && !Array.isArray(d));
  }

  function validPair(en, ja) {
    return validDays(en) && validDays(ja) && en.days.length === ja.days.length;
  }

  function creationPreferences(obj) {
    return {
      syncedPass: obj.syncedPass && typeof obj.syncedPass.selectedPassId === "string" ? {
        selectedPassId: obj.syncedPass.selectedPassId,
        passStartDay: Math.max(1, parseInt(obj.syncedPass.passStartDay, 10) || 1),
        customPassPrice: Math.max(0, Math.round(Number(obj.syncedPass.customPassPrice) || 0))
      } : null,
      cleanBlank: typeof obj.cleanBlank === "boolean" ? obj.cleanBlank : null,
      emptySlots: typeof obj.emptySlots === "boolean" ? obj.emptySlots : null
    };
  }

  function sanitizePresetSnapshot(raw, currencyMeta) {
    if (!raw || !validPair(raw.dataEn, raw.dataJa ?? raw.dataEn)) return null;
    const clean = window.stripUnsafeKeys(raw);
    const cur = resolveValidCurrency(clean.currencyCode, currencyMeta);
    const fx = Number(clean.fxRate);
    clean.currencyCode = cur.code;
    clean.fxRate = window.roundFxRate(fx) || window.roundFxRate(cur.defaultRate);
    if (clean.fxManualOverride!==true) delete clean.fxManualOverride;
    if (clean.fxManualOverride || !Number.isFinite(clean.fxLastUpdated)) delete clean.fxLastUpdated;
    clean.paxCount = Math.max(1, Math.min(99, parseInt(clean.paxCount, 10) || 1));
    clean.budgetMode = clean.budgetMode === "per_person" ? "per_person" : "group";
    clean.shareHotelRoom = typeof clean.shareHotelRoom === "boolean" ? clean.shareHotelRoom : true;
    Object.assign(clean, creationPreferences(raw));
    clean.budgetTargetJpy = Math.max(0, Math.round(Number(clean.budgetTargetJpy) || 0));
    clean.taxFreeEnabled = !!clean.taxFreeEnabled;
    clean.selectedPassId = typeof clean.selectedPassId === "string" ? clean.selectedPassId : "none";
    clean.passStartDay = Math.max(1, parseInt(clean.passStartDay, 10) || 1);
    clean.customPassPrice = (clean.customPassPrice !== null && clean.customPassPrice !== undefined && clean.customPassPrice !== "")
      ? Math.max(0, Math.round(Number(clean.customPassPrice) || 0))
      : null;
    clean.syncedLocalTransit = !!clean.syncedLocalTransit;
    clean.syncedRailPassCost = Math.max(0, Math.round(Number(clean.syncedRailPassCost) || 0));
    clean.syncedRailPassNameEn = typeof clean.syncedRailPassNameEn === "string" && clean.syncedRailPassNameEn ? clean.syncedRailPassNameEn : null;
    clean.syncedRailPassNameJa = typeof clean.syncedRailPassNameJa === "string" && clean.syncedRailPassNameJa ? clean.syncedRailPassNameJa : null;
    clean.prepDone = sanitizeBoolMap(clean.prepDone);
    clean.customMapLocations = Array.isArray(clean.customMapLocations) ? clean.customMapLocations.map(x => String(x || "")).filter(Boolean) : [];
    clean.mapScopeMode = clean.mapScopeMode === "customOnly" ? "customOnly" : "schedule";
    clean.shoppingList = sanitizeShoppingList(clean.shoppingList);
    clean.dataEn = window.normalizeTripDataset(clean.dataEn);
    clean.dataJa = window.normalizeTripDataset(clean.dataJa || clean.dataEn);
    window.hydrateDatasetSlotLinks(clean.dataEn,clean.dataJa);
    window.reconcileTripDays(clean.dataEn, clean.dataJa);
    clean.appVersion = window.APP_VERSION;
    return clean;
  }

  window.normalizeSavedPresets = function(list, currencyMeta) {
    return Array.isArray(list) ? list.map(p => sanitizePresetSnapshot(p, currencyMeta)).filter(Boolean) : [];
  };

  /**
   * Allowlisted hydrator for persisted or imported AppState (v6). Returns null if incompatible or missing datasets.
   * @param {Object} parsed
   * @param {Object} [currencyMeta]
   * @returns {Object|null}
   */
  window.normalizeAppState = function(parsed, currencyMeta) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    if (Number(parsed.version) !== window.APP_STATE_VERSION) return null;
    if (!validPair(parsed.dataEn, parsed.dataJa)) return null;

    const cur = resolveValidCurrency(parsed.currencyCode, currencyMeta);
    const fx = Number(parsed.fxRate);
    const activePreset = typeof parsed.activePreset === "string" && parsed.activePreset ? parsed.activePreset : "tohoku22";
    const rawTab = typeof parsed.activeTab === "string" ? parsed.activeTab : "overview";

    return {
      version: window.APP_STATE_VERSION,
      appVersion: window.APP_VERSION,
      lang: parsed.lang === "ja" ? "ja" : "en",
      currencyCode: cur.code,
      fxRate: window.roundFxRate(fx) || window.roundFxRate(cur.defaultRate),
      fxManualOverride: !!parsed.fxManualOverride,
      fxLastUpdated: (typeof parsed.fxLastUpdated === "string" || typeof parsed.fxLastUpdated === "number") ? parsed.fxLastUpdated : null,
      fxSource: ALLOWED_FX_SOURCES.has(parsed.fxSource) ? parsed.fxSource : "default",
      paxCount: Math.max(1, Math.min(99, parseInt(parsed.paxCount, 10) || 1)),
      budgetMode: parsed.budgetMode === "per_person" ? "per_person" : "group",
      shareHotelRoom: typeof parsed.shareHotelRoom === "boolean" ? parsed.shareHotelRoom : true,
      ...creationPreferences(parsed),
      budgetTargetJpy: Math.max(0, Math.round(Number(parsed.budgetTargetJpy) || 0)),
      taxFreeEnabled: !!parsed.taxFreeEnabled,
      darkMode: parsed.darkMode !== false,
      animationsPaused: parsed.animationsPaused !== false,
      activeTab: ALLOWED_TABS.has(rawTab) ? rawTab : "overview",
      activePreset,
      activeRegionKey: typeof parsed.activeRegionKey === "string" ? parsed.activeRegionKey : "ALL",
      activeFoodKey: typeof parsed.activeFoodKey === "string" ? parsed.activeFoodKey : "ALL",
      activeAccessKey: typeof parsed.activeAccessKey === "string" ? parsed.activeAccessKey : "ALL",
      activeGuideKey: typeof parsed.activeGuideKey === "string" ? parsed.activeGuideKey : "ALL",
      mapScopeMode: parsed.mapScopeMode === "customOnly" ? "customOnly" : "schedule",
      customMapLocations: Array.isArray(parsed.customMapLocations) ? parsed.customMapLocations.map(x => String(x || "")).filter(Boolean) : [],
      manualMapZoom: typeof parsed.manualMapZoom === "string" ? parsed.manualMapZoom : null,
      focusedPrefId: typeof parsed.focusedPrefId === "string" ? parsed.focusedPrefId : null,
      selectedMapStopId: typeof parsed.selectedMapStopId === "string" ? parsed.selectedMapStopId : null,
      mapPopupDismissed: !!parsed.mapPopupDismissed,
      _rev: Math.max(1, parseInt(parsed._rev, 10) || 1),
      _seededPresetIds: Array.isArray(parsed._seededPresetIds) ? parsed._seededPresetIds.map(x => String(x || "")).filter(Boolean) : [],
      startDate: typeof parsed.startDate === "string" ? parsed.startDate : "",
      endDate: typeof parsed.endDate === "string" ? parsed.endDate : "",
      customTitleEn: parsed.customTitleEn ? String(parsed.customTitleEn).trim() : null,
      customTitleJa: parsed.customTitleJa ? String(parsed.customTitleJa).trim() : null,
      customSubtitleEn: typeof parsed.customSubtitleEn === "string" ? parsed.customSubtitleEn : null,
      customSubtitleJa: typeof parsed.customSubtitleJa === "string" ? parsed.customSubtitleJa : null,
      selectedPassId: typeof parsed.selectedPassId === "string" ? parsed.selectedPassId : "none",
      passStartDay: Math.max(1, parseInt(parsed.passStartDay, 10) || 1),
      customPassPrice: (parsed.customPassPrice !== null && parsed.customPassPrice !== undefined && parsed.customPassPrice !== "")
        ? Math.max(0, Math.round(Number(parsed.customPassPrice) || 0))
        : null,
      syncedLocalTransit: !!parsed.syncedLocalTransit,
      syncedRailPassCost: Math.max(0, Math.round(Number(parsed.syncedRailPassCost) || 0)),
      syncedRailPassNameEn: typeof parsed.syncedRailPassNameEn === "string" && parsed.syncedRailPassNameEn ? parsed.syncedRailPassNameEn : null,
      syncedRailPassNameJa: typeof parsed.syncedRailPassNameJa === "string" && parsed.syncedRailPassNameJa ? parsed.syncedRailPassNameJa : null,
      prepDone: sanitizeBoolMap(parsed.prepDone),
      expandedDays: sanitizeBoolMap(parsed.expandedDays, { 1: true }),
      scheduleViewMode: (parsed.scheduleViewMode === "day" || parsed.scheduleViewMode === "compact") ? parsed.scheduleViewMode : "timeline",
      selectedScheduleDay: (Number.isInteger(Number(parsed.selectedScheduleDay)) && Number(parsed.selectedScheduleDay) >= 1) ? Number(parsed.selectedScheduleDay) : null,
      shoppingList: sanitizeShoppingList(parsed.shoppingList),
      savedCustomPresets: window.normalizeSavedPresets(parsed.savedCustomPresets, currencyMeta),
      dataEn: window.normalizeTripDataset(parsed.dataEn),
      dataJa: window.normalizeTripDataset(parsed.dataJa)
    };
  };

  /**
   * Validates and sanitizes a portable jp-trip-planner-preset-v3 envelope.
   * @param {Object} parsed
   * @param {Object} [currencyMeta]
   * @returns {{ ok: true, preset: Object } | { ok: false, reason: string }}
   */
  window.validatePresetEnvelopeV3 = function(parsed, currencyMeta) {
    if (!parsed || typeof parsed !== "object") return { ok: false, reason: "Invalid JSON payload" };
    if (parsed.schema !== window.PRESET_SCHEMA_ID) return { ok: false, reason: "Unsupported schema (expected jp-trip-planner-preset-v3)" };
    if (!parsed.preset || typeof parsed.preset !== "object" || !parsed.preset.dataEn) {
      return { ok: false, reason: "Missing preset.dataEn" };
    }
    const cleanPreset = sanitizePresetSnapshot(parsed.preset, currencyMeta);
    if (!cleanPreset) return { ok: false, reason: "Invalid preset payload" };
    return { ok: true, preset: cleanPreset };
  };
})();
