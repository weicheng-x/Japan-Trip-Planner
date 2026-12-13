// Shared JSDoc Schema Contracts, Canonical v3 Dataset Normalizer & Preset Validator (zero DOM, zero window.state)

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
 * @typedef {Object} HotelMetaEntry
 * @property {string} url
 * @property {string} access
 * @property {string} highlights
 */

/**
 * @typedef {Object} DerivedHotelStay
 * @property {number} stayIndex
 * @property {string} hotelKey
 * @property {string} stayKey
 * @property {string} name
 * @property {string} region
 * @property {string} checkIn
 * @property {string} checkOut
 * @property {number} nights
 * @property {number[]} dayNums
 * @property {number} perNightJpy
 * @property {number} totalJpy
 * @property {boolean} hasVariableRates
 * @property {boolean} luxury
 * @property {string} url
 * @property {string} access
 * @property {string} highlights
 * @property {string} bookingNote
 * @property {number} occurrenceNum
 * @property {number} occurrenceTotal
 */

/**
 * @typedef {Object} FoodItem
 * @property {string|number} id
 * @property {string} region
 * @property {string} dish
 * @property {string} place
 * @property {string} url
 * @property {string} tabelogScore
 * @property {string} tabelogUrl
 * @property {string} transitLevel
 * @property {string} transitText
 * @property {string} sourceTag
 * @property {string} note
 * @property {boolean} tried
 */

/**
 * @typedef {Object} AccessItem
 * @property {string} id
 * @property {string} area
 * @property {string} day
 * @property {string} place
 * @property {string} url
 * @property {string} note
 */

/**
 * @typedef {Object} GuideItem
 * @property {string} id
 * @property {string} area
 * @property {string} day
 * @property {string} location
 * @property {string} url
 * @property {string} note
 */

/**
 * @typedef {Object} PrepItem
 * @property {string} id
 * @property {string} title
 * @property {string} sub
 */

/**
 * @typedef {Object} ShoppingItem
 * @property {string} id
 * @property {string} name
 * @property {string} store
 * @property {string} url
 * @property {number} price
 * @property {number} qty
 * @property {boolean} bought
 */

/**
 * @typedef {Object} TripDataset
 * @property {TripDay[]} days
 * @property {Object<string, HotelMetaEntry>} hotelMeta
 * @property {Object<string, string>} stayBookingRefs
 * @property {FoodItem[]} food
 * @property {AccessItem[]} access
 * @property {GuideItem[]} guides
 * @property {PrepItem[]} prep
 */

/**
 * @typedef {Object} BudgetSummary
 * @property {number} pax
 * @property {boolean} isPerPersonMode
 * @property {number} stayMult
 * @property {number} personMult
 * @property {number} stayGroup
 * @property {number} travelGroup
 * @property {number} railPassGroup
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
  const VALID_SLOT_CATS = new Set(["travel", "sightseeing", "meal", "shopping", "stay", "other"]);

  window.PRESET_SCHEMA_ID = "jp-trip-planner-preset-v3";
  window.APP_STATE_VERSION = 6;
  window.TABELOG_HOST_RE = /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i;
  window.DEPARTURE_HOTEL_RE = /departure|airport|return flight|no stay|帰国|出発|空港発|宿泊なし/i;

  /**
   * Validates and normalizes an http(s) URL, returning "" for unsafe or invalid schemes.
   * @param {string|null|undefined} url
   * @returns {string}
   */
  window.safeUrl = function(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (typeof URL === "function") {
      try {
        const parsed = new URL(s);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
          return parsed.href;
        }
      } catch (e) {
        if (!(e instanceof TypeError) && typeof console !== "undefined" && console.warn) {
          console.warn("[JP Trip Planner] safeUrl error:", e);
        }
      }
      return "";
    }
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
  };

  /**
   * Normalizes a hotel name into a stable lookup key for hotelMeta & stay grouping.
   * @param {string|null|undefined} name
   * @returns {string}
   */
  window.normalizeHotelKey = function(name) {
    return String(name == null ? "" : name).trim().toLowerCase().replace(/\s+/g, " ");
  };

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

  function sanitizeHotelMeta(rawMeta, legacyHotelsArr) {
    const out = {};
    if (Array.isArray(legacyHotelsArr)) {
      legacyHotelsArr.forEach(h => {
        if (!h || typeof h !== "object" || !h.name) return;
        const key = window.normalizeHotelKey(h.name);
        if (!key) return;
        const prev = out[key] || { url: "", access: "", highlights: "" };
        out[key] = {
          url: String(h.url || prev.url || "").trim(),
          access: String(h.access || prev.access || "").trim(),
          highlights: String(h.highlights || prev.highlights || "").trim()
        };
      });
    }
    if (rawMeta && typeof rawMeta === "object" && !Array.isArray(rawMeta)) {
      Object.keys(rawMeta).forEach(k => {
        if (UNSAFE_KEYS.has(k) || !Object.prototype.hasOwnProperty.call(rawMeta, k)) return;
        const v = rawMeta[k];
        if (!v || typeof v !== "object") return;
        const key = window.normalizeHotelKey(k);
        if (!key) return;
        out[key] = {
          url: String(v.url || "").trim(),
          access: String(v.access || "").trim(),
          highlights: String(v.highlights || "").trim()
        };
      });
    }
    return out;
  }

  function sanitizeStayBookingRefs(rawRefs, legacyHotelsArr) {
    const out = {};
    if (Array.isArray(legacyHotelsArr)) {
      legacyHotelsArr.forEach(h => {
        if (!h || typeof h !== "object" || !h.name || !h.bookingNote) return;
        const ci = String(h.checkIn || "").split("(")[0].trim();
        const key = window.normalizeHotelKey(h.name);
        if (ci && key) out[`${ci}|${key}`] = String(h.bookingNote).trim();
      });
    }
    if (rawRefs && typeof rawRefs === "object" && !Array.isArray(rawRefs)) {
      Object.keys(rawRefs).forEach(k => {
        if (UNSAFE_KEYS.has(k) || !Object.prototype.hasOwnProperty.call(rawRefs, k)) return;
        const val = String(rawRefs[k] == null ? "" : rawRefs[k]).trim();
        if (val) out[k] = val;
      });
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

  function normalizeTimeSlot(rawSlot, dayRegion, idx) {
    const clean = window.stripUnsafeKeys(rawSlot);
    const rawCat = String(clean.category || "sightseeing").toLowerCase().trim();
    const out = {
      id: clean.id != null && String(clean.id).trim() ? String(clean.id) : `slot_${idx + 1}`,
      timeFrom: String(clean.timeFrom || "").trim(),
      timeTo: String(clean.timeTo || "").trim(),
      locFrom: String(clean.locFrom || clean.placeName || dayRegion || "").trim(),
      locTo: String(clean.locTo || clean.placeName || dayRegion || "").trim(),
      category: VALID_SLOT_CATS.has(rawCat) ? rawCat : "sightseeing",
      desc: String(clean.desc || "").trim()
    };
    if (clean.placeName) out.placeName = String(clean.placeName).trim();
    if (clean.mapUrl) out.mapUrl = String(clean.mapUrl).trim();
    if (clean.refUrl) out.refUrl = String(clean.refUrl).trim();
    if (clean.tabelogUrl) out.tabelogUrl = String(clean.tabelogUrl).trim();
    if (clean.linkType) out.linkType = String(clean.linkType).trim();
    if (clean.linkId != null && String(clean.linkId).trim() !== "") out.linkId = String(clean.linkId).trim();
    return out;
  }

  function normalizeFoodList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(x => x && typeof x === "object").map((x, idx) => {
      const c = window.stripUnsafeKeys(x);
      const out = {
        id: c.id != null ? c.id : `food_${idx + 1}`,
        region: String(c.region || "").trim(),
        dish: String(c.dish || "").trim(),
        place: String(c.place || "").trim(),
        url: String(c.url || "").trim(),
        tabelogScore: String(c.tabelogScore || "").trim(),
        tabelogUrl: String(c.tabelogUrl || "").trim(),
        transitLevel: String(c.transitLevel || "easy").trim(),
        transitText: String(c.transitText || "").trim(),
        sourceTag: String(c.sourceTag || "").trim(),
        note: String(c.note || "").trim(),
        tried: !!c.tried
      };
      if (c.prefId) out.prefId = String(c.prefId);
      if (c.cityKey) out.cityKey = String(c.cityKey);
      return out;
    });
  }

  function normalizeAccessList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(x => x && typeof x === "object").map((x, idx) => {
      const c = window.stripUnsafeKeys(x);
      const out = {
        id: c.id != null ? String(c.id) : `acc_${idx + 1}`,
        area: String(c.area || "").trim(),
        day: String(c.day || "").trim(),
        place: String(c.place || "").trim(),
        url: String(c.url || "").trim(),
        note: String(c.note || "").trim()
      };
      if (c.prefId) out.prefId = String(c.prefId);
      if (c.cityKey) out.cityKey = String(c.cityKey);
      return out;
    });
  }

  function normalizeGuidesList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(x => x && typeof x === "object").map((x, idx) => {
      const c = window.stripUnsafeKeys(x);
      const out = {
        id: c.id != null ? String(c.id) : `gd_${idx + 1}`,
        area: String(c.area || "").trim(),
        day: String(c.day || "").trim(),
        location: String(c.location || "").trim(),
        url: String(c.url || "").trim(),
        note: String(c.note || "").trim()
      };
      if (c.prefId) out.prefId = String(c.prefId);
      if (c.cityKey) out.cityKey = String(c.cityKey);
      return out;
    });
  }

  function normalizePrepList(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(x => x && typeof x === "object").map((x, idx) => {
      const c = window.stripUnsafeKeys(x);
      const out = {
        id: c.id != null ? String(c.id) : `p_${idx + 1}`,
        title: String(c.title || "").trim(),
        sub: String(c.sub || "").trim()
      };
      if (c.url) out.url = String(c.url).trim();
      return out;
    });
  }

  /**
   * Normalizes a TripDataset (dataEn or dataJa) into canonical v3 shape.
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
        clean.timeSlots = clean.timeSlots
          .filter(s => s && typeof s === "object")
          .map((s, sIdx) => normalizeTimeSlot(s, clean.region, sIdx));
      }
      return clean;
    }) : [];

    return {
      days,
      hotelMeta: sanitizeHotelMeta(src.hotelMeta, src.hotels),
      stayBookingRefs: sanitizeStayBookingRefs(src.stayBookingRefs, src.hotels),
      food: normalizeFoodList(src.food),
      access: normalizeAccessList(src.access),
      guides: normalizeGuidesList(src.guides),
      prep: normalizePrepList(src.prep)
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
   * Allowlisted hydrator for persisted or imported AppState (v6). Returns null if incompatible or missing datasets.
   * @param {Object} parsed
   * @param {Object} [currencyMeta]
   * @returns {Object|null}
   */
  window.normalizeAppState = function(parsed, currencyMeta) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    if (Number(parsed.version) !== window.APP_STATE_VERSION) return null;
    if (!parsed.dataEn || typeof parsed.dataEn !== "object" || !parsed.dataJa || typeof parsed.dataJa !== "object") return null;

    const cur = resolveValidCurrency(parsed.currencyCode, currencyMeta);
    const fx = Number(parsed.fxRate);
    const activePreset = typeof parsed.activePreset === "string" && parsed.activePreset ? parsed.activePreset : "tohoku22";
    const rawTab = typeof parsed.activeTab === "string" ? parsed.activeTab : "overview";

    return {
      version: window.APP_STATE_VERSION,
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
      savedCustomPresets: Array.isArray(parsed.savedCustomPresets)
        ? parsed.savedCustomPresets.map(p => sanitizePresetSnapshot(p, currencyMeta)).filter(Boolean)
        : [],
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
