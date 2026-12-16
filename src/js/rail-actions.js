(function() {
  window.computeRailPassMetrics = function(selection = state) {
    return window.computeRailPassMetricsPure({
      days: (state.dataEn.days) || [],
      catalog: window.JR_PASS_CATALOG || [],
      lang: (state && state.lang) || "en",
      selectedPassId: selection.selectedPassId || "none",
      passStartDay: selection.passStartDay || 1,
      customPassPrice: selection.customPassPrice
    });
  };

  window.selectJapanPass = function(passId) {
    state.selectedPassId = passId;
    state.customPassPrice = null;
    const daysLen = ((state.dataEn.days) || []).length || 1;
    if ((parseInt(state.passStartDay, 10) || 1) > daysLen) state.passStartDay = 1;
    window.saveState();
    window.refreshActiveViews();
  };

  window.switchToRecommendedPass = function(passId, startDay) {
    const parsedDay = parseInt(startDay, 10);
    if (!isNaN(parsedDay) && parsedDay >= 1) state.passStartDay = parsedDay;
    window.selectJapanPass(passId);
  };

  window.updatePassStartDay = function(val) {
    state.passStartDay = Math.max(1, parseInt(val, 10) || 1);
    window.saveState();
    window.refreshActiveViews();
  };

  window.updateCustomPassPrice = function(val) {
    if (val === "" || val === null) {
      state.customPassPrice = null;
    } else {
      state.customPassPrice = Math.max(0, Math.round(Number(val) || 0));
    }
    window.saveState();
    window.refreshActiveViews();
  };

  window.updateRailDayFare = function(idx, kind, val) {
    const num = Math.max(0, Math.round(Number(val) || 0));
    const d = state.dataEn.days[idx];
    if (!d) return;
    window.pushUndoSnapshot("Edit rail fare");
    Object.assign(d, window.transitAmounts(d, state.syncedLocalTransit));
    const curJr = Math.max(0, Number(d.jrOnly) || 0);
    const curAll = Math.max(curJr, Number(d.totalAllLegs) || 0);
    const curNonJr = Math.max(0, curAll - curJr);
    if (kind === "jr") {
      d.jrOnly = num;
      d.totalAllLegs = num + curNonJr;
    } else {
      d.totalAllLegs = curJr + num;
    }
    window.projectDayFacts(d, state.dataJa.days[idx]);
    window.saveState();
    window.refreshActiveViews();
  };

  window.refreshPassCoverage = function(metrics) {
    const m = metrics || window.computeRailPassMetrics();
    const { startDay, endDay } = m.currentEval;
    state.dataEn.days.forEach((d, idx) => {
      const ev = window.evaluateRailDay(d, m.passObj, startDay, endDay, m.dayRegions[idx]);
      Object.assign(d, window.transitAmounts(d, state.syncedLocalTransit));
      d.passCovered = m.passObj.days > 0 && ev.inWindow && ev.scopeOk;
      window.projectDayFacts(d, state.dataJa.days[idx]);
    });
  };

  window.refreshAfterDayStructureChange = function() {
    window.indexNightBookings(state.dataEn, state.dataJa);
    state.passStartDay = Math.max(1, Math.min(state.passStartDay || 1, state.dataEn.days.length));
    if (state.syncedPass) {
      // The optimizer may currently be previewing a different pass.
      window.syncRailFaresToBudget({ force: true, silent: true, selection: state.syncedPass });
    } else window.refreshPassCoverage();
  };

  window.applyPassWindowToSchedule = function() {
    const en = window.isEn();
    window.pushUndoSnapshot("Apply pass dates");
    const m = window.computeRailPassMetrics();
    const s = m.currentEval.startDay;
    const e = Math.min(m.currentEval.endDay, state.dataEn.days.length);
    const hasPass = m.passObj.days > 0;
    window.refreshPassCoverage(m);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(hasPass
      ? (en ? `🚄 Synced ${m.passObj.nameEn.split("(")[0].trim()} (Days ${s}–${e}) to Daily Schedule` : `🚄 パス適用期間（Day ${s}〜${e}）を日別スケジュールへ反映しました`)
      : (en ? "🎫 Cleared active Rail Pass flags on Daily Schedule" : "🎫 パス適用フラグを解除しました"));
  };

  window.syncRailFaresToBudget = function(opts) {
    const options = opts || {};
    const en = window.isEn();
    const m = window.computeRailPassMetrics(options.selection);
    const { passObj, passPrice, currentEval, dayRegions } = m;
    const hasPass = !!(passObj && passObj.days > 0);
    const startDay = currentEval.startDay;
    const endDay = currentEval.endDay;

    if (hasPass && currentEval.netSavings < 0 && !options.force && typeof window.showConfirmModal === "function") {
      const diffStr = window.fmtJpy(Math.abs(currentEval.netSavings));
      const pName = en ? passObj.nameEn : passObj.nameJa;
      window.showConfirmModal(
        en ? "Sync Higher-Cost Rail Pass?" : "割高なパスを予算へ反映しますか？",
        en
          ? `${pName} costs ${diffStr} more than buying point-to-point tickets. Sync it to Budget anyway?`
          : `「${pName}」は個別購入より ${diffStr} 割高です。このまま予算台帳へ反映しますか？`,
        function() {
          window.syncRailFaresToBudget({ force: true });
        },
        en ? "Sync Anyway" : "このまま反映"
      );
      return;
    }

    if (!options.silent) window.pushUndoSnapshot("Sync rail fares to budget");
    state.dataEn.days.forEach((d, idx) => {
      const ev = window.evaluateRailDay(d, passObj, startDay, endDay, dayRegions[idx]);
      Object.assign(d, window.computeSyncedDayTravel(d, ev, passObj, passPrice, startDay, state.syncedLocalTransit));
      window.projectDayFacts(d, state.dataJa.days[idx]);
    });
    state.syncedLocalTransit = true;
    state.syncedPass = { selectedPassId: passObj.id, passStartDay: startDay, customPassPrice: passPrice };
    state.syncedRailPassCost = hasPass ? Math.max(0, Math.round(Number(passPrice) || 0)) : 0;
    state.syncedRailPassNameEn = hasPass ? (passObj.nameEn || null) : null;
    state.syncedRailPassNameJa = hasPass ? (passObj.nameJa || null) : null;
    if (options.silent) return;

    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (hasPass ? "🔄 Synced Rail Pass & out-of-pocket fares into Budget!" : "🔄 Synced point-to-point fares into Budget!")
      : (hasPass ? "🔄 鉄道パスと実質交通費を予算台帳へ反映しました！" : "🔄 個別きっぷ交通費を予算台帳へ反映しました！"));
  };

  window.clearSyncedRailPass = function() {
    window.pushUndoSnapshot("Remove synced pass");
    state.selectedPassId = "none";
    state.customPassPrice = null;
    window.syncRailFaresToBudget({ force: true });
  };

  window.pullScheduleTravelToRail = function() {
    const en = window.isEn();
    window.pushUndoSnapshot("Pull schedule travel to rail");
    let updated = 0;
    state.dataEn.days.forEach((d, idx) => {
      if (d.totalAllLegs || d.jrOnly || !d.travelBase) return;
      const amounts = window.transitAmounts(d, state.syncedLocalTransit);
      const cash = Math.max(0, d.travelBase - amounts.airfareJpy);
      if (!cash) return;
      const legs = window.transitLegRecords(d).filter(l => l.kind !== "air");
      const all = legs.reduce((sum, l) => sum + l.fare, 0);
      const jr = legs.reduce((sum, l) => sum + (l.kind === "jr" ? l.fare : 0), 0);
      d.totalAllLegs = all || cash;
      d.jrOnly = all ? jr : window.parseTransitLegMeta(d.routeJp).kind === "jr" ? cash : 0;
      d.airfareJpy = amounts.airfareJpy;
      d.extraTransitJpy = Math.max(0, cash - d.totalAllLegs);
      window.projectDayFacts(d, state.dataJa.days[idx]);
      updated++;
    });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (updated > 0 ? "⚡ Imported Schedule travel fares into Rail Pass Optimizer!" : "✓ Rail Pass fares are already populated")
      : (updated > 0 ? "⚡ 日別スケジュールの交通費をシミュレーターへ取り込みました！" : "✓ 運賃データはすでに入力済みです"));
  };

})();
