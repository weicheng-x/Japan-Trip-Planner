// Shared JSDoc Schema Contracts, Allowlisted State Hydrator & Preset Validator (zero DOM, zero window.state)

/**
 * @typedef {Object} TimeSlot
 * @property {string} id
 * @property {string} timeFrom
 * @property {string} timeTo
 * @property {string} locFrom
 * @property {string} locTo
 * @property {string} category
 * @property {string} desc
 * @property {string} [placeName]
 * @property {string} [mapUrl]
 * @property {string} [refUrl]
 * @property {string} [tabelogUrl]
 * @property {string} [linkType]
 * @property {string} [linkId]
 */

/**
 * @typedef {Object} TripDay
 * @property {number} day
 * @property {string} dow
 * @property {string} date
 * @property {string} region
 * @property {string} routeJp
 * @property {string} routeEn
 * @property {number} stay
 * @property {number} travelBase
 * @property {number} travelActualAdd
 * @property {number} fun
 * @property {string} hotel
 * @property {string} hotelUrl
 * @property {boolean} passCovered
 * @property {boolean} needsAttention
 * @property {number} jrOnly
 * @property {number} totalAllLegs
 * @property {string[]} legs
 * @property {string} tip
 * @property {TimeSlot[]|undefined} [timeSlots]
 * @property {boolean} [_regionOverridden]
 * @property {number} [_syncedPassCost]
 * @property {number} [_syncedRailYouPay]
 */

/**
 * @typedef {Object} HotelStay
 * @property {string} name
 * @property {string} [region]
 * @property {string} [checkIn]
 * @property {string} [checkOut]
 * @property {number} nights
 * @property {number} perNightJpy
 * @property {number} totalJpy
 * @property {string} [access]
 * @property {string} [url]
 * @property {string} [highlights]
 * @property {string} [bookingNote]
 * @property {boolean} [luxury]
 */

/**
 * @typedef {Object} ShoppingItem
 * @property {string} id
 * @property {string} name
 * @property {string} [store]
 * @property {string} [url]
 * @property {number} price
 * @property {number} qty
 * @property {boolean} bought
 */

/**
 * @typedef {Object} TripDataset
 * @property {TripDay[]} days
 * @property {HotelStay[]} hotels
 * @property {Array<Object>} food
 * @property {Array<Object>} access
 * @property {Array<Object>} guides
 * @property {Array<Object>} prep
 */

/**
 * @typedef {Object} BudgetSummary
 * @property {number} pax
 * @property {boolean} isPerPersonMode
 * @property {number} stayMult
 * @property {number} personMult
 * @property {number} stayGroup
 * @property {number} travelGroup
 * @property {number} funGroup
 * @property {number} unmergedTransitGroup
 * @property {number} shoppingGross
 * @property {number} taxFreeDiscount
 * @property {number} shoppingNet
 * @property {number} itineraryBaselineGroup
 * @property {number} finalGrandTotalGroup
 * @property {number} perPaxFinal
 * @property {number} stayPerPax
 * @property {number} travelPerPax
 * @property {number} funPerPax
 */

/**
 * @typedef {Object} RailPassMetrics
 * @property {Object} passObj
 * @property {number} passPrice
 * @property {Object} currentEval
 * @property {Object} noPassEval
 * @property {Object|null} bestAlt
 * @property {Array<Set<string>>} dayRegions
 */

(function() {
  const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
  const ALLOWED_TABS = new Set([
    "overview", "itinerary", "hotels", "budget", "rail", "gourmet", "access", "guides", "shopping"
  ]);
  const ALLOWED_FX_SOURCES = new Set(["default", "live", "cached", "manual", "offline", "stale"]);

  /**
   * Removes bracketed season tags and day-count suffixes from a trip title descriptor.
   * @param {string|null|undefined} raw
   * @returns {string}
   */
  window.sanitizeTripDescriptor = function(raw) {
    let s = String(raw == null ? "" : raw).trim();
    s = s.replace(/^\s*(?:\[[^\]]+\]\s*)+/, "");
    s = s.replace(/\s*[\(（]\s*\d+\s*(?:days?|日間|日)\s*[\)）]/gi, "");
    return s.replace(/\s+/g, " ").trim();
  };

  /**
   * Returns default transient filter/map/selection fields for a freshly loaded or created trip.
   * @returns {Object}
   */
  window.createDefaultTransientViewState = function() {
    return {
      activeRegionKey: "ALL",
      activeFoodKey: "ALL",
      activeAccessKey: "ALL",
      activeGuideKey: "ALL",
      customMapLocations: [],
      manualMapZoom: null,
      focusedPrefId: null,
      selectedMapStopId: null,
      mapPopupDismissed: false,
      mapScopeMode: "schedule",
      syncedLocalTransit: false,
      syncedRailPassCost: 0,
      syncedRailPassNameEn: null,
      syncedRailPassNameJa: null,
      customPassPrice: null,
      prepDone: {},
      expandedDays: { 1: true },
      scheduleViewMode: "timeline",
      selectedScheduleDay: null
    };
  };

  /**
   * Resets transient filter/map/selection fields on a target state object.
   * @param {Object} targetState
   * @returns {Object}
   */
  window.resetTransientViewState = function(targetState) {
    if (!targetState || typeof targetState !== "object") return targetState;
    return Object.assign(targetState, window.createDefaultTransientViewState());
  };

  /**
   * Copies own enumerable properties onto a clean plain object, stripping prototype-pollution keys.
   * @param {Object} obj
   * @returns {Object}
   */
  window.stripUnsafeKeys = function(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
    const out = {};
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!UNSAFE_KEYS.has(k) && Object.prototype.hasOwnProperty.call(obj, k)) {
        out[k] = obj[k];
      }
    }
    return out;
  };

  function sanitizeBoolMap(raw, fallbackObj) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return fallbackObj ? Object.assign({}, fallbackObj) : {};
    }
    const out = {};
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!UNSAFE_KEYS.has(k) && Object.prototype.hasOwnProperty.call(raw, k)) {
        out[k] = !!raw[k];
      }
    }
    return out;
  }

  function sanitizeShoppingList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(it => it && typeof it === "object").map((it, idx) => {
      const clean = window.stripUnsafeKeys(it);
      clean.id = clean.id != null ? String(clean.id) : `shop_${idx + 1}`;
      clean.name = clean.name != null ? String(clean.name) : "";
      clean.store = clean.store != null ? String(clean.store) : "";
      clean.url = clean.url != null ? String(clean.url) : "";
      clean.price = Math.max(0, Math.round(Number(clean.price) || 0));
      clean.qty = Math.max(1, parseInt(clean.qty, 10) || 1);
      clean.bought = !!(clean.bought !== undefined ? clean.bought : clean.done);
      delete clean.done;
      return clean;
    });
  }

  const VALID_SLOT_CATS = new Set(["travel", "sightseeing", "meal", "shopping", "stay", "other"]);
  const SLOT_CAT_ALIASES = { transit: "travel", transport: "travel", hotel: "stay", lodging: "stay", food: "meal", dining: "meal", restaurant: "meal", shop: "shopping" };

  function normalizeTimeSlot(rawSlot, dayRegion) {
    const clean = window.stripUnsafeKeys(rawSlot);
    const rawCat = String(clean.category || clean.cat || "sightseeing").toLowerCase().trim();
    clean.category = VALID_SLOT_CATS.has(rawCat) ? rawCat : (SLOT_CAT_ALIASES[rawCat] || "sightseeing");
    clean.timeFrom = String(clean.timeFrom || clean.time || "").trim();
    clean.timeTo = String(clean.timeTo || clean.endTime || "").trim();
    clean.desc = String(clean.desc || clean.title || "").trim();
    if (!clean.locFrom) clean.locFrom = String(clean.placeName || dayRegion || "").trim();
    if (!clean.locTo) clean.locTo = String(clean.placeName || dayRegion || "").trim();
    delete clean.time;
    delete clean.endTime;
    delete clean.cat;
    delete clean.title;
    return clean;
  }

  /**
   * Normalizes a TripDataset (dataEn or dataJa), clamping numeric costs and stripping unsafe keys.
   * @param {Object} raw
   * @returns {TripDataset}
   */
  window.normalizeTripDataset = function(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const days = Array.isArray(src.days) ? src.days.filter(d => d && typeof d === "object").map((d, idx) => {
      const clean = window.stripUnsafeKeys(d);
      clean.day = Math.max(1, parseInt(clean.day, 10) || (idx + 1));
      clean.stay = Math.max(0, Math.round(Number(clean.stay) || 0));
      clean.travelBase = Math.max(0, Math.round(Number(clean.travelBase) || 0));
      clean.travelActualAdd = Math.max(0, Math.round(Number(clean.travelActualAdd) || 0));
      clean.fun = Math.max(0, Math.round(Number(clean.fun) || 0));
      clean.jrOnly = Math.max(0, Math.round(Number(clean.jrOnly) || 0));
      clean.totalAllLegs = Math.max(clean.jrOnly, Math.round(Number(clean.totalAllLegs != null ? clean.totalAllLegs : clean.jrOnly) || 0));
      clean.passCovered = !!clean.passCovered;
      clean.needsAttention = !!clean.needsAttention;
      if (!Array.isArray(clean.legs)) clean.legs = [];
      if (Array.isArray(clean.timeSlots)) {
        clean.timeSlots = clean.timeSlots.filter(s => s && typeof s === "object").map(s => normalizeTimeSlot(s, clean.region));
      }
      return clean;
    }) : [];

    const hotels = Array.isArray(src.hotels) ? src.hotels.filter(h => h && typeof h === "object").map(h => {
      const clean = window.stripUnsafeKeys(h);
      const rawRate = clean.perNightJpy != null ? clean.perNightJpy : clean.perNight;
      clean.nights = Math.max(1, parseInt(clean.nights, 10) || 1);
      clean.perNightJpy = Math.max(0, Math.round(Number(rawRate) || 0));
      const rawTot = clean.totalJpy != null
        ? clean.totalJpy
        : (clean.total != null ? clean.total : (clean.nights * clean.perNightJpy));
      clean.totalJpy = Math.max(0, Math.round(Number(rawTot) || 0));
      return clean;
    }) : [];

    const mapCleanArr = (arr) => Array.isArray(arr)
      ? arr.filter(x => x && typeof x === "object").map(window.stripUnsafeKeys)
      : [];

    return {
      days,
      hotels,
      food: mapCleanArr(src.food),
      access: mapCleanArr(src.access),
      guides: mapCleanArr(src.guides),
      prep: mapCleanArr(src.prep)
    };
  };

  function resolveValidCurrency(code, currencyMeta) {
    const metaMap = currencyMeta || window.CURRENCY_META || { SGD: { defaultRate: 122 } };
    const c = typeof code === "string" && Object.prototype.hasOwnProperty.call(metaMap, code) ? code : "SGD";
    const defRate = (metaMap[c] && Number(metaMap[c].defaultRate)) || 122;
    return { code: c, defaultRate: defRate };
  }

  function sanitizePresetSnapshot(raw, currencyMeta) {
    if (!raw || typeof raw !== "object" || !raw.dataEn || typeof raw.dataEn !== "object") return null;
    const clean = window.stripUnsafeKeys(raw);
    const cur = resolveValidCurrency(clean.currencyCode, currencyMeta);
    const fx = Number(clean.fxRate);
    clean.currencyCode = cur.code;
    clean.fxRate = (Number.isFinite(fx) && fx > 0 && fx <= 9999) ? fx : cur.defaultRate;
    clean.paxCount = Math.max(1, Math.min(99, parseInt(clean.paxCount, 10) || 1));
    clean.budgetMode = clean.budgetMode === "per_person" ? "per_person" : "group";
    clean.shareHotelRoom = typeof clean.shareHotelRoom === "boolean" ? clean.shareHotelRoom : true;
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
    clean.dataJa = window.normalizeTripDataset(clean.dataJa && typeof clean.dataJa === "object" ? clean.dataJa : clean.dataEn);
    return clean;
  }

  /**
   * Allowlisted hydrator for persisted or imported AppState. Returns null if required datasets are missing.
   * @param {Object} parsed
   * @param {Object} [currencyMeta]
   * @returns {Object|null}
   */
  window.normalizeAppState = function(parsed, currencyMeta) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    if (!parsed.dataEn || typeof parsed.dataEn !== "object" || !parsed.dataJa || typeof parsed.dataJa !== "object") return null;

    const cur = resolveValidCurrency(parsed.currencyCode, currencyMeta);
    const fx = Number(parsed.fxRate);
    const rawPreset = typeof parsed.activePreset === "string" && parsed.activePreset ? parsed.activePreset : "tohoku22";
    const activePreset = rawPreset === "customBlank" ? "__draft__" : rawPreset;
    const rawTab = typeof parsed.activeTab === "string" ? parsed.activeTab : "overview";

    return {
      version: 5,
      lang: parsed.lang === "ja" ? "ja" : "en",
      currencyCode: cur.code,
      fxRate: (Number.isFinite(fx) && fx > 0 && fx <= 9999) ? fx : cur.defaultRate,
      fxManualOverride: !!parsed.fxManualOverride,
      fxLastUpdated: (typeof parsed.fxLastUpdated === "string" || typeof parsed.fxLastUpdated === "number") ? parsed.fxLastUpdated : null,
      fxSource: ALLOWED_FX_SOURCES.has(parsed.fxSource) ? parsed.fxSource : "default",
      paxCount: Math.max(1, Math.min(99, parseInt(parsed.paxCount, 10) || 1)),
      budgetMode: parsed.budgetMode === "per_person" ? "per_person" : "group",
      shareHotelRoom: typeof parsed.shareHotelRoom === "boolean" ? parsed.shareHotelRoom : true,
      budgetTargetJpy: Math.max(0, Math.round(Number(parsed.budgetTargetJpy) || 0)),
      taxFreeEnabled: !!parsed.taxFreeEnabled,
      darkMode: !!parsed.darkMode,
      animationsPaused: !!parsed.animationsPaused,
      heroPeek: !!parsed.heroPeek,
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
      _seededFeb2027: !!parsed._seededFeb2027,
      _seededKyushuFeb2027: !!parsed._seededKyushuFeb2027,
      _seededKyushuRev: Math.max(0, parseInt(parsed._seededKyushuRev, 10) || 0),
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
      savedCustomPresets: Array.isArray(parsed.savedCustomPresets)
        ? parsed.savedCustomPresets.map(p => sanitizePresetSnapshot(p, currencyMeta)).filter(Boolean)
        : [],
      dataEn: window.normalizeTripDataset(parsed.dataEn),
      dataJa: window.normalizeTripDataset(parsed.dataJa)
    };
  };

  /**
   * Validates and sanitizes a portable jp-trip-planner-preset-v2 envelope.
   * @param {Object} parsed
   * @param {Object} [currencyMeta]
   * @returns {{ ok: true, preset: Object } | { ok: false, reason: string }}
   */
  window.validatePresetEnvelopeV2 = function(parsed, currencyMeta) {
    if (!parsed || typeof parsed !== "object") return { ok: false, reason: "Invalid JSON payload" };
    if (parsed.schema !== "jp-trip-planner-preset-v2") return { ok: false, reason: "Unsupported schema" };
    if (!parsed.preset || typeof parsed.preset !== "object" || !parsed.preset.dataEn) {
      return { ok: false, reason: "Missing preset.dataEn" };
    }
    const cleanPreset = sanitizePresetSnapshot(parsed.preset, currencyMeta);
    if (!cleanPreset) return { ok: false, reason: "Invalid preset payload" };
    return { ok: true, preset: cleanPreset };
  };
})();
