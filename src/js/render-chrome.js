// Chrome, Sticky Navigation, Trip Estimate & Dynamic Merge Local Transit Action

window.syncLocalTransitToBudget = function() {
  const en = window.isEn();
  const totalAdd = window.computeBudgetSummary().unmergedTransitGroup;
  if (state.syncedLocalTransit || totalAdd <= 0) {
    window.showToast(en
      ? "✓ Local & post-pass transit is already merged or ¥0"
      : "✓ 現地交通費はすでに合算済み（または¥0）です");
    return;
  }
  window.pushUndoSnapshot("Merge local transit");
  state.dataEn.days.forEach((d, idx) => {
    Object.assign(d, window.transitAmounts(d, false));
    d.travelBase = (Number(d.travelBase) || 0) + (Number(d.travelActualAdd) || 0);
    window.projectDayFacts(d, state.dataJa.days[idx]);
  });
  state.syncedLocalTransit = true;
  window.saveState();
  window.refreshActiveViews();
  window.showToast(en
    ? `⚡ Merged +${window.fmtJpy(totalAdd)} of local transit into the daily expense ledger!`
    : `⚡ 現地交通費（+${window.fmtJpy(totalAdd)}）を日別予算台帳へ合算しました！`);
};

let _lastTitleResizeSig = "";
window.autoResizeHeroTitle = function(el, force) {
  const t = el || document.getElementById("heroTitleInput");
  if (!t || !t.style) return;
  const sig = `${t.value || ""}|${t.clientWidth || 0}`;
  if (!force && sig === _lastTitleResizeSig) return;
  _lastTitleResizeSig = sig;
  t.style.height = "auto";
  const sh = Number(t.scrollHeight) || 40;
  t.style.height = Math.max(36, sh) + "px";
};

if (typeof window.addEventListener === "function") {
  let _resizeRafId = null;
  window.addEventListener("resize", function() {
    if (_resizeRafId !== null) return;
    const run = () => {
      _resizeRafId = null;
      window.autoResizeHeroTitle(null, true);
    };
    if (typeof window.requestAnimationFrame === "function") {
      _resizeRafId = window.requestAnimationFrame(run);
    } else {
      _resizeRafId = setTimeout(run, 16);
    }
  });
}


window.renderEditControls = function() {
  const en = window.isEn();
  const saveBtn = document.getElementById("btnSaveCustomPreset");
  if (saveBtn) {
    const dirty = typeof window.isActiveTripDirty === "function" && window.isActiveTripDirty();
    saveBtn.classList.toggle("has-unsaved", dirty);
    saveBtn.textContent = (en ? "Save" : "保存") + (dirty ? " ●" : "");
  }
  const undoBtn = document.getElementById("btnUndo");
  if (undoBtn) {
    undoBtn.style.display = window.canUndo() ? "inline-flex" : "none";
    undoBtn.innerHTML = window.tripIcon("undo") + (en ? "Undo" : "元に戻す");
  }
};
(function() {
window.renderStaticChrome = function() {
  const en = window.isEn();
  const d = window.curData();
  const daysLen = (d.days || []).length;
  const nightsLen = Math.max(0, daysLen - 1);
  const startStr = state.startDate !== undefined ? state.startDate : ((d.days[0] && d.days[0].date) || "2026-10-21");
  const endStr = state.endDate || (d.days[daysLen - 1] && d.days[daysLen - 1].date) || "";
  const sInfo = window.getSeasonInfoFromDate(startStr);

  window.applySeasonThemeFromStartDate();
  window.populatePresetSelectDropdown();

  document.getElementById("heroLangEn").classList.toggle("active", en);
  document.getElementById("heroLangJa").classList.toggle("active", !en);

  document.getElementById("heroBadge1").textContent = en
    ? `Japan Trip & Budget Planner (${daysLen} Days / ${nightsLen} Nights)`
    : `日本旅行プランナー（${daysLen}日間 / ${nightsLen}泊）`;

  const animBtn = document.getElementById("btnToggleAnim");
  if (animBtn) {
    animBtn.innerHTML = window.tripIcon(state.animationsPaused?"play":"pause")+(en?"Effects":"演出");
    animBtn.title=state.animationsPaused ? (en?"Play effects":"演出を再生") : (en?"Pause effects":"演出を一時停止");
    animBtn.setAttribute("aria-pressed",String(!state.animationsPaused));
  }
  const defaultTitleEn = "Japan Autumn Foliage 2026: Tohoku, Nikko & Tokyo";
  const defaultTitleJa = "日本紅葉紀行 2026：東北・日光・東京";
  const rawTitle = en ? (state.customTitleEn || defaultTitleEn) : (state.customTitleJa || defaultTitleJa);
  const curTitleDesc = String(rawTitle || "").trim();
  const seasonTagText = en ? `[${sInfo.titlePrefixEn}]` : `[${sInfo.titlePrefixJa}]`;
  const daysTagText = en ? `(${daysLen} days)` : `(${daysLen}日間)`;

  const sTagEl = document.getElementById("heroTitleSeasonTag");
  if (sTagEl) sTagEl.textContent = seasonTagText;
  const dTagEl = document.getElementById("heroTitleDaysTag");
  if (dTagEl) dTagEl.textContent = daysTagText;

  const defaultSubEn = `${startStr || "Flexible Dates"} → ${endStr} (${daysLen} Days) • Click to customize`;
  const defaultSubJa = `${startStr || "日付未定"} 〜 ${endStr}（${daysLen}日間）• クリックして自由に編集`;
  const curSub = en ? (state.customSubtitleEn || defaultSubEn) : (state.customSubtitleJa || defaultSubJa);

  const tInp = document.getElementById("heroTitleInput");
  if (tInp && document.activeElement !== tInp) tInp.value = curTitleDesc;
  window.autoResizeHeroTitle(tInp);
  document.title = `${seasonTagText} ${curTitleDesc} ${daysTagText}`;

  const sInp = document.getElementById("heroSubtitleInput");
  if (sInp && document.activeElement !== sInp) sInp.value = curSub;

  const stInp = document.getElementById("tripStartDate");
  if (stInp && document.activeElement !== stInp) stInp.value = startStr;
  const enInp = document.getElementById("tripEndDate");
  if (enInp) {
    enInp.disabled = !startStr;
    if (document.activeElement !== enInp) enInp.value = endStr;
  }

  window.renderEditControls();
  window.renderChromeLabels(en, d, state.shoppingList);
  renderCurrencyControls(en);
  renderNavigation(curTitleDesc, sInfo, en);
};

function renderCurrencyControls(en) {
  const paxInp = document.getElementById("paxCountSelect");
  if (paxInp && document.activeElement !== paxInp) paxInp.value = String(state.paxCount || 1);
  const curSel = document.getElementById("currencyCodeSelect");
  if (curSel) curSel.value = state.currencyCode || "SGD";

  const fxInp = document.getElementById("fxRateInput");
  if (fxInp && document.activeElement !== fxInp && state.fxRate !== undefined) fxInp.value = Number(state.fxRate).toFixed(2);

  const cCode = state.currencyCode || "SGD";
  const fxMeta = typeof window.getFxStatusMeta === "function"
    ? window.getFxStatusMeta(en)
    : { mode: "offline", text: en ? "Offline" : "オフライン" };
  const fxLabelTextEl = document.getElementById("fxLabelText");
  if (fxLabelTextEl) {
    fxLabelTextEl.textContent = en ? `FX (${cCode} ↔ JPY)` : `為替 (${cCode} ↔ JPY)`;
  } else {
    const fxBox = document.getElementById("fxLabelBox");
    if (fxBox) {
      fxBox.innerHTML = (en
        ? `<span id="fxLabelText">FX (${window.escapeHtml(cCode)} ↔ JPY)</span>`
        : `<span id="fxLabelText">為替 (${window.escapeHtml(cCode)} ↔ JPY)</span>`)
        + `<span id="fxStatusMeta" data-mode="${window.escapeHtml(fxMeta.mode)}">${window.escapeHtml(fxMeta.text)}</span>`;
    }
  }
  document.getElementById("fxBaseUnitSpan").textContent = `1 ${cCode} =`;
  document.getElementById("fxUnitLabel").textContent = en ? "JPY" : "円";

  const fxStatusEl = document.getElementById("fxStatusMeta");
  if (fxStatusEl) {
    fxStatusEl.textContent = fxMeta.text;
    if (typeof fxStatusEl.setAttribute === "function") fxStatusEl.setAttribute("data-mode", fxMeta.mode);
    if (fxStatusEl.dataset) fxStatusEl.dataset.mode = fxMeta.mode;
  }
  const fxRefreshBtn = document.getElementById("btnRefreshFx");
  if (fxRefreshBtn) {
    fxRefreshBtn.innerHTML = window.tripIcon("refresh");
    fxRefreshBtn.title = en ? "Refresh live FX rate" : "最新の為替レートを取得";
    if (typeof fxRefreshBtn.setAttribute === "function") fxRefreshBtn.setAttribute("aria-label", fxRefreshBtn.title);
  }

}

function renderNavigation(curTitleDesc, sInfo, en) {
  document.getElementById("themeBtn").innerHTML = state.darkMode
    ? window.tripIcon("sun") + (en ? "Light mode" : "ライト表示")
    : window.tripIcon("moon") + (en ? "Dark mode" : "ダーク表示");
  const remove=document.getElementById("btnDeleteCustomPreset");
  remove.innerHTML=window.tripIcon("trash");
  remove.title=en?"Delete saved trip":"保存した旅を削除";
  remove.setAttribute("aria-label",remove.title);

  window.renderTripShell(curTitleDesc, sInfo);

  window.renderMergeTransit();
}

})();

window.renderTripEstimate = function() {
  const summary = window.computeBudgetSummary();
  const total = document.getElementById("sideTotal");
  total.textContent = window.fmtJpy(summary.finalGrandTotalGroup);
  document.getElementById("sideTotalLabel").textContent = summary.pax > 1
    ? window.tripTools.t(`Group total · ${summary.pax} travellers`, `${summary.pax}名合計`)
    : window.tripTools.t("Trip estimate","旅費の見積り");
  document.getElementById("tripBudget").innerHTML = window.costBreakdown(null, summary);
};

window.renderMergeTransit = function() {
  const d=window.curData(), en=window.isEn();
  // Dynamic Merge Local Transit button: hide when zero unbooked transit exists, disable once merged
  const unbookedAdd = (d.days || []).reduce((s, x) => s + (Number(x.travelActualAdd) || 0), 0) * window.computeBudgetSummary().personMult;
  const mergeBtn = document.getElementById("btnMergeTransit");
  if (mergeBtn) {
    if (unbookedAdd <= 0) {
      mergeBtn.style.display = "none";
    } else if (state.syncedLocalTransit) {
      mergeBtn.style.display = "inline-flex";
      mergeBtn.disabled = true;
      mergeBtn.textContent = en ? "✓ Local Transit Merged" : "✓ 現地交通費 合算済";
    } else {
      mergeBtn.style.display = "inline-flex";
      mergeBtn.disabled = false;
      mergeBtn.textContent = en
        ? `Merge local fares (${window.fmtJpy(unbookedAdd)})`
        : `⚡ 現地交通費(+${window.fmtJpy(unbookedAdd)})を合算`;
    }
  }

};
