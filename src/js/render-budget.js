// Tab 4: Budget & Expense Analytics (Group vs Per-Person Mode, Budget Cap & Full Reconciliation)

window.setBudgetMode = function(mode) {
  state.budgetMode = mode === "per_person" ? "per_person" : "group";
  window.saveState();
  window.refreshAfterEdit("financial");
};

window.toggleShareHotelRoom = function(checked) {
  state.shareHotelRoom = !!checked;
  window.saveState();
  window.refreshAfterEdit("financial");
};

window.updateBudgetTarget = function(val) {
  state.budgetTargetJpy = Math.max(0, Math.round(Number(val) || 0));
  window.saveState();
  window.refreshAfterEdit("financial");
};

window.renderBudgetTable = function() {
  const en = window.isEn();
  const daysList = (window.curData().days) || [];
  const b = window.computeBudgetSummary();
  const cCode = state.currencyCode || "SGD";

  document.getElementById("budgetAnalyticsTitle").textContent = en
    ? "📊 Category & Regional Expense Analytics"
    : "📊 カテゴリ別＆エリア別 費用分析";
  document.getElementById("budgetAnalyticsSub").textContent = en
    ? `Live sync across ${daysList.length} days, Shopping List & ${b.pax} Traveler${b.pax > 1 ? "s" : ""}`
    : `全${daysList.length}日間・買い物リスト・旅行人数（${b.pax}名）と完全連動`;

  document.getElementById("catBarsHeading").textContent = en
    ? "1. Breakdown by Category (All-In)"
    : "① カテゴリ別内訳（総合計ベース）";
  document.getElementById("regBarsHeading").textContent = en
    ? "2. Breakdown by Region (Ground Spend)"
    : "② 滞在エリア別内訳";
  document.getElementById("budgetLedgerTitle").textContent = en
    ? `💴 ${daysList.length}-Day Expense Ledger (Directly Editable)`
    : `💴 ${daysList.length}日間 費用管理台帳（金額・内容を直接編集可）`;

  document.getElementById("budgetTableHead").innerHTML = en ? `
    <tr>
      <th>Day</th><th>Date</th><th>Region</th><th>Itinerary</th><th>Hotel</th>
      <th class="num-col">Stay (¥)</th><th class="num-col">Travel (¥)</th><th class="num-col">Fun / Food (¥)</th>
      <th class="num-col">Daily Total (¥)</th><th class="num-col">Daily (${window.escapeHtml(cCode)})</th>
    </tr>
  ` : `
    <tr>
      <th>Day</th><th>日付</th><th>エリア</th><th>旅程</th><th>宿泊先</th>
      <th class="num-col">宿泊 Stay (¥)</th><th class="num-col">交通 Travel (¥)</th><th class="num-col">食・遊 Fun (¥)</th>
      <th class="num-col">日計 (¥)</th><th class="num-col">日計 (${window.escapeHtml(cCode)})</th>
    </tr>
  `;

  document.getElementById("budgetTableBody").innerHTML = daysList.map((d, idx) => {
    const stay = Number(d.stay) || 0;
    const travel = Number(d.travelBase) || 0;
    const fun = Number(d.fun) || 0;
    const rowTotal = stay + travel + fun;
    const rLabel = window.formatRegionLabel(d.region || (en ? "Japan" : "日本"), en);

    return `
      <tr id="budget-day-row-${d.day}">
        <td><button type="button" class="budget-day-link-btn" onclick="openScheduleDayDetail(${d.day})" title="${en ? "Open Day Timeline" : "タイムラインを開く"}">Day ${d.day}</button></td>
        <td style="white-space:nowrap;">${window.escapeHtml(d.date)} (${window.escapeHtml(d.dow)})</td>
        <td><span class="region-tag">${window.escapeHtml(rLabel)}</span></td>
        <td><input type="text" class="editable-text" value="${window.escapeAttr(d.routeJp || "")}" onchange="updateDayField(${idx}, 'routeJp', this.value)"></td>
        <td>
          <div style="display:flex;align-items:center;gap:4px;">
            <input type="text" class="editable-text" value="${window.escapeAttr(d.hotel || "")}" onchange="updateDayField(${idx}, 'hotel', this.value)">
            ${d.hotel ? `<button type="button" class="btn" style="padding:2px 6px;font-size:11px;flex-shrink:0;" onclick="jumpToLinkedEntity('hotels', {})" title="${en ? "View in Hotels Tab 3" : "ホテル台帳を見る"}">🏨</button>` : ""}
          </div>
        </td>
        <td class="num-col"><input type="number" class="editable-num" value="${stay}" min="0" step="100" onchange="updateDayField(${idx}, 'stay', this.value)"></td>
        <td class="num-col"><input type="number" class="editable-num" value="${travel}" min="0" step="100" onchange="updateDayField(${idx}, 'travelBase', this.value)"></td>
        <td class="num-col"><input type="number" class="editable-num" value="${fun}" min="0" step="100" onchange="updateDayField(${idx}, 'fun', this.value)"></td>
        <td class="num-col"><strong id="budget-row-jpy-${d.day}">${window.fmtJpy(rowTotal)}</strong></td>
        <td class="num-col" id="budget-row-fx-${d.day}" style="color:var(--ink-muted);">${window.fmtSgd(rowTotal)}</td>
      </tr>
    `;
  }).join("");

  refreshBudgetTotals(daysList, b, en);
};

function refreshBudgetTotals(daysList, b, en) {
  window.renderBudgetDashboard(daysList, b, en);
  const unmergedRowHtml = b.unmergedTransitGroup > 0 ? `
    <tr style="background:var(--gold-soft);font-weight:700;font-size:13px;">
      <td colspan="8">🚌 ${en ? "Unmerged Local & Post-Pass Transit (Click 'Merge Local Transit' above to fold into daily travel)" : "未合算の現地バス・パス期間外JR運賃（上部の合算ボタンで日別表に統合可能）"}</td>
      <td class="num-col">${window.fmtJpy(b.unmergedTransitGroup)}</td>
      <td class="num-col">${window.fmtSgd(b.unmergedTransitGroup)}</td>
    </tr>
  ` : "";

  const paxRowHtml = b.pax > 1 ? `
    <tr id="budgetPerPaxRow" style="background:var(--indigo-soft);color:var(--indigo);font-weight:800;font-size:14px;">
      <td colspan="5">👥 ${en ? `Price / Pax (${b.pax} Travelers)` : `1名あたり金額（${b.pax}名）`}</td>
      <td class="num-col">${window.fmtJpy(b.stayPerPax)}<br><small style="font-weight:600;">${window.fmtSgd(b.stayPerPax)}</small></td>
      <td class="num-col">${window.fmtJpy(b.travelPerPax)}<br><small style="font-weight:600;">${window.fmtSgd(b.travelPerPax)}</small></td>
      <td class="num-col">${window.fmtJpy(b.funPerPax)}<br><small style="font-weight:600;">${window.fmtSgd(b.funPerPax)}</small></td>
      <td class="num-col" id="budgetFinalPerPaxJpy">${window.fmtJpy(b.perPaxFinal)} / pax</td>
      <td class="num-col" id="budgetFinalPerPaxSgd">${window.fmtSgd(b.perPaxFinal)} / pax</td>
    </tr>
  ` : "";

  const railPassName = en
    ? (state.syncedRailPassNameEn || "Synced Rail Pass")
    : (state.syncedRailPassNameJa || "適用済み鉄道パス");
  const railPassRowHtml = b.railPassGroup > 0 ? `
    <tr id="budgetRailPassRow" style="background:var(--forest-soft);font-weight:700;font-size:13px;">
      <td colspan="8">
        🎫 ${window.escapeHtml(railPassName)}${b.isPerPersonMode && b.pax > 1 ? ` (× ${b.pax} ${en ? "Pax" : "名"})` : ""}
        <button type="button" class="btn" style="padding:2px 7px;font-size:11px;margin-left:8px;" onclick="switchTabById('rail')">${en ? "Edit in Tab 5 →" : "タブ5で変更 →"}</button>
        <button type="button" class="btn btn-danger" style="padding:2px 7px;font-size:11px;margin-left:4px;" onclick="clearSyncedRailPass()" title="${en ? "Remove synced rail pass" : "パス適用を解除"}">×</button>
      </td>
      <td class="num-col" id="budgetRailPassJpy">${window.fmtJpy(b.railPassGroup)}</td>
      <td class="num-col" id="budgetRailPassSgd">${window.fmtSgd(b.railPassGroup)}</td>
    </tr>
  ` : "";

  document.getElementById("budgetTableFoot").innerHTML = `
    ${railPassRowHtml}
    <tr style="background:var(--surface-alt);font-weight:800;font-size:13.5px;">
      <td colspan="5">${en ? `Itinerary Grand Total (${daysList.length} Days${b.isPerPersonMode ? ` × ${b.pax} Pax` : ""})` : `旅程合計 (${daysList.length}日間${b.isPerPersonMode ? ` × ${b.pax}名` : ""})`}</td>
      <td class="num-col">${window.fmtJpy(b.stayGroup)}<br><small style="font-weight:600;color:var(--ink-muted);">${window.fmtSgd(b.stayGroup)}</small></td>
      <td class="num-col">${window.fmtJpy(b.travelGroup + b.railPassGroup)}<br><small style="font-weight:600;color:var(--ink-muted);">${window.fmtSgd(b.travelGroup + b.railPassGroup)}</small></td>
      <td class="num-col">${window.fmtJpy(b.funGroup)}<br><small style="font-weight:600;color:var(--ink-muted);">${window.fmtSgd(b.funGroup)}</small></td>
      <td class="num-col" id="budgetItineraryGrandTotalJpy">${window.fmtJpy(b.itineraryBaselineGroup)}</td>
      <td class="num-col" id="budgetItineraryGrandTotalSgd">${window.fmtSgd(b.itineraryBaselineGroup)}</td>
    </tr>
    ${unmergedRowHtml}
    <tr id="budgetShoppingExpensesRow" style="background:var(--bg);font-weight:800;font-size:13.5px;">
      <td colspan="8">🛍️ ${en ? `Shopping Expenses (Tab 9${b.taxFreeDiscount > 0 ? ` • Incl. −${window.fmtJpy(b.taxFreeDiscount)} Est. Tax-Free` : ""})` : `買い物リスト費用（タブ9${b.taxFreeDiscount > 0 ? ` • 免税割引 −${window.fmtJpy(b.taxFreeDiscount)} 適用` : ""}）`}</td>
      <td class="num-col" id="budgetShoppingExpensesJpy">${window.fmtJpy(b.shoppingNet)}</td>
      <td class="num-col" id="budgetShoppingExpensesSgd">${window.fmtSgd(b.shoppingNet)}</td>
    </tr>
    <tr id="budgetFinalGrandTotalRow" style="background:var(--accent-soft);font-weight:800;font-size:14.5px;">
      <td colspan="8">💴 ${en ? "Final Grand Total (All-In Trip Budget)" : "最終総合計 (全費用合計)"}</td>
      <td class="num-col" style="color:var(--accent);" id="budgetFinalGrandTotalJpy">${window.fmtJpy(b.finalGrandTotalGroup)}</td>
      <td class="num-col" style="color:var(--accent);" id="budgetFinalGrandTotalSgd">${window.fmtSgd(b.finalGrandTotalGroup)}</td>
    </tr>
    ${paxRowHtml}
  `;
}

// In-place Tab 4 summary patcher (PERF-6): updates row totals, footer totals & hero KPIs without rebuilding #budgetTableBody so active inputs keep focus
window.patchBudgetSummaryInPlace = function(dayIdx) {
  const daysList = (window.curData() && window.curData().days) || [];
  const d = daysList[dayIdx];
  if (!d) return;
  const b = window.computeBudgetSummary();
  const rowTotal = (Number(d.stay) || 0) + (Number(d.travelBase) || 0) + (Number(d.fun) || 0);
  const rowJpy = document.getElementById(`budget-row-jpy-${d.day}`);
  const rowFx = document.getElementById(`budget-row-fx-${d.day}`);
  if (rowJpy) rowJpy.textContent = window.fmtJpy(rowTotal);
  if (rowFx) rowFx.textContent = window.fmtSgd(rowTotal);
  refreshBudgetTotals(daysList, b, window.isEn());
};
