// Tab 4: Budget & Expense Analytics (Group vs Per-Person Mode, Budget Cap & Full Reconciliation)

window.setBudgetMode = function(mode) {
  state.budgetMode = mode === "per_person" ? "per_person" : "group";
  window.saveState();
  window.refreshActiveViews();
};

window.toggleShareHotelRoom = function(checked) {
  state.shareHotelRoom = !!checked;
  window.saveState();
  window.refreshActiveViews();
};

window.updateBudgetTarget = function(val) {
  state.budgetTargetJpy = Math.max(0, Number(val) || 0);
  window.saveState();
  window.refreshActiveViews();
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

  // Budget Mode & Budget Cap Controls Bar
  const cap = Number(state.budgetTargetJpy) || 0;
  const capPct = cap > 0 ? Math.min(140, Math.round((b.finalGrandTotalGroup / cap) * 100)) : 0;
  const isOver = cap > 0 && b.finalGrandTotalGroup > cap;
  document.getElementById("budgetModeControlsBar").innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;background:var(--surface-alt);border:1px solid var(--border);padding:10px 14px;border-radius:11px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
        <span style="font-size:12px;font-weight:800;">${en ? "💡 Ledger Mode:" : "💡 金額入力基準:"}</span>
        <button type="button" class="pill ${!b.isPerPersonMode ? "active" : ""}" onclick="setBudgetMode('group')">
          ${en ? "Group Total (Divide ÷ Pax)" : "グループ合計入力（÷人数で割る）"}
        </button>
        <button type="button" class="pill ${b.isPerPersonMode ? "active" : ""}" onclick="setBudgetMode('per_person')">
          ${en ? "Per-Person Rates (Multiply × Pax)" : "1名あたり入力（×人数で合算）"}
        </button>
        ${b.isPerPersonMode && b.pax > 1 ? `
          <label style="font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin-left:6px;">
            <input type="checkbox" ${state.shareHotelRoom ? "checked" : ""} onchange="toggleShareHotelRoom(this.checked)">
            ${en ? "Share Room (Stay = Group Rate)" : "宿泊は部屋単位（人数掛けしない）"}
          </label>
        ` : ""}
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-size:12px;font-weight:800;">🎯 ${en ? "Target Budget Cap (¥):" : "目標予算上限 (¥):"}</span>
        <input type="number" class="editable-num" style="width:110px;" value="${cap || ""}" placeholder="0 = Off" step="10000" min="0" onchange="updateBudgetTarget(this.value)">
        ${cap > 0 ? `<span class="pass-badge" style="background:${isOver ? "#FEE2E2" : "var(--forest-soft)"};color:${isOver ? "#B91C1C" : "var(--forest)"};">${capPct}% ${isOver ? (en ? "⚠️ Over" : "⚠️ 超過") : (en ? "✓ Within Cap" : "✓ 予算内")}</span>` : ""}
      </div>
    </div>
  `;

  document.getElementById("budgetAnalyticsLead").innerHTML = en
    ? `Itinerary Baseline: <strong>${window.fmtJpy(b.itineraryBaselineGroup)}</strong>${b.unmergedTransitGroup > 0 ? ` + Unmerged Local Transit: <strong>${window.fmtJpy(b.unmergedTransitGroup)}</strong>` : ""} + Shopping (Net): <strong>${window.fmtJpy(b.shoppingNet)}</strong> = <strong>Final Grand Total: ${window.fmtJpy(b.finalGrandTotalGroup)} (${window.fmtSgd(b.finalGrandTotalGroup)})</strong>${b.pax > 1 ? ` • <strong>Per Person (${b.pax} Pax): ${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)})</strong>` : ""}.`
    : `旅程基本予算：<strong>${window.fmtJpy(b.itineraryBaselineGroup)}</strong>${b.unmergedTransitGroup > 0 ? ` ＋ 未合算現地交通：<strong>${window.fmtJpy(b.unmergedTransitGroup)}</strong>` : ""} ＋ 買い物合計：<strong>${window.fmtJpy(b.shoppingNet)}</strong> ＝ <strong>最終総合計：${window.fmtJpy(b.finalGrandTotalGroup)} (${window.fmtSgd(b.finalGrandTotalGroup)})</strong>${b.pax > 1 ? ` • <strong>1名あたり（${b.pax}名）：${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)})</strong>` : ""}。`;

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

  const series = typeof window.computeDailyBudgetSeries === "function"
    ? window.computeDailyBudgetSeries(daysList, b, cap)
    : { items: [], maxDayTotal: 0, dailyAvg: 0, peakDay: null, capJpy: cap, usedPct: 0, remainingJpy: 0, dailyAllowanceJpy: 0 };

  const heroEl = document.getElementById("budgetHeroDashboard");
  if (heroEl) {
    const capStateClass = series.usedPct > 100 ? "over" : (series.usedPct >= 85 ? "warn" : "ok");
    const capWidth = Math.min(100, Math.max(0, series.usedPct));
    const capCardHtml = cap > 0
      ? `
        <div class="budget-hero-card">
          <div class="budget-hero-lbl">🎯 ${en ? "Budget Cap Burn-Rate" : "目標予算 消化率"}</div>
          <div class="budget-hero-val">${series.usedPct}% <small style="font-size:12px;font-weight:700;color:${series.remainingJpy < 0 ? "#DC2626" : "var(--forest)"};">${series.remainingJpy < 0 ? (en ? `Over by ${window.fmtJpy(-series.remainingJpy)}` : `${window.fmtJpy(-series.remainingJpy)} 超過`) : (en ? `${window.fmtJpy(series.remainingJpy)} left` : `残 ${window.fmtJpy(series.remainingJpy)}`)}</small></div>
          <div class="budget-cap-track"><div class="budget-cap-fill ${capStateClass}" style="width:${capWidth}%;"></div></div>
          <div class="budget-hero-sub">${en ? `Daily Allowance: ${window.fmtJpy(series.dailyAllowanceJpy)}/d` : `1日あたり目安: ${window.fmtJpy(series.dailyAllowanceJpy)}/日`}</div>
        </div>
      `
      : `
        <div class="budget-hero-card">
          <div class="budget-hero-lbl">🎯 ${en ? "Target Budget Cap" : "目標予算上限"}</div>
          <div class="budget-hero-val" style="font-size:16px;color:var(--ink-muted);">${en ? "Not Set" : "未設定"}</div>
          <div class="budget-hero-sub">${en ? "Enter a Target Cap above to track burn-rate & daily allowance." : "上で目標上限を入力すると消化率ゲージが表示されます。"}</div>
        </div>
      `;

    const thirdCardHtml = b.pax > 1
      ? `
        <div class="budget-hero-card">
          <div class="budget-hero-lbl">👥 ${en ? `Per Person (${b.pax} Pax)` : `1名あたり（${b.pax}名）`}</div>
          <div class="budget-hero-val">${window.fmtJpy(b.perPaxFinal)}</div>
          <div class="budget-hero-sub">${window.fmtSgd(b.perPaxFinal)} / pax</div>
        </div>
      `
      : (series.peakDay
        ? `
          <div class="budget-hero-card clickable" onclick="openScheduleDayDetail(${series.peakDay.day})" title="${en ? "Open Peak Spend Day in Schedule" : "最高支出日のタイムラインを開く"}">
            <div class="budget-hero-lbl">🔥 ${en ? "Peak Spend Day →" : "最高支出日 →"}</div>
            <div class="budget-hero-val">Day ${series.peakDay.day} · ${window.fmtJpy(series.peakDay.total)}</div>
            <div class="budget-hero-sub">${window.escapeHtml(window.formatRegionLabel(series.peakDay.region || "", en))} (${window.fmtSgd(series.peakDay.total)})</div>
          </div>
        `
        : `
          <div class="budget-hero-card">
            <div class="budget-hero-lbl">🔥 ${en ? "Peak Spend Day" : "最高支出日"}</div>
            <div class="budget-hero-val">—</div>
            <div class="budget-hero-sub">¥0</div>
          </div>
        `);

    heroEl.innerHTML = `
      <div class="budget-hero-grid">
        <div class="budget-hero-card">
          <div class="budget-hero-lbl">💴 ${en ? "All-In Trip Total" : "最終総合計"}</div>
          <div class="budget-hero-val" style="color:var(--accent);">${window.fmtJpy(b.finalGrandTotalGroup)}</div>
          <div class="budget-hero-sub">${window.fmtSgd(b.finalGrandTotalGroup)} · ${daysList.length}${en ? "d" : "日間"}</div>
        </div>
        <div class="budget-hero-card">
          <div class="budget-hero-lbl">📅 ${en ? "Daily Average" : "1日あたり平均"}</div>
          <div class="budget-hero-val">${window.fmtJpy(series.dailyAvg)}</div>
          <div class="budget-hero-sub">${window.fmtSgd(series.dailyAvg)} / ${en ? "day" : "日"}</div>
        </div>
        ${thirdCardHtml}
        ${capCardHtml}
      </div>
    `;
  }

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

  const denom = b.finalGrandTotalGroup > 0 ? b.finalGrandTotalGroup : 1;
  const cats = [
    { label: en ? "🏨 Accommodations (Stay)" : "🏨 宿泊費 (Stay)", val: b.stayGroup, color: "#1E3A5F", tab: "hotels" },
    { label: en ? "🍱 Dining & Activities (Fun / Food)" : "🍱 食費・レジャー (Fun)", val: b.funGroup, color: "#D97706", tab: "gourmet" },
    { label: en ? "🚄 Flights, Passes & Transit (Travel)" : "🚄 航空券・鉄道・交通 (Travel)", val: b.travelGroup + b.railPassGroup + b.unmergedTransitGroup, color: "#246347", tab: "rail" },
    { label: en ? "🛍️ Shopping List (Net)" : "🛍️ 買い物リスト", val: b.shoppingNet, color: "#C83E2B", tab: "shopping" }
  ];

  const chartsEl = document.getElementById("budgetChartsGrid");
  if (chartsEl) {
    const r = 56;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const donutSegs = cats.map(c => {
      const ratio = b.finalGrandTotalGroup > 0 ? (c.val / denom) : 0;
      const len = ratio * circ;
      const seg = `<circle cx="78" cy="78" r="${r}" fill="none" stroke="${c.color}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 78 78)" style="cursor:pointer;" data-tab="${window.escapeAttr(c.tab)}" onclick="switchTabById(this.dataset.tab)"><title>${window.escapeHtml(c.label)}: ${window.fmtJpy(c.val)}</title></circle>`;
      offset += len;
      return seg;
    }).join("");

    const donutLegendHtml = cats.map(c => {
      const pct = b.finalGrandTotalGroup > 0 ? Math.round((c.val / denom) * 100) : 0;
      return `
        <button type="button" class="budget-legend-item" data-tab="${window.escapeAttr(c.tab)}" onclick="switchTabById(this.dataset.tab)">
          <span class="budget-legend-left"><span class="budget-legend-swatch" style="background:${c.color};"></span>${c.label}</span>
          <span>${pct}% · ${window.fmtJpy(c.val)}</span>
        </button>
      `;
    }).join("");

    const vItems = series.items || [];
    const maxVal = Math.max(1, series.maxDayTotal, series.dailyAvg);
    const svgW = Math.max(320, vItems.length * 32 + 24);
    const chartH = 140;
    const avgY = (chartH - Math.round((series.dailyAvg / maxVal) * (chartH - 12))).toFixed(1);
    const barW = Math.max(12, Math.min(24, Math.floor((svgW - 24) / Math.max(1, vItems.length)) - 6));

    const barsSvg = vItems.map((it, i) => {
      const x = 14 + i * ((svgW - 24) / Math.max(1, vItems.length));
      const hStay = Math.round((it.stay / maxVal) * (chartH - 12));
      const hTravel = Math.round((it.travel / maxVal) * (chartH - 12));
      const hFun = Math.round((it.fun / maxVal) * (chartH - 12));
      const yStay = chartH - hStay;
      const yTravel = yStay - hTravel;
      const yFun = yTravel - hFun;
      return `
        <g class="budget-bar-col" onclick="jumpToLinkedEntity('budget', { dayNum: ${it.day} })">
          <title>Day ${it.day} (${window.escapeHtml(it.region)}): ${window.fmtJpy(it.total)}</title>
          ${hStay > 0 ? `<rect x="${x.toFixed(1)}" y="${yStay}" width="${barW}" height="${hStay}" rx="2" fill="#1E3A5F"/>` : ""}
          ${hTravel > 0 ? `<rect x="${x.toFixed(1)}" y="${yTravel}" width="${barW}" height="${hTravel}" rx="2" fill="#246347"/>` : ""}
          ${hFun > 0 ? `<rect x="${x.toFixed(1)}" y="${yFun}" width="${barW}" height="${hFun}" rx="2" fill="#D97706"/>` : ""}
          <text x="${(x + barW / 2).toFixed(1)}" y="${chartH + 16}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink-muted)">D${it.day}</text>
        </g>
      `;
    }).join("");

    chartsEl.innerHTML = `
      <div class="budget-charts-grid">
        <div class="budget-chart-card">
          <h3><span>🍩 ${en ? "Category Split (Click to Open Tab)" : "カテゴリ別構成（クリックで該当タブへ）"}</span></h3>
          <div class="budget-donut-layout">
            <svg class="budget-donut-svg" viewBox="0 0 156 156" role="img" aria-label="Category budget donut chart">
              <circle cx="78" cy="78" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="18"/>
              ${donutSegs}
              <text x="78" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-muted)">${en ? "All-In" : "総合計"}</text>
              <text x="78" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">${window.fmtJpy(b.finalGrandTotalGroup)}</text>
            </svg>
            <div class="budget-donut-legend">${donutLegendHtml}</div>
          </div>
        </div>
        <div class="budget-chart-card">
          <h3>
            <span>📈 ${en ? "Daily Spend Velocity (Click Bar → Ledger)" : "日別支出推移（バークリックで台帳へ）"}</span>
            <span style="font-size:11px;font-weight:700;color:var(--ink-muted);">${en ? `Avg ${window.fmtJpy(series.dailyAvg)}/d` : `平均 ${window.fmtJpy(series.dailyAvg)}/日`}</span>
          </h3>
          <div class="budget-velocity-wrap">
            <svg class="budget-velocity-svg" viewBox="0 0 ${svgW} ${chartH + 24}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Daily spend velocity chart">
              <line x1="10" y1="${avgY}" x2="${svgW - 10}" y2="${avgY}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.75"/>
              ${barsSvg}
            </svg>
          </div>
          <div class="budget-velocity-legend">
            <span><span class="budget-legend-swatch" style="display:inline-block;background:#1E3A5F;margin-right:4px;"></span>${en ? "Stay" : "宿泊"}</span>
            <span><span class="budget-legend-swatch" style="display:inline-block;background:#246347;margin-right:4px;"></span>${en ? "Travel" : "交通"}</span>
            <span><span class="budget-legend-swatch" style="display:inline-block;background:#D97706;margin-right:4px;"></span>${en ? "Dining & Fun" : "食・遊"}</span>
            <span style="color:var(--accent);">--- ${en ? "Daily Avg" : "日平均"}</span>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("categoryBars").innerHTML = cats.map(c => {
    const pct = b.finalGrandTotalGroup > 0 ? Math.round((c.val / denom) * 100) : 0;
    return `
      <div class="bar-row">
        <div class="bar-label"><span>${c.label}</span><span>${window.fmtJpy(c.val)} (${window.fmtSgd(c.val)} • ${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${c.color};"></div></div>
      </div>
    `;
  }).join("");

  const regional = window.computeRegionalGroundSpend(daysList, {
    stayMult: b.stayMult,
    personMult: b.personMult,
    railPassGroup: b.railPassGroup,
    intercityLabel: en ? "✈️ Intercity, Airport & Rail Pass" : "✈️ 空港・都市間移動・鉄道パス",
    formatLabel: (reg) => window.formatRegionLabel(reg, en),
    defaultLabel: en ? "Japan" : "日本"
  });
  document.getElementById("regionalBars").innerHTML = regional.entries.map(entry => `
      <div class="bar-row">
        <div class="bar-label"><span>${window.escapeHtml(entry.label)}</span><span>${window.fmtJpy(entry.amount)} (${window.fmtSgd(entry.amount)} • ${entry.pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${entry.pct}%;background:var(--indigo);"></div></div>
      </div>
    `).join("");
};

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

  const itinJpy = document.getElementById("budgetItineraryGrandTotalJpy");
  const itinSgd = document.getElementById("budgetItineraryGrandTotalSgd");
  if (itinJpy) itinJpy.textContent = window.fmtJpy(b.itineraryBaselineGroup);
  if (itinSgd) itinSgd.textContent = window.fmtSgd(b.itineraryBaselineGroup);

  const finalJpy = document.getElementById("budgetFinalGrandTotalJpy");
  const finalSgd = document.getElementById("budgetFinalGrandTotalSgd");
  if (finalJpy) finalJpy.textContent = window.fmtJpy(b.finalGrandTotalGroup);
  if (finalSgd) finalSgd.textContent = window.fmtSgd(b.finalGrandTotalGroup);

  const paxJpy = document.getElementById("budgetFinalPerPaxJpy");
  const paxSgd = document.getElementById("budgetFinalPerPaxSgd");
  if (paxJpy) paxJpy.textContent = `${window.fmtJpy(b.perPaxFinal)} / pax`;
  if (paxSgd) paxSgd.textContent = `${window.fmtSgd(b.perPaxFinal)} / pax`;

  const leadEl = document.getElementById("budgetAnalyticsLead");
  if (leadEl) {
    const en = window.isEn();
    leadEl.innerHTML = en
      ? `Itinerary Baseline: <strong>${window.fmtJpy(b.itineraryBaselineGroup)}</strong>${b.unmergedTransitGroup > 0 ? ` + Unmerged Local Transit: <strong>${window.fmtJpy(b.unmergedTransitGroup)}</strong>` : ""} + Shopping (Net): <strong>${window.fmtJpy(b.shoppingNet)}</strong> = <strong>Final Grand Total: ${window.fmtJpy(b.finalGrandTotalGroup)} (${window.fmtSgd(b.finalGrandTotalGroup)})</strong>${b.pax > 1 ? ` • <strong>Per Person (${b.pax} Pax): ${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)})</strong>` : ""}.`
      : `旅程基本予算：<strong>${window.fmtJpy(b.itineraryBaselineGroup)}</strong>${b.unmergedTransitGroup > 0 ? ` ＋ 未合算現地交通：<strong>${window.fmtJpy(b.unmergedTransitGroup)}</strong>` : ""} ＋ 買い物合計：<strong>${window.fmtJpy(b.shoppingNet)}</strong> ＝ <strong>最終総合計：${window.fmtJpy(b.finalGrandTotalGroup)} (${window.fmtSgd(b.finalGrandTotalGroup)})</strong>${b.pax > 1 ? ` • <strong>1名あたり（${b.pax}名）：${window.fmtJpy(b.perPaxFinal)} (${window.fmtSgd(b.perPaxFinal)})</strong>` : ""}。`;
  }
};
