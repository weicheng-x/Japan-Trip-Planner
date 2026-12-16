// Main App Controller, Active-Tab Dirty Rendering Dispatcher & Boot Initialization

(function() {
  const TAB_RENDERERS = {
    overview: () => window.renderOverviewTab && window.renderOverviewTab(),
    itinerary: () => window.renderItineraryCards && window.renderItineraryCards(),
    hotels: () => window.renderHotelsTab && window.renderHotelsTab(),
    budget: () => window.renderBudgetTable && window.renderBudgetTable(),
    rail: () => window.renderRailTable && window.renderRailTable(),
    gourmet: () => window.renderGourmet && window.renderGourmet(),
    access: () => window.renderAccessTable && window.renderAccessTable(),
    guides: () => window.renderGuidesTable && window.renderGuidesTable(),
    shopping: () => window.renderShoppingTab && window.renderShoppingTab()
  };

  window._dirtyTabs = new Set();

  window.renderTabById = function(tabId) {
    const fn = TAB_RENDERERS[tabId];
    if (fn) {
      window._dirtyTabs.delete(tabId);
      fn();
    }
  };

  window.flushDirtyTab = function(tabId) {
    if (window._dirtyTabs && window._dirtyTabs.has(tabId)) {
      window.renderTabById(tabId);
    }
  };

  // Fast active-tab render: updates chrome, trip estimate & current visible tab now; defers hidden tabs until clicked
  window.renderActiveViews = function(alsoTabs) {
    window.renderStaticChrome();
    window.renderTripEstimate();
    const curTab = (window.state && state.activeTab) || "overview";
    const eagerSet = new Set([curTab].concat(Array.isArray(alsoTabs) ? alsoTabs : []));
    Object.keys(TAB_RENDERERS).forEach(t => {
      if (eagerSet.has(t)) {
        window.renderTabById(t);
      } else {
        window._dirtyTabs.add(t);
      }
    });
  };

  const affectedTabs = {
    financial: ["budget", "hotels", "itinerary", "rail", "shopping"],
    slots: ["overview", "itinerary", "hotels", "gourmet", "access", "guides"]
  };

  window.refreshAfterEdit = function(kind, keepFocus = false) {
    const affected = affectedTabs[kind];
    for (const tab of affected) if (tab !== state.activeTab) window._dirtyTabs.add(tab);
    if (kind === "financial") {
      window.renderStaticChrome();
      window.renderTripEstimate();
    }
    if (!keepFocus && affected.includes(state.activeTab)) window.renderTabById(state.activeTab);
  };

  window.renderAll = function() {
    if (window._dirtyTabs) window._dirtyTabs.clear();
    window.renderStaticChrome();
    window.renderTripEstimate();
    window.renderOverviewTab();
    window.renderItineraryCards();
    window.renderHotelsTab();
    window.renderShoppingTab();
    window.renderBudgetTable();
    window.renderRailTable();
    window.renderGourmet();
    window.renderAccessTable();
    window.renderGuidesTable();
  };

  let printView;
  window.preparePrint = function() {
    if (printView) return;
    const keys = ["activeRegionKey", "activeFoodKey", "activeGuideKey", "activeAccessKey", "selectedScheduleDay", "scheduleViewMode"];
    const search = document.getElementById("itinerarySearch");
    printView = { fields: Object.fromEntries(keys.map(key => [key, state[key]])), search: search?.value };
    window.clearItinerarySearch();
    state.activeRegionKey = state.activeFoodKey = state.activeGuideKey = state.activeAccessKey = "ALL";
    state.scheduleViewMode = "timeline";
    window.tripTools.printing(true);
    try { window.renderAll(); }
    finally {
      window.tripTools.printing(false);
      Object.assign(state, printView.fields);
      if (search) search.value = printView.search || "";
    }
  };
  window.finishPrint = function() {
    if (!printView) return;
    printView = null;
    window.renderActiveViews();
  };
  window.addEventListener?.("beforeprint", window.preparePrint);
  window.addEventListener?.("afterprint", window.finishPrint);
})();

(async function bootPlanner() {
  const hideLoadingOverlay = () => {
    if (typeof document === "undefined") return;
    const ov = document.getElementById("appLoadingOverlay");
    if (!ov) return;
    if (ov.style) {
      ov.style.opacity = "0";
      ov.style.pointerEvents = "none";
    }
    setTimeout(() => {
      if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    }, 240);
  };

  try {
    try {
      if (!localStorage.getItem(window.STORAGE_KEY) && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        state.animationsPaused = true;
      }
    } catch (e) {
      console.warn("[JP Trip Planner] Reduced-motion check failed:", e);
    }

    let diskState;
    try {
      if (window.jpDesktopAPI?.loadState) diskState = await window.jpDesktopAPI.loadState();
    } catch (error) {
      console.warn("[JP Trip Planner] Desktop state load failed:", error);
    }
    window.loadStateSync(diskState);

    if (state.activeTab) {
      window.switchTab(state.activeTab, null, { skipSave: true });
    }

    window.ensureAllDaysHaveTimeSlots();
    window.renderActiveViews();
    if (typeof window.initLiveFxOnStartup === "function") {
      window.initLiveFxOnStartup();
    }
  } finally {
    hideLoadingOverlay();
  }
})();
