// Centralized Delegated Event Dispatcher (Click & Change via data-action / data-change-action)

(function() {
  const _clickActions = new Map();
  const _changeActions = new Map();

  window.registerDelegatedClick = function(actionName, handler) {
    if (actionName && typeof handler === "function") _clickActions.set(actionName, handler);
  };

  window.registerDelegatedChange = function(actionName, handler) {
    if (actionName && typeof handler === "function") _changeActions.set(actionName, handler);
  };

  window.registerDelegatedEvents = function(_scopeId, spec) {
    if (!spec || typeof spec !== "object") return;
    if (spec.click && typeof spec.click === "object") {
      Object.keys(spec.click).forEach(k => window.registerDelegatedClick(k, spec.click[k]));
    }
    if (spec.change && typeof spec.change === "object") {
      Object.keys(spec.change).forEach(k => window.registerDelegatedChange(k, spec.change[k]));
    }
  };

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("click", function(evt) {
      const target = evt && evt.target && typeof evt.target.closest === "function"
        ? evt.target.closest("[data-action]")
        : null;
      if (!target) return;
      const action = target.dataset && target.dataset.action;
      const fn = action && _clickActions.get(action);
      if (fn) fn(target, evt);
    });

    document.addEventListener("change", function(evt) {
      const target = evt && evt.target && typeof evt.target.closest === "function"
        ? evt.target.closest("[data-change-action]")
        : null;
      if (!target) return;
      const action = target.dataset && target.dataset.changeAction;
      const fn = action && _changeActions.get(action);
      if (fn) fn(target, evt);
    });
  }

  window.registerDelegatedClick("offline-note", el => window.toggleInfoTipPopover(el));

  // Shared cross-tab navigation actions
  window.registerDelegatedClick("switch-tab", el => {
    if (el.dataset.tab && typeof window.switchTabById === "function") window.switchTabById(el.dataset.tab);
  });
  window.registerDelegatedClick("open-day-detail", el => {
    const dn = parseInt(el.dataset.dayNum, 10);
    if (!isNaN(dn) && typeof window.openScheduleDayDetail === "function") window.openScheduleDayDetail(dn);
  });
  window.registerDelegatedClick("jump-budget-day", el => {
    const dn = parseInt(el.dataset.dayNum, 10);
    if (!isNaN(dn) && typeof window.jumpToLinkedEntity === "function") window.jumpToLinkedEntity("budget", { dayNum: dn });
  });
  window.registerDelegatedClick("sync-catalogs", () => {
    if (typeof window.syncRegionalCatalogsFromSchedule === "function") window.syncRegionalCatalogsFromSchedule();
  });
})();
