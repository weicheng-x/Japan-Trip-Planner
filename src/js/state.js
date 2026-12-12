// Application State, Persistence, Undo Snapshot & Date Resizer

window.STORAGE_KEY = "jpTripPlanner_v5_state";

window.state = {
  version: 5,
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

window.pushUndoSnapshot = function(label) {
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
    _undoStack.push(snap);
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
    window.saveState();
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
window.bumpStateRev = function() {
  state._rev = (Number(state._rev) || 1) + 1;
  return state._rev;
};

window.saveState = function(opts) {
  if (!(opts && opts.skipRevBump)) window.bumpStateRev();
  try {
    localStorage.setItem(window.STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to save state to localStorage:", e);
    const isQuota = e && (e.name === "QuotaExceededError" || e.code === 22 || e.code === 1014 || /quota/i.test(String(e.message || "")));
    if (isQuota && typeof window.showToast === "function" && !window._quotaWarned) {
      window._quotaWarned = true;
      window.showToast(window.isEn()
        ? "⚠️ Browser storage limit reached — export a backup or delete old saved presets."
        : "⚠️ ブラウザ保存容量の上限に達しました。バックアップを保存するか不要なプリセットを削除してください。");
    }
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

window.formatPresetLabel = function(descriptor, startDate, dayCnt, isJa) {
  const rawName = String(descriptor == null ? "" : descriptor).trim() || (isJa ? "カスタム日本旅行" : "Custom Japan Route");
  const actualDays = Math.max(1, parseInt(dayCnt, 10) || 1);
  const sInfo = window.getSeasonInfoFromDate(startDate || "");
  const seasonTag = isJa ? `[${sInfo.titlePrefixJa}]` : `[${sInfo.titlePrefixEn}]`;
  const daysTag = isJa ? `(${actualDays}日間)` : `(${actualDays} days)`;
  return `${seasonTag} ${rawName} ${daysTag}`;
};

function isLegacyExtremePointsKyushu(obj) {
  if (!obj || typeof obj !== "object") return false;
  const titleText = `${obj.labelEn || ""} ${obj.customTitleEn || ""} ${obj.customSubtitleEn || ""}`;
  if (/kyushu experiences.*extreme points/i.test(titleText)) return true;
  const days = (obj.dataEn && Array.isArray(obj.dataEn.days)) ? obj.dataEn.days : [];
  return days.some(d => /kozakibana|cape sata|神崎鼻|佐多岬/i.test(`${(d && d.routeJp) || ""} ${(d && d.routeEn) || ""} ${(d && d.tip) || ""}`));
}

window.ensureSeededUserPresets = function() {
  if (!Array.isArray(state.savedCustomPresets)) state.savedCustomPresets = [];
  let migrated = false;
  if (!state._seededFeb2027 && typeof window.buildUserFeb2027Preset === "function") {
    if (!state.savedCustomPresets.some(p => p.id === "userpreset_feb2027_16d")) {
      state.savedCustomPresets.unshift(window.buildUserFeb2027Preset());
    }
    state._seededFeb2027 = true;
    migrated = true;
  }
  const KYUSHU_SEED_REV = 5;
  if ((!state._seededKyushuFeb2027 || (Number(state._seededKyushuRev) || 0) < KYUSHU_SEED_REV) && typeof window.buildUserKyushuFeb2027Preset === "function") {
    const freshKyushu = window.buildUserKyushuFeb2027Preset();
    const existingIdx = state.savedCustomPresets.findIndex(p => p.id === "userpreset_kyushu_unique_feb2027_v2");
    if (existingIdx >= 0) {
      state.savedCustomPresets[existingIdx] = freshKyushu;
    } else {
      state.savedCustomPresets.unshift(freshKyushu);
    }
    state.savedCustomPresets = state.savedCustomPresets.filter(p =>
      p.id === "userpreset_kyushu_unique_feb2027_v2" || !isLegacyExtremePointsKyushu(p)
    );
    const activeIsLegacyKyushu = state.activePreset === "userpreset_kyushu_unique_feb2027_v2" || isLegacyExtremePointsKyushu(state);
    if (activeIsLegacyKyushu) {
      state.activePreset = freshKyushu.id;
      state.startDate = freshKyushu.startDate;
      state.endDate = freshKyushu.endDate;
      state.customTitleEn = typeof window.sanitizeTripDescriptor === "function" ? window.sanitizeTripDescriptor(freshKyushu.customTitleEn) : freshKyushu.customTitleEn;
      state.customTitleJa = typeof window.sanitizeTripDescriptor === "function" ? window.sanitizeTripDescriptor(freshKyushu.customTitleJa) : freshKyushu.customTitleJa;
      state.customSubtitleEn = freshKyushu.customSubtitleEn;
      state.customSubtitleJa = freshKyushu.customSubtitleJa;
      state.currencyCode = freshKyushu.currencyCode;
      state.fxRate = freshKyushu.fxRate;
      state.paxCount = freshKyushu.paxCount;
      state.budgetMode = freshKyushu.budgetMode;
      state.shareHotelRoom = freshKyushu.shareHotelRoom;
      state.budgetTargetJpy = freshKyushu.budgetTargetJpy;
      state.taxFreeEnabled = freshKyushu.taxFreeEnabled;
      state.selectedPassId = freshKyushu.selectedPassId;
      state.passStartDay = freshKyushu.passStartDay;
      state.customPassPrice = freshKyushu.customPassPrice;
      state.syncedLocalTransit = freshKyushu.syncedLocalTransit;
      state.syncedRailPassCost = freshKyushu.syncedRailPassCost;
      state.syncedRailPassNameEn = freshKyushu.syncedRailPassNameEn;
      state.syncedRailPassNameJa = freshKyushu.syncedRailPassNameJa;
      state.prepDone = JSON.parse(JSON.stringify(freshKyushu.prepDone || {}));
      state.customMapLocations = [];
      state.mapScopeMode = "schedule";
      state.shoppingList = JSON.parse(JSON.stringify(freshKyushu.shoppingList || []));
      state.dataEn = JSON.parse(JSON.stringify(freshKyushu.dataEn));
      state.dataJa = JSON.parse(JSON.stringify(freshKyushu.dataJa));
      state.activeRegionKey = "ALL";
      state.activeFoodKey = "ALL";
      state.activeAccessKey = "ALL";
      state.activeGuideKey = "ALL";
      state.focusedPrefId = null;
      state.selectedMapStopId = null;
    }
    state._seededKyushuFeb2027 = true;
    state._seededKyushuRev = KYUSHU_SEED_REV;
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
    window.saveState({ skipRevBump: true });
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
      if (window.applyStateFromParsed(parsed)) return true;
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
  window.saveState();
  window.renderAll();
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
    window.saveState({ skipRevBump: true });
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
    Promise.resolve(window.applyFxRateForCurrency(code, { silent: true })).catch(() => {});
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
  window.saveState();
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
  window.saveState();
  window.refreshActiveViews();
};

window.debouncedUpdateCustomTitle = window.debounce(function(val) {
  const clean = String(val == null ? "" : val).trim();
  if (window.isEn()) state.customTitleEn = clean;
  else state.customTitleJa = clean;
  const daysLen = ((window.curData() && window.curData().days) || []).length;
  document.title = window.formatPresetLabel(clean, state.startDate, daysLen, !window.isEn());
  window.saveState();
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
  window.saveState();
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

  while (daysEn.length < targetDayCount) {
    const nextNum = daysEn.length + 1;
    const isDepartureDayObj = (d) => d && (Number(d.stay) === 0 || /departure|airport|帰国|出発/i.test(String(d.hotel || "")));
    const refEn = [...daysEn].reverse().find(d => !isDepartureDayObj(d)) || daysEn[daysEn.length - 1] || { region: "Tokyo", hotel: "Tokyo Hotel", stay: 0 };
    const refJa = [...daysJa].reverse().find(d => !isDepartureDayObj(d)) || daysJa[daysJa.length - 1] || { region: "東京", hotel: "東京ホテル", stay: 0 };
    const isCleanBlank = state.activePreset === "__draft__" && daysEn.every(d => (Number(d.stay) || 0) === 0 && (Number(d.fun) || 0) === 0);

    daysEn.push(window.createTripDay({
      day: nextNum, dow: "Mon", date: startStr,
      region: refEn.region || "Tokyo",
      routeJp: `Day ${nextNum}: ${refEn.region || "Tokyo"} Exploration & Sightseeing`,
      routeEn: "Custom Japan sightseeing, local dining & transit",
      stay: isCleanBlank ? 0 : (Number(refEn.stay) || 12000),
      travelBase: isCleanBlank ? 0 : 1500,
      fun: isCleanBlank ? 0 : 8000,
      hotel: refEn.hotel || "Tokyo Hotel",
      hotelUrl: refEn.hotelUrl || "",
      jrOnly: isCleanBlank ? 0 : 1500,
      totalAllLegs: isCleanBlank ? 0 : 1500,
      legs: isCleanBlank ? [] : ["Local JR / Subway transit (¥1,500)"],
      tip: "Click any field to customize this day's route, hotel, or costs.",
      timeSlots: isCleanBlank ? [] : undefined
    }));
    daysJa.push(window.createTripDay({
      day: nextNum, dow: "月", date: startStr,
      region: refJa.region || "東京",
      routeJp: `Day ${nextNum}：${refJa.region || "東京"} 観光・散策`,
      routeEn: "自由散策・ご当地グルメ・現地移動",
      stay: isCleanBlank ? 0 : (Number(refJa.stay) || 12000),
      travelBase: isCleanBlank ? 0 : 1500,
      fun: isCleanBlank ? 0 : 8000,
      hotel: refJa.hotel || "ホテル拠点",
      hotelUrl: refJa.hotelUrl || "",
      jrOnly: isCleanBlank ? 0 : 1500,
      totalAllLegs: isCleanBlank ? 0 : 1500,
      legs: isCleanBlank ? [] : ["JR・地下鉄・現地移動（¥1,500）"],
      tip: "日程・ホテル・予算を自由にカスタマイズできます。",
      timeSlots: isCleanBlank ? [] : undefined
    }));
  }
  if (newEndStr && daysEn.length > targetDayCount) {
    daysEn.length = targetDayCount;
    daysJa.length = targetDayCount;
    state.passStartDay = Math.max(1, Math.min(targetDayCount, parseInt(state.passStartDay, 10) || 1));
    if (state.expandedDays && typeof state.expandedDays === "object") {
      Object.keys(state.expandedDays).forEach(k => {
        if (Number(k) > targetDayCount) delete state.expandedDays[k];
      });
    }
  }

  const range = window.reindexDayDates(daysEn, daysJa, window.formatDateYMD(startDt));

  if (newStartStr && prevStartDt) {
    const deltaDays = Math.round((startDt - prevStartDt) / (1000 * 60 * 60 * 24));
    if (deltaDays !== 0) {
      [state.dataEn.hotels || [], state.dataJa.hotels || []].forEach(hList => {
        hList.forEach(h => {
          h.checkIn = window.shiftDateStringPreservingNote(h.checkIn, deltaDays);
          h.checkOut = window.shiftDateStringPreservingNote(h.checkOut, deltaDays);
        });
      });
    }
  }

  state.startDate = range.startDate;
  state.endDate = range.endDate;

  if (typeof window.ensureAllDaysHaveTimeSlots === "function") {
    window.ensureAllDaysHaveTimeSlots();
  }
  window.applySeasonThemeFromStartDate();
  window.saveState();
  if (!options.skipRender) window.refreshActiveViews();
};
