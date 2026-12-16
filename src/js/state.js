// Application state, navigation and date resizing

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
  cleanBlank: null,
  emptySlots: null,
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
  darkMode: true,
  animationsPaused: true,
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
  syncedPass: null,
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

window.clearItinerarySearch = function() {
  const search = document.getElementById("itinerarySearch");
  if (search) search.value = "";
};

window.shouldMirrorCustomText = function() {
  const p = String((window.state && state.activePreset) || "");
  return p === "__draft__" || p.startsWith("userpreset_");
};

window.formatPresetLabel = function(descriptor, startDate, dayCnt, isJa) {
  const rawName = String(descriptor == null ? "" : descriptor).trim() || (isJa ? "カスタム日本旅行" : "Custom Japan Route");
  const actualDays = Math.max(1, parseInt(dayCnt, 10) || 1);
  const sInfo = window.getSeasonInfoFromDate(startDate || "");
  const seasonTag = isJa ? `[${sInfo.titlePrefixJa}]` : `[${sInfo.titlePrefixEn}]`;
  const daysTag = isJa ? `(${actualDays}日間)` : `(${actualDays} days)`;
  return `${seasonTag} ${rawName} ${daysTag}`;
};

window.setLanguage = function(lang) {
  state.lang = lang === "ja" ? "ja" : "en";
  state.activeRegionKey = "ALL";
  state.activeFoodKey = "ALL";
  state.activeAccessKey = "ALL";
  state.activeGuideKey = "ALL";
  window.clearItinerarySearch();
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
  window.updatePlannerView();
  window.mountPlannerMap();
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
  if (!(opts && opts.skipScroll) && typeof window.scrollTo === "function" && (window.scrollY || 0) > 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (!(opts && opts.skipSave)) {
    window.saveState({ skipRevBump: true, debounce: true });
  }
};

window.switchTabById = function(tabId) {
  window.switchTab(tabId, null);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.jumpToRegionSchedule = function(regKey) {
  let targetKey = regKey || "ALL";
  if (targetKey && targetKey !== "ALL" && !String(targetKey).startsWith("PREF:") && typeof window.getPrimaryPrefectureForDay === "function") {
    const pref = window.getPrimaryPrefectureForDay({ region: targetKey, route: "", title: "", hotel: "", highlights: [] });
    if (pref && pref.id) targetKey = `PREF:${pref.id}`;
  }
  state.scheduleViewMode = "timeline";
  state.activeRegionKey = targetKey;
  window.clearItinerarySearch();
  window._dirtyTabs.add("itinerary");
  window.switchTabById("itinerary");
};

window.updateTripDates = function(newStartStr, newEndStr, opts) {
  const options = opts || {};
  const daysEn = state.dataEn.days || [];
  const daysJa = state.dataJa.days || [];

  // Allow blanking start date cleanly -> falls back to Spring Sakura backdrop
  const startInp = document.getElementById("tripStartDate");
  if (!options.keepUndated && (newStartStr === "" || (newStartStr === null && startInp && startInp.value === "" && !newEndStr))) {
    window.resizeTripDays(state.dataEn, state.dataJa, {targetDayCount: daysEn.length, startStr: ""});
    state.startDate = "";
    state.endDate = "";
    window.applySeasonThemeFromStartDate();
    window.saveState();
    window.refreshActiveViews();
    return;
  }

  // End is derived from the start date and the number of days. A cleared
  // focused input would otherwise be skipped by renderStaticChrome.
  if (newStartStr === null && newEndStr === "" && state.startDate) {
    const endInput = document.getElementById("tripEndDate");
    if (endInput) endInput.value = state.endDate || "";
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
    startStr: options.keepUndated ? "" : window.formatDateYMD(startDt),
    isDraft: state.activePreset === "__draft__",
    cleanBlank: state.cleanBlank, emptySlots: state.emptySlots,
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
  const endInput = document.getElementById("tripEndDate");
  if (newEndStr && endInput) endInput.value = state.endDate || "";
  window.refreshAfterDayStructureChange();

  if (typeof window.ensureAllDaysHaveTimeSlots === "function") {
    window.ensureAllDaysHaveTimeSlots();
  }
  window.applySeasonThemeFromStartDate();
  window.saveState();
  if (!options.skipRender) window.refreshActiveViews();
};
