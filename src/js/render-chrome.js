// Chrome, Sticky Navigation, Reconciled KPI Strip & Dynamic Merge Local Transit Action

window.syncLocalTransitToBudget = function() {
  const en = window.isEn();
  const dList = (window.curData().days) || [];
  const totalAdd = dList.reduce((s, d) => s + (Number(d.travelActualAdd) || 0), 0);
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

let _lastModalLang = null;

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
    undoBtn.textContent = en ? "↩ Undo" : "↩ 元に戻す";
  }
};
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
    ? `${sInfo.heroIcon} Japan Trip & Budget Planner (${daysLen} Days / ${nightsLen} Nights)`
    : `${sInfo.heroIcon} 日本旅行プランナー（${daysLen}日間 / ${nightsLen}泊）`;

  const animBtn = document.getElementById("btnToggleAnim");
  if (animBtn) {
    animBtn.textContent = state.animationsPaused
      ? (en ? "▶ Effects" : "▶ 演出ON")
      : (en ? "⏸ Effects" : "⏸ 演出OFF");
  }
  const peekBtn = document.getElementById("btnHeroPeek");
  if (peekBtn) {
    peekBtn.textContent = state.heroPeek
      ? (en ? "Show UI" : "UI表示")
      : (en ? "Scenery" : "背景鑑賞");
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

  document.getElementById("lblStartDate").textContent = en ? "Start" : "出発日";
  document.getElementById("lblEndDate").textContent = en ? "End" : "終了日";
  document.getElementById("lblPresetSelect").textContent = en ? "Trip preset" : "旅程プリセット";
  document.getElementById("lblPaxSelect").textContent = en ? "Travellers" : "人数";
  document.getElementById("lblHomeCurrency").textContent = en ? "Currency" : "通貨";

  window.renderEditControls();
  const impBtn = document.getElementById("btnHeroImportPreset");
  if (impBtn) impBtn.textContent = en ? "Import" : "読込";

  // Localize Modal labels (memoized by language to avoid 50+ redundant DOM writes per render)
  const modalLangKey = en ? "en" : "ja";
  if (_lastModalLang !== modalLangKey) {
    _lastModalLang = modalLangKey;
    const spTitle = document.getElementById("savePresetModalTitle");
  if (spTitle) spTitle.textContent = en ? "Save Trip Preset" : "旅程プリセットを保存";
  const spDesc = document.getElementById("savePresetModalDesc");
  if (spDesc) spDesc.textContent = en
    ? "Choose whether to overwrite your existing saved preset or create a separate new preset (Season & Day count tags are added automatically)."
    : "既存の保存済みプリセットを上書き更新するか、別名の新規プリセットとして保存するかを選択できます（季節と日数は自動付与されます）。";
  const spLbl = document.getElementById("lblSavePresetName");
  if (spLbl) spLbl.textContent = en ? "Preset Description" : "プリセット名（説明部分）";
  const spPrevLbl = document.getElementById("savePresetPreviewLabel");
  if (spPrevLbl) spPrevLbl.textContent = en ? "Formatted Preset Name (auto-tagged):" : "保存されるプリセット名（自動整形）：";
  const spCancel = document.getElementById("btnCancelSavePreset");
  if (spCancel) spCancel.textContent = en ? "Cancel" : "キャンセル";
  const spNew = document.getElementById("btnModalSaveAsNewPreset");
  if (spNew) spNew.textContent = en ? "Save as New Preset" : "新規プリセットとして保存";

  const ntTitle = document.getElementById("newTripModalTitle");
  if (ntTitle) ntTitle.textContent = en ? "New trip" : "新しい旅";
  const ntDesc = document.getElementById("newTripModalDesc");
  if (ntDesc) ntDesc.textContent = en
    ? "Start with empty days and a zero budget. You can add dates and destinations later."
    : "予定・予算が空の旅程から始めます。日付と訪問地は後で追加できます。";
  const ntLblN = document.getElementById("lblNewTripName");
  if (ntLblN) ntLblN.textContent = en ? "Trip name" : "旅行タイトル（説明）";
  const ntLblS = document.getElementById("lblNewTripStart");
  if (ntLblS) ntLblS.textContent = en ? "Start date (optional)" : "出発日（任意）";
  const ntLblD = document.getElementById("lblNewTripDays");
  if (ntLblD) ntLblD.textContent = en ? "Days (1–60)" : "日数（1〜60日）";
  const ntLblC = document.getElementById("lblNewTripCities");
  if (ntLblC) ntLblC.textContent = en ? "Destinations" : "訪問都市・エリア（複数選択可）";
  const wmPop = document.getElementById("btnWizMode_popular");
  if (wmPop) wmPop.textContent = en ? "Popular" : "主要都市";
  const wmSch = document.getElementById("btnWizMode_search");
  if (wmSch) wmSch.textContent = en ? "Search Japan" : "全国検索";
  const wmMap = document.getElementById("btnWizMode_map");
  if (wmMap) wmMap.textContent = en ? "Map" : "地図";
  const wmAdd = document.getElementById("btnWizardQuickAdd");
  if (wmAdd) wmAdd.textContent = en ? "+ Add" : "+ 追加";
  const ntLblM = document.getElementById("lblNewTripCostMode");
  if (ntLblM) ntLblM.textContent = en ? "Starting Budget Mode" : "初期予算モード";
  const ntOptB = document.getElementById("optNewTripCostBlank");
  if (ntOptB) ntOptB.textContent = en ? "Clean Blank (¥0 — enter your own)" : "完全空白（¥0・後から手入力）";
  const ntOptE = document.getElementById("optNewTripCostEst");
  if (ntOptE) ntOptE.textContent = en ? "Quick Estimates (avg hotel/food/flight)" : "参考概算入り（宿・食事・航空券目安）";
  const ntLblSl = document.getElementById("lblNewTripEmptySlots");
  if (ntLblSl) ntLblSl.textContent = en ? "Start with clean empty hourly time slots" : "時間別スケジュールを空欄で開始";
  const ntCancel = document.getElementById("btnCancelNewTrip");
  if (ntCancel) ntCancel.textContent = en ? "Cancel" : "キャンセル";
  const ntOk = document.getElementById("btnConfirmNewTrip");
  if (ntOk) ntOk.textContent = en ? "Create trip" : "旅程を作成";

  const shTitle = document.getElementById("shareExportModalTitle");
  if (shTitle) shTitle.textContent = en ? "Share or Export Active Itinerary" : "旅程を共有・エクスポート";
  const shDesc = document.getElementById("shareExportModalDesc");
  if (shDesc) shDesc.textContent = en
    ? "Share with fellow JP Trip Planner users or export a complete multi-sheet Excel workbook."
    : "同じアプリユーザーへの共有用ファイル、またはExcelブック形式を選択できます。";
  const sm1T = document.getElementById("shareModeAppTitle");
  if (sm1T) sm1T.textContent = en ? "🗾 1. Share for App Users (.jptrip.json)" : "🗾 1. アプリ共有用プリセット (.jptrip.json)";
  const sm1D = document.getElementById("shareModeAppDesc");
  if (sm1D) sm1D.textContent = en
    ? "Exports this trip preset with exact seasonal backdrop, currency, FX rate, rail pass, hotels, map stops & hourly schedule so recipients view it identically."
    : "季節背景・通貨・為替・鉄道パス・宿泊・マップ・時間帯プランまで完全そのまま他の端末と共有できます。";
  const sm1B1 = document.getElementById("btnShareAppPreset");
  if (sm1B1) sm1B1.textContent = en ? "Export This Preset (.jptrip.json)" : "このプリセットを書き出す (.jptrip.json)";
  const sm1B2 = document.getElementById("btnShareImportFromModal");
  if (sm1B2) sm1B2.textContent = en ? "Import Preset File" : "プリセットを読み込む";
  const sm2T = document.getElementById("shareModeExcelTitle");
  if (sm2T) sm2T.textContent = en ? "2. Export as Excel Workbook (.xlsx)" : "2. Excelブック形式 (.xlsx)";
  const sm2D = document.getElementById("shareModeExcelDesc");
  if (sm2D) sm2D.textContent = en
    ? "Generates an 8-sheet Excel workbook (Overview, Schedule, Time Slots, Hotels, Budget & Rail Pass, Gourmet, Guides & Shopping) for anyone without the app."
    : "概要・日別日程・時間帯・宿泊・予算＆鉄道パス・グルメ・観光ガイド・買い物の全8シートExcelブックを生成します。";
  const sm2B1 = document.getElementById("btnShareExcel");
  if (sm2B1) sm2B1.textContent = en ? "Export Excel (.xlsx)" : "Excel出力 (.xlsx)";
  const sm2B2 = document.getElementById("btnShareCsv");
  if (sm2B2) sm2B2.textContent = en ? "Export Simple CSV" : "簡易CSV出力";
  const shBk = document.getElementById("btnShareFullBackup");
  if (shBk) shBk.textContent = en ? "Full All-Presets Backup (.json)" : "全設定バックアップ (.json)";
    const shCl = document.getElementById("btnCloseShareModal");
    if (shCl) shCl.textContent = en ? "Close" : "閉じる";
  }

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
    fxRefreshBtn.textContent = "🔄";
    fxRefreshBtn.title = en ? "Refresh live FX rate" : "最新の為替レートを取得";
    if (typeof fxRefreshBtn.setAttribute === "function") fxRefreshBtn.setAttribute("aria-label", fxRefreshBtn.title);
  }

  document.getElementById("themeBtn").textContent = state.darkMode
    ? (en ? "☀️ Light Mode" : "☀️ ライト表示")
    : (en ? "🌙 Dark Mode" : "🌙 ダーク表示");

  const tabNames = {
    Overview: ["Overview","概要"], Itinerary: ["Itinerary","日程"], Hotels: ["Stays","宿泊"],
    Budget: ["Budget","予算"], Rail: ["Rail passes","鉄道パス"],
    Gourmet: ["Food & dining","グルメ","food",d.food], Access: ["Metro & bus","地下鉄・バス","access",d.access],
    Guides: ["Travel guides","観光ガイド","guides",d.guides], Shopping: ["Shopping","買い物","shopping",state.shoppingList]
  };
  for (const [key, [name, ja, badge, list]] of Object.entries(tabNames)) {
    document.getElementById("tabBtn" + key).innerHTML = (en ? name : ja) +
      (badge ? ` <span class="tab-count" id="${badge}CountBadge">${(list || []).length}</span>` : "");
  }
  window.renderTripShell(curTitleDesc, sInfo);

  // Dynamic Merge Local Transit button: hide when zero unbooked transit exists, disable once merged
  const unbookedAdd = (d.days || []).reduce((s, x) => s + (Number(x.travelActualAdd) || 0), 0);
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
        ? `Include local fares (+${window.fmtJpy(unbookedAdd)})`
        : `⚡ 現地交通費(+${window.fmtJpy(unbookedAdd)})を合算`;
    }
  }

  const expBtn = document.getElementById("btnExportJson");
  if (expBtn) expBtn.textContent = en ? "Export / Share" : "共有・書出";
  const impTopBtn = document.getElementById("btnImportJson");
  if (impTopBtn) impTopBtn.textContent = en ? "Import" : "読込";
  document.getElementById("btnResetData").textContent = en ? "↺ Reset" : "↺ 初期値";
  document.getElementById("btnPrint").textContent = en ? "🖨️ Print / PDF" : "🖨️ 印刷・PDF";

  if (typeof window.scheduleNavBarLayout === "function") {
    window.scheduleNavBarLayout();
  } else if (typeof window.updateNavBarLayout === "function") {
    window.updateNavBarLayout();
  }
};

window.renderKpis = function(financialOnly = false) {
  const en = window.isEn();
  const d = window.curData();
  const daysLen = (d.days || []).length || 1;
  const b = window.computeBudgetSummary();
  const rail = window.computeRailPassMetrics();

  document.getElementById("sideTotal").textContent = window.fmtJpy(b.finalGrandTotalGroup);
  document.getElementById("tripBudget").innerHTML = window.costBreakdown(null, b);

  // KPI 1: Itinerary Baseline
  document.getElementById("kpiTitle1").textContent = en
    ? `Itinerary Baseline (${b.isPerPersonMode ? `${b.pax} Pax` : "Group Ledger"})`
    : `旅程基本予算（${b.isPerPersonMode ? `${b.pax}名換算` : "合計"}）`;
  document.getElementById("kpiLink1").textContent = en ? "💴 View Budget →" : "💴 費用分析へ →";
  document.getElementById("kpiBaselineJpy").textContent = window.fmtJpy(b.itineraryBaselineGroup);
  document.getElementById("kpiBaselineSgd").textContent = en
    ? `${window.fmtSgd(b.itineraryBaselineGroup)} • Stay ${window.fmtJpy(b.stayGroup)} + Travel ${window.fmtJpy(b.travelGroup + b.railPassGroup)} + Fun ${window.fmtJpy(b.funGroup)}`
    : `${window.fmtSgd(b.itineraryBaselineGroup)} • 宿泊 ${window.fmtJpy(b.stayGroup)} + 交通 ${window.fmtJpy(b.travelGroup + b.railPassGroup)} + 食遊 ${window.fmtJpy(b.funGroup)}`;

  // KPI 2: All-In Final Budget (Exact match with Tab 4 Final Grand Total!)
  const avgPerDay = Math.round(b.finalGrandTotalGroup / daysLen);
  const cap = Number(state.budgetTargetJpy) || 0;
  let capNote = "";
  if (cap > 0) {
    const diff = cap - b.finalGrandTotalGroup;
    capNote = diff >= 0
      ? (en ? ` • Under cap by ${window.fmtJpy(diff)}` : ` • 予算枠まで残 ${window.fmtJpy(diff)}`)
      : (en ? ` • ⚠️ Over cap by ${window.fmtJpy(Math.abs(diff))}` : ` • ⚠️ 予算超過 ${window.fmtJpy(Math.abs(diff))}`);
  }
  document.getElementById("kpiTitle2").textContent = en
    ? `All-In Final Budget (Avg ${window.fmtJpy(avgPerDay)}/day)`
    : `最終総合計予算（1日平均 ${window.fmtJpy(avgPerDay)}）`;
  document.getElementById("kpiLink2").textContent = en ? "Breakdown →" : "内訳へ →";
  document.getElementById("kpiReconciledJpy").textContent = window.fmtJpy(b.finalGrandTotalGroup);
  document.getElementById("kpiReconciledSgd").textContent = b.pax > 1
    ? (en
      ? `${window.fmtSgd(b.finalGrandTotalGroup)} Total • ${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)}) / pax${capNote}`
      : `${window.fmtSgd(b.finalGrandTotalGroup)} 合計 • 1名 ${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)})${capNote}`)
    : (en
      ? `${window.fmtSgd(b.finalGrandTotalGroup)} • Shopping ${window.fmtJpy(b.shoppingNet)} + Unmerged ${window.fmtJpy(b.unmergedTransitGroup)}${capNote}`
      : `${window.fmtSgd(b.finalGrandTotalGroup)} • 買い物 ${window.fmtJpy(b.shoppingNet)} + 未合算交通 ${window.fmtJpy(b.unmergedTransitGroup)}${capNote}`);

  // KPI 3: Synced directly with Tab 5 Rail Pass Simulator!
  const hasPass = rail.passObj.days > 0;
  document.getElementById("kpiTitle3").textContent = en ? "Rail / Transit Pass Simulator" : "鉄道パス最適化結果";
  document.getElementById("kpiLink3").textContent = en ? rail.passObj.nameEn.split("(")[0].trim() : rail.passObj.nameJa.split("（")[0].trim();
  if (!hasPass) {
    document.getElementById("kpiPassSavingsJpy").textContent = en ? `Pay-As-You-Go (${window.fmtJpy(rail.noPassEval.allSum)})` : `都度払い (${window.fmtJpy(rail.noPassEval.allSum)})`;
    document.getElementById("kpiPassSavingsSgd").textContent = rail.bestAlt && rail.bestAlt.eval.netSavings > 0
      ? (en ? `Tip: ${rail.bestAlt.pass.nameEn.split("(")[0].trim()} saves ${window.fmtJpy(rail.bestAlt.eval.netSavings)}` : `提案：${rail.bestAlt.pass.nameJa.split("（")[0].trim()}で${window.fmtJpy(rail.bestAlt.eval.netSavings)}お得`)
      : (en ? `No JR Pass needed (${window.fmtJpy(rail.noPassEval.jrSum)} JR / ${window.fmtJpy(rail.noPassEval.nonJrSum)} Local)` : `パス不要（JR ${window.fmtJpy(rail.noPassEval.jrSum)} / 現地 ${window.fmtJpy(rail.noPassEval.nonJrSum)}）`);
  } else {
    const sav = rail.currentEval.netSavings;
    document.getElementById("kpiPassSavingsJpy").textContent = sav >= 0
      ? (en ? `Save ${window.fmtJpy(sav)}` : `${window.fmtJpy(sav)} お得`)
      : (en ? `Point-to-Point Wins` : `個別きっぷ推奨`);
    document.getElementById("kpiPassSavingsSgd").textContent = sav >= 0
      ? (en ? `${window.fmtSgd(sav)} Saved (Days ${rail.currentEval.startDay}–${Math.min(daysLen, rail.currentEval.endDay)} • Covers ${window.fmtJpy(rail.currentEval.coveredJrSum)})` : `${window.fmtSgd(sav)} 節約（Day ${rail.currentEval.startDay}〜${Math.min(daysLen, rail.currentEval.endDay)} • 対象 ${window.fmtJpy(rail.currentEval.coveredJrSum)}）`)
      : (en ? `Pass ${window.fmtJpy(rail.passPrice)} > Covered ${window.fmtJpy(rail.currentEval.coveredJrSum)} — buy tickets!` : `パス ${window.fmtJpy(rail.passPrice)} ＞ 対象運賃 ${window.fmtJpy(rail.currentEval.coveredJrSum)}`);
  }

  if (financialOnly) return;
  // KPI 4: Stays, Map Stops & Curated Guides
  const hotelsList = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(d) : [];
  const totalNights = hotelsList.reduce((s, h) => s + (Number(h.nights) || 0), 0);
  const stopsLen = window.getMatchedJapanLocations().length;
  document.getElementById("kpiTitle4").textContent = en ? "Stays, Map Stops & Guides" : "宿泊拠点・訪問都市＆ガイド";
  document.getElementById("kpiLink4").textContent = en ? "🏨 View Hotels →" : "🏨 ホテル台帳へ →";
  document.getElementById("kpiMain4").textContent = en
    ? `${hotelsList.length} ${hotelsList.length === 1 ? "Base" : "Bases"} • ${totalNights} ${totalNights === 1 ? "Night" : "Nights"}`
    : `全${hotelsList.length}拠点・${totalNights}泊`;
  document.getElementById("kpiSub4").textContent = en
    ? `${stopsLen} Map ${stopsLen === 1 ? "Stop" : "Stops"} • ${(d.food || []).length} Gourmet • ${(d.access || []).length} Transit • ${(d.guides || []).length} ${d.guides?.length === 1 ? "Guide" : "Guides"}`
    : `地図${stopsLen}地点 • グルメ${(d.food || []).length} • 交通${(d.access || []).length} • ガイド${(d.guides || []).length}`;
};
