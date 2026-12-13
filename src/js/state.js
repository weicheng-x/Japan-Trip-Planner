// Application State, Persistence, Undo Snapshot & Date Resizer

window.STORAGE_KEY = "jpTripPlanner_v6_state";
window.PRESETS_STORAGE_KEY = "jpTripPlanner_v6_presets";

window.deepCloneData = function(obj) {
  if (obj === null || obj === undefined || typeof obj !== "object") return obj;
  if (typeof structuredClone === "function") {
    try { return structuredClone(obj); } catch (e) { /* fallback */ }
  }
  return JSON.parse(JSON.stringify(obj));
};

window.state = {
  version: 6,
  lang: "en",
  currencyCode: "SGD",
  fxRate: 122,
  fxManualOverride: false,
  fxLastUpdated: null,
  fxSource: "default",
  paxCount: 1,
  budgetMode: "group", // "group" | "per_person"
  shareHotelRoom: true,
  budgetTargetJpy: 0,
  taxFreeEnabled: false,
  darkMode: false,
  animationsPaused: false,
  heroPeek: false,
  activeTab: "overview",
  activePreset: "tohoku22",
  activeRegionKey: "ALL",
  activeFoodKey: "ALL",
  activeAccessKey: "ALL",
  activeGuideKey: "ALL",
  mapScopeMode: "schedule",
  customMapLocations: [],
  manualMapZoom: null,
  focusedPrefId: null,
  selectedMapStopId: null,
  mapPopupDismissed: false,
  _rev: 1,
  _seededPresetIds: [],
  startDate: "2026-10-21",
  endDate: "2026-11-11",
  customTitleEn: null,
  customTitleJa: null,
  customSubtitleEn: null,
  customSubtitleJa: null,
  selectedPassId: "jreast10",
  passStartDay: 3,
  customPassPrice: null,
  syncedLocalTransit: false,
  syncedRailPassCost: 0,
  syncedRailPassNameEn: null,
  syncedRailPassNameJa: null,
  prepDone: {},
  expandedDays: { 1: true },
  scheduleViewMode: "timeline",
  selectedScheduleDay: null,
  shoppingList: [],
  savedCustomPresets: [],
  dataEn: null,
  dataJa: null
};

const _undoStack = [];
let _lastUndoRev = -1;

window.pushUndoSnapshot = function(label) {
  if (_undoStack.length > 0 && _lastUndoRev === state._rev) return;
  try {
    const snap = JSON.stringify({
      label: label || "",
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
    state.activePreset = snap.activePreset;
    state.startDate = snap.startDate;
    state.endDate = snap.endDate;
    state.customTitleEn = snap.customTitleEn;
    state.customTitleJa = snap.customTitleJa;
    state.customSubtitleEn = snap.customSubtitleEn;
    state.customSubtitleJa = snap.customSubtitleJa;
    state.customMapLocations = Array.isArray(snap.customMapLocations) ? snap.customMapLocations : [];
    state.mapScopeMode = snap.mapScopeMode || "schedule";
    if (snap.currencyCode) state.currencyCode = snap.currencyCode;
    if (snap.fxRate !== undefined) state.fxRate = snap.fxRate;
    if (typeof snap.fxManualOverride === "boolean") state.fxManualOverride = snap.fxManualOverride;
    if (snap.fxSource) state.fxSource = snap.fxSource;
    if (snap.fxLastUpdated !== undefined) state.fxLastUpdated = snap.fxLastUpdated;
    if (snap.paxCount !== undefined) state.paxCount = snap.paxCount;
    if (snap.budgetMode) state.budgetMode = snap.budgetMode;
    if (typeof snap.shareHotelRoom === "boolean") state.shareHotelRoom = snap.shareHotelRoom;
    if (snap.budgetTargetJpy !== undefined) state.budgetTargetJpy = snap.budgetTargetJpy;
    if (typeof snap.taxFreeEnabled === "boolean") state.taxFreeEnabled = snap.taxFreeEnabled;
    state.selectedPassId = snap.selectedPassId;
    state.passStartDay = snap.passStartDay;
    state.customPassPrice = snap.customPassPrice;
    state.syncedLocalTransit = snap.syncedLocalTransit;
    state.syncedRailPassCost = Number(snap.syncedRailPassCost) || 0;
    state.syncedRailPassNameEn = snap.syncedRailPassNameEn || null;
    state.syncedRailPassNameJa = snap.syncedRailPassNameJa || null;
    state.prepDone = snap.prepDone && typeof snap.prepDone === "object" ? snap.prepDone : {};
    state.expandedDays = snap.expandedDays && typeof snap.expandedDays === "object" ? snap.expandedDays : { 1: true };
    state.shoppingList = snap.shoppingList || [];
    state.dataEn = snap.dataEn;
    state.dataJa = snap.dataJa;
    _lastUndoRev = -1;
    window.saveState({ immediate: true });
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "↩ Undid last change" : "↩ 直前の操作を取り消しました");
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to restore undo snapshot:", e);
  }
};

window.shouldMirrorCustomText = function() {
  const p = String((window.state && state.activePreset) || "");
  return p === "__draft__" || p.startsWith("userpreset_");
};

let _desktopSaveTimer = null;
let _localSaveTimer = null;
let _pendingLocalSave = false;
let _pendingPresetsSync = false;
let _presetsStoredCount = -1;

window.bumpStateRev = function() {
  state._rev = (Number(state._rev) || 1) + 1;
  return state._rev;
};

function notifyStorageQuotaWarning(e) {
  const isQuota = e && (e.name === "QuotaExceededError" || e.code === 22 || e.code === 1014 || /quota/i.test(String(e.message || "")));
  if (isQuota && typeof window.showToast === "function" && !window._quotaWarned) {
    window._quotaWarned = true;
    window.showToast(window.isEn()
      ? "⚠️ Browser storage limit reached — export a backup or delete old saved presets."
      : "⚠️ ブラウザ保存容量の上限に達しました。バックアップを保存するか不要なプリセットを削除してください。");
  }
}

function hasPresetsKeyInStorage() {
  try {
    return typeof localStorage !== "undefined" && localStorage.getItem(window.PRESETS_STORAGE_KEY) !== null;
  } catch (e) {
    return false;
  }
}

function writeStorageNow(syncPresets) {
  let presetsOk = false;
  const presetsArr = Array.isArray(state.savedCustomPresets) ? state.savedCustomPresets : [];
  const mustWritePresets = !!syncPresets || _presetsStoredCount !== presetsArr.length || !hasPresetsKeyInStorage();

  if (mustWritePresets) {
    try {
      localStorage.setItem(window.PRESETS_STORAGE_KEY, JSON.stringify(presetsArr));
      _presetsStoredCount = presetsArr.length;
      presetsOk = true;
    } catch (e) {
      console.warn("[JP Trip Planner] Failed to save presets to localStorage:", e);
      notifyStorageQuotaWarning(e);
      presetsOk = false;
    }
  } else {
    presetsOk = true;
  }

  try {
    if (presetsOk) {
      const primaryPayload = Object.assign({}, state);
      delete primaryPayload.savedCustomPresets;
      localStorage.setItem(window.STORAGE_KEY, JSON.stringify(primaryPayload));
    } else {
      localStorage.setItem(window.STORAGE_KEY, JSON.stringify(state));
    }
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to save state to localStorage:", e);
    notifyStorageQuotaWarning(e);
  }
}

window.flushPendingSave = function() {
  if (_localSaveTimer !== null) {
    clearTimeout(_localSaveTimer);
    _localSaveTimer = null;
  }
  if (!_pendingLocalSave) return false;
  const syncPresets = _pendingPresetsSync;
  _pendingLocalSave = false;
  _pendingPresetsSync = false;
  writeStorageNow(syncPresets);
  return true;
};

window.saveState = function(opts) {
  const o = opts || {};
  if (!o.skipRevBump) window.bumpStateRev();
  const needPresets = !!o.syncPresets || _presetsStoredCount !== (Array.isArray(state.savedCustomPresets) ? state.savedCustomPresets.length : 0);

  if (o.debounce && !o.immediate) {
    _pendingLocalSave = true;
    _pendingPresetsSync = _pendingPresetsSync || needPresets;
    if (_localSaveTimer !== null) clearTimeout(_localSaveTimer);
    _localSaveTimer = setTimeout(() => {
      _localSaveTimer = null;
      window.flushPendingSave();
    }, 150);
  } else {
    if (_localSaveTimer !== null) {
      clearTimeout(_localSaveTimer);
      _localSaveTimer = null;
    }
    const syncPresets = _pendingPresetsSync || needPresets;
    _pendingLocalSave = false;
    _pendingPresetsSync = false;
    writeStorageNow(syncPresets);
  }

  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.saveState === "function") {
    clearTimeout(_desktopSaveTimer);
    _desktopSaveTimer = setTimeout(() => {
      try {
        window.jpDesktopAPI.saveState(state);
      } catch (e) {
        console.warn("[JP Trip Planner] Desktop IPC saveState failed:", e);
      }
    }, 250);
  }
};

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("pagehide", () => window.flushPendingSave());
  window.addEventListener("beforeunload", () => window.flushPendingSave());
}
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") window.flushPendingSave();
  });
}

window.formatPresetLabel = function(descriptor, startDate, dayCnt, isJa) {
  const rawName = String(descriptor == null ? "" : descriptor).trim() || (isJa ? "カスタム日本旅行" : "Custom Japan Route");
  const actualDays = Math.max(1, parseInt(dayCnt, 10) || 1);
  const sInfo = window.getSeasonInfoFromDate(startDate || "");
  const seasonTag = isJa ? `[${sInfo.titlePrefixJa}]` : `[${sInfo.titlePrefixEn}]`;
  const daysTag = isJa ? `(${actualDays}日間)` : `(${actualDays} days)`;
  return `${seasonTag} ${rawName} ${daysTag}`;
};

window.ensureSeededUserPresets = function() {
  if (!Array.isArray(state.savedCustomPresets)) state.savedCustomPresets = [];
  if (!Array.isArray(state._seededPresetIds)) state._seededPresetIds = [];
  let migrated = false;

  if (!state._seededPresetIds.includes("userpreset_feb2027_16d") && typeof window.buildUserFeb2027Preset === "function") {
    if (!state.savedCustomPresets.some(p => p.id === "userpreset_feb2027_16d")) {
      const feb = window.buildUserFeb2027Preset();
      if (typeof window.normalizeTripDataset === "function") {
        feb.dataEn = window.normalizeTripDataset(feb.dataEn);
        feb.dataJa = window.normalizeTripDataset(feb.dataJa);
      }
      state.savedCustomPresets.unshift(feb);
    }
    state._seededPresetIds.push("userpreset_feb2027_16d");
    migrated = true;
  }

  if (!state._seededPresetIds.includes("userpreset_kyushu_unique_feb2027_v2") && typeof window.buildUserKyushuFeb2027Preset === "function") {
    const freshKyushu = window.buildUserKyushuFeb2027Preset();
    if (typeof window.normalizeTripDataset === "function") {
      freshKyushu.dataEn = window.normalizeTripDataset(freshKyushu.dataEn);
      freshKyushu.dataJa = window.normalizeTripDataset(freshKyushu.dataJa);
    }
    const existingIdx = state.savedCustomPresets.findIndex(p => p.id === "userpreset_kyushu_unique_feb2027_v2");
    if (existingIdx >= 0) state.savedCustomPresets[existingIdx] = freshKyushu;
    else state.savedCustomPresets.unshift(freshKyushu);
    state._seededPresetIds.push("userpreset_kyushu_unique_feb2027_v2");
    migrated = true;
  }
  return migrated;
};

window.applyStateFromParsed = function(parsed) {
  const clean = window.normalizeAppState(parsed, window.CURRENCY_META);
  if (!clean) return false;
  Object.assign(state, clean);
  window.bumpStateRev();
  const migrated = window.ensureSeededUserPresets();
  if (migrated && typeof window.saveState === "function") {
    window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
  }
  document.documentElement.lang = state.lang === "ja" ? "ja" : "en";
  document.body.classList.toggle("dark-mode", !!state.darkMode);
  document.body.classList.toggle("hero-peek", !!state.heroPeek);
  return true;
};

window.loadStateSync = function() {
  try {
    const saved = localStorage.getItem(window.STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      let loadedFromPresetsKey = false;
      try {
        const rawPresets = localStorage.getItem(window.PRESETS_STORAGE_KEY);
        if (rawPresets !== null) {
          const parsedPresets = JSON.parse(rawPresets);
          if (Array.isArray(parsedPresets)) {
            parsed.savedCustomPresets = parsedPresets;
            loadedFromPresetsKey = true;
          }
        }
      } catch (pe) {
        console.warn("[JP Trip Planner] Failed to parse presets key, falling back to primary state:", pe);
      }
      const hadLegacyPresetsInPrimary = Array.isArray(parsed && parsed.savedCustomPresets) && !loadedFromPresetsKey;
      if (window.applyStateFromParsed(parsed)) {
        if (hadLegacyPresetsInPrimary || !loadedFromPresetsKey) {
          window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
        }
        return true;
      }
    }
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to load saved localStorage state:", e);
  }
  window.ensureSeededUserPresets();
  window.loadTripPreset("tohoku22", { silent: true, skipUndo: true });
  return false;
};

window.setLanguage = function(lang) {
  state.lang = lang === "ja" ? "ja" : "en";
  state.activeRegionKey = "ALL";
  state.activeFoodKey = "ALL";
  state.activeAccessKey = "ALL";
  state.activeGuideKey = "ALL";
  document.documentElement.lang = state.lang;
  window.saveState({ immediate: true });
  window.refreshActiveViews();
  window.showToast(state.lang === "en" ? "🌐 Switched language to English" : "🇯🇵 表示言語を日本語に切り替えました");
};

window.toggleDarkMode = function() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle("dark-mode", state.darkMode);
  window.saveState();
  window.renderStaticChrome();
};

window.toggleHeroPeek = function() {
  state.heroPeek = !state.heroPeek;
  document.body.classList.toggle("hero-peek", state.heroPeek);
  window.saveState();
  window.renderStaticChrome();
};

window.switchTab = function(tabId, btnEl, opts) {
  state.activeTab = tabId;
  if (typeof window.closeNavMoreMenu === "function") {
    window.closeNavMoreMenu();
  }
  if (typeof window.flushDirtyTab === "function") {
    window.flushDirtyTab(tabId);
  }
  document.querySelectorAll(".tab-pane").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
  const target = document.getElementById("tab-" + tabId);
  if (target) target.classList.add("active");
  let activeBtn = btnEl;
  if (btnEl) {
    btnEl.classList.add("active");
  } else {
    const matchBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    if (matchBtn) {
      matchBtn.classList.add("active");
      activeBtn = matchBtn;
    }
  }
  const tabList = typeof document !== "undefined" ? document.getElementById("navTabList") : null;
  if (activeBtn && tabList && (Number(tabList.scrollWidth) || 0) > (Number(tabList.clientWidth) || 0) + 2) {
    const btnLeft = Number(activeBtn.offsetLeft) || 0;
    const btnW = Number(activeBtn.offsetWidth) || 0;
    const cw = Number(tabList.clientWidth) || 0;
    const sl = Number(tabList.scrollLeft) || 0;
    let nextLeft = null;
    if (btnLeft < sl + 16) nextLeft = Math.max(0, btnLeft - 16);
    else if (btnLeft + btnW > sl + cw - 16) nextLeft = Math.max(0, btnLeft + btnW - cw + 16);
    if (nextLeft !== null) {
      if (typeof tabList.scrollTo === "function") tabList.scrollTo({ left: nextLeft, behavior: "smooth" });
      else tabList.scrollLeft = nextLeft;
    }
  }
  if (!(opts && opts.skipScroll) && typeof window.scrollTo === "function" && (window.scrollY || 0) > 220) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (!(opts && opts.skipSave)) {
    window.saveState({ skipRevBump: true, debounce: true });
  }
};

window.switchTabById = function(tabId) {
  window.switchTab(tabId, null);
  window.scrollTo({ top: 180, behavior: "smooth" });
};

window.jumpToRegionSchedule = function(regKey) {
  let targetKey = regKey || "ALL";
  if (targetKey && targetKey !== "ALL" && !String(targetKey).startsWith("PREF:") && typeof window.getPrimaryPrefectureForDay === "function") {
    const pref = window.getPrimaryPrefectureForDay({ region: targetKey, route: "", title: "", hotel: "", highlights: [] });
    if (pref && pref.id) targetKey = `PREF:${pref.id}`;
  }
  state.activeRegionKey = targetKey;
  window.switchTabById("itinerary");
  window.renderItineraryCards();
};

window.updateCurrencyCode = function(code) {
  const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || window.CURRENCY_META.SGD;
  state.currencyCode = code;
  state.fxManualOverride = false;
  const cachedEntry = typeof window.getCachedFxEntry === "function" ? window.getCachedFxEntry() : null;
  const cachedRate = cachedEntry && cachedEntry.rates && typeof cachedEntry.rates[code] === "number"
    ? cachedEntry.rates[code]
    : null;
  if (cachedRate !== null) {
    state.fxRate = cachedRate;
    state.fxLastUpdated = cachedEntry.fetchedAt || null;
    state.fxSource = "cached";
  } else {
    state.fxRate = meta.defaultRate;
    state.fxLastUpdated = null;
    state.fxSource = "default";
  }
  const fxInp = document.getElementById("fxRateInput");
  if (fxInp) fxInp.value = state.fxRate;
  window.saveState();
  window.refreshActiveViews();
  window.showToast(window.isEn()
    ? `💱 Switched currency to ${code} (1 ${code} = ¥${state.fxRate})`
    : `💱 通貨を ${code}（1 ${code} = ${state.fxRate}円）に切り替えました`);
  if (typeof window.applyFxRateForCurrency === "function") {
    Promise.resolve(window.applyFxRateForCurrency(code, { silent: true })).catch(e => {
      console.warn("[JP Trip Planner] Currency switch FX fetch error:", e);
    });
  }
};

window.handleFxKeydown = function(e) {
  if (e.key === "-" || e.key === "+" || e.key === "e" || e.key === "E") e.preventDefault();
};

window.refreshActiveViews = function() {
  if (typeof window.renderActiveViews === "function") window.renderActiveViews();
  else if (typeof window.renderAll === "function") window.renderAll();
};

window.handleFxInput = function(el, isBlurOrChange) {
  if (!el) return;
  let cleaned = String(el.value || "").replace(/-/g, "").replace(/[^0-9.]/g, "");
  const firstDot = cleaned.indexOf(".");
  if (firstDot !== -1) {
    cleaned = cleaned.slice(0, firstDot) + "." + cleaned.slice(firstDot + 1).replace(/\./g, "").slice(0, 2);
  }
  if (cleaned === "" || cleaned === ".") {
    if (isBlurOrChange) {
      const code = state.currencyCode || "SGD";
      const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || { defaultRate: 122 };
      const fallback = Number(meta.defaultRate) || 122;
      el.value = String(fallback);
      state.fxRate = fallback;
      state.fxManualOverride = false;
      state.fxSource = "default";
      window.saveState();
      window.refreshActiveViews();
      window.showToast(window.isEn()
        ? `💱 Restored default FX rate (1 ${code} = ¥${fallback})`
        : `💱 基準為替レートに復元しました（1 ${code} = ${fallback}円）`);
    } else {
      el.value = cleaned;
    }
    return;
  }
  let num = parseFloat(cleaned);
  if (isNaN(num) || num < 0) num = 0;
  if (num === 0 && isBlurOrChange) {
    const code = state.currencyCode || "SGD";
    const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || { defaultRate: 122 };
    const fallback = Number(meta.defaultRate) || 122;
    el.value = String(fallback);
    state.fxRate = fallback;
    state.fxManualOverride = false;
    state.fxSource = "default";
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn()
      ? `💱 FX rate must be > 0 — restored default (1 ${code} = ¥${fallback})`
      : `💱 為替レートは0より大きい値が必要です（基準値 ${fallback}円に復元）`);
    return;
  }
  if (num > 9999) {
    num = 9999;
    cleaned = "9999";
  }
  if (el.value !== cleaned) el.value = cleaned;
  state.fxRate = num;
  state.fxManualOverride = true;
  state.fxSource = "manual";
  window.saveState({ debounce: true });
  window.refreshActiveViews();
};

window.handlePaxKeydown = function(e) {
  const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Home", "End"];
  if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
  if (!/^[0-9]$/.test(e.key)) e.preventDefault();
};

window.handlePaxInput = function(el, isBlurOrChange) {
  if (!el) return;
  const rawStr = String(el.value || "").trim();
  if (rawStr.startsWith("-")) {
    el.value = "1";
    state.paxCount = 1;
    window.saveState();
    window.refreshActiveViews();
    return;
  }
  const digitsOnly = rawStr.replace(/[^0-9]/g, "");
  if (digitsOnly === "") {
    if (isBlurOrChange) {
      el.value = "1";
      state.paxCount = 1;
      window.saveState();
      window.refreshActiveViews();
    } else {
      el.value = "";
    }
    return;
  }
  let n = parseInt(digitsOnly, 10);
  if (isNaN(n) || n <= 0) n = 1;
  if (n > 99) n = 99;
  el.value = String(n);
  state.paxCount = n;
  window.saveState({ debounce: true });
  window.refreshActiveViews();
};

window.debouncedUpdateCustomTitle = window.debounce(function(val) {
  const clean = String(val == null ? "" : val).trim();
  if (window.isEn()) state.customTitleEn = clean;
  else state.customTitleJa = clean;
  const daysLen = ((window.curData() && window.curData().days) || []).length;
  document.title = window.formatPresetLabel(clean, state.startDate, daysLen, !window.isEn());
  window.saveState({ debounce: true });
}, 180);

window.normalizeHeroTitleOnBlur = function(el) {
  if (!el) return;
  const clean = String(el.value == null ? "" : el.value).trim();
  if (el.value !== clean) el.value = clean;
  if (window.isEn()) state.customTitleEn = clean;
  else state.customTitleJa = clean;
  window.autoResizeHeroTitle(el);
  window.saveState();
  window.renderStaticChrome();
};

window.debouncedUpdateCustomSubtitle = window.debounce(function(val) {
  if (window.isEn()) state.customSubtitleEn = val;
  else state.customSubtitleJa = val;
  window.saveState({ debounce: true });
  if (typeof window.renderStaticChrome === "function") window.renderStaticChrome();
}, 180);

window.updateTripDates = function(newStartStr, newEndStr, opts) {
  const options = opts || {};
  const daysEn = state.dataEn.days || [];
  const daysJa = state.dataJa.days || [];

  // Allow blanking start date cleanly -> falls back to Spring Sakura backdrop
  const startInp = document.getElementById("tripStartDate");
  if (newStartStr === "" || (newStartStr === null && startInp && startInp.value === "" && !newEndStr)) {
    state.startDate = "";
    state.endDate = "";
    window.applySeasonThemeFromStartDate();
    window.saveState();
    window.refreshActiveViews();
    return;
  }

  const prevStartDt = window.parseDateLocal(state.startDate || (daysEn[0] && daysEn[0].date) || "2026-10-21");
  const startStr = newStartStr || state.startDate || (daysEn[0] && daysEn[0].date) || "2026-10-21";
  const startDt = window.parseDateLocal(startStr) || new Date(2026, 9, 21);

  let targetDayCount = daysEn.length || 1;
  if (newEndStr) {
    const endDt = window.parseDateLocal(newEndStr);
    if (endDt) {
      const diffDays = Math.round((endDt - startDt) / (1000 * 60 * 60 * 24)) + 1;
      if (diffDays >= 1 && diffDays <= 60) {
        targetDayCount = diffDays;
      } else if (diffDays > 60) {
        window.showToast(window.isEn() ? "⚠️ Trips are capped at 60 days — adjusted End Date" : "⚠️ 旅程は最大60日間までです（終了日を自動調整しました）");
        targetDayCount = 60;
      } else if (diffDays < 1) {
        window.showToast(window.isEn()
          ? "⚠️ End Date cannot be earlier than Start Date — keeping current dates"
          : "⚠️ 終了日は出発日以降に設定してください（現在の日程を保持しました）");
        const endInp = document.getElementById("tripEndDate");
        if (endInp) endInp.value = state.endDate || "";
        return;
      }
    }
  }

  if (newEndStr && targetDayCount < daysEn.length && !options.forceShrink && !options.skipConfirm) {
    const removed = daysEn.slice(targetDayCount);
    const hasUserData = removed.some(d =>
      (Number(d.stay) || 0) > 0 || (Number(d.travelBase) || 0) > 0 || (Number(d.fun) || 0) > 0 ||
      (Array.isArray(d.legs) && d.legs.length > 0) || (Array.isArray(d.timeSlots) && d.timeSlots.length > 0)
    );
    if (hasUserData && typeof window.showConfirmModal === "function") {
      const en = window.isEn();
      const endInp = document.getElementById("tripEndDate");
      if (endInp) endInp.value = state.endDate || "";
      window.showConfirmModal(
        en ? `Shorten trip from ${daysEn.length} to ${targetDayCount} days?` : `旅程を ${daysEn.length}日間 → ${targetDayCount}日間に短縮しますか？`,
        en
          ? `This will remove ${removed.length} day${removed.length > 1 ? "s" : ""} containing planned activities or budget entries (you can Undo afterward).`
          : `予定や予算が入力された ${removed.length}日分 が削除されます（後から「元に戻す」で復元可能です）。`,
        function() {
          window.updateTripDates(newStartStr, newEndStr, Object.assign({}, options, { forceShrink: true }));
        },
        en ? "Shorten Trip" : "短縮する"
      );
      return;
    }
  }

  if (!options.skipUndo && targetDayCount !== daysEn.length) {
    window.pushUndoSnapshot("Resize dates");
  }

  const deltaDays = (newStartStr && prevStartDt)
    ? Math.round((startDt - prevStartDt) / (1000 * 60 * 60 * 24))
    : 0;
  const resized = window.resizeTripDays(state.dataEn, state.dataJa, {
    targetDayCount,
    startStr: window.formatDateYMD(startDt),
    isDraft: state.activePreset === "__draft__",
    allowShrink: !!newEndStr,
    deltaDays
  });

  if (resized.shrunk) {
    state.passStartDay = Math.max(1, Math.min(targetDayCount, parseInt(state.passStartDay, 10) || 1));
    if (state.expandedDays && typeof state.expandedDays === "object") {
      Object.keys(state.expandedDays).forEach(k => {
        if (Number(k) > targetDayCount) delete state.expandedDays[k];
      });
    }
  }

  state.startDate = resized.startDate;
  state.endDate = resized.endDate;

  if (typeof window.ensureAllDaysHaveTimeSlots === "function") {
    window.ensureAllDaysHaveTimeSlots();
  }
  window.applySeasonThemeFromStartDate();
  window.saveState();
  if (!options.skipRender) window.refreshActiveViews();
};
