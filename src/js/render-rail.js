// Tab 5: Dynamic Rail Pass & Ground Transport Optimizer UI (delegates pure math to src/domain/rail-engine.js)

(function() {
  window.computeRailPassMetrics = function() {
    return window.computeRailPassMetricsPure({
      days: (window.curData().days) || [],
      catalog: window.JR_PASS_CATALOG || [],
      lang: (state && state.lang) || "en",
      selectedPassId: (state && state.selectedPassId) || "none",
      passStartDay: (state && state.passStartDay) || 1,
      customPassPrice: state ? state.customPassPrice : null
    });
  };

  window.selectJapanPass = function(passId) {
    state.selectedPassId = passId;
    state.customPassPrice = null;
    const daysLen = ((window.curData().days) || []).length || 1;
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
      state.customPassPrice = Math.max(0, Number(val) || 0);
    }
    window.saveState();
    window.refreshActiveViews();
  };

  window.updateRailDayFare = function(idx, kind, val) {
    const num = Math.max(0, Number(val) || 0);
    [state.dataEn.days, state.dataJa.days].forEach(arr => {
      const d = arr[idx];
      if (!d) return;
      const curJr = Math.max(0, Number(d.jrOnly) || 0);
      const curAll = Math.max(curJr, Number(d.totalAllLegs) || 0);
      const curNonJr = Math.max(0, curAll - curJr);
      if (kind === "jr") {
        d.jrOnly = num;
        d.totalAllLegs = num + curNonJr;
      } else {
        d.totalAllLegs = curJr + num;
      }
    });
    window.saveState();
    window.refreshActiveViews();
  };

  window.applyPassWindowToSchedule = function() {
    const en = window.isEn();
    const m = window.computeRailPassMetrics();
    const s = m.currentEval.startDay;
    const e = m.currentEval.endDay;
    const hasPass = m.passObj.days > 0;
    [state.dataEn.days, state.dataJa.days].forEach(arr => {
      if (!Array.isArray(arr)) return;
      arr.forEach((d, idx) => {
        const ev = window.evaluateRailDay(d, m.passObj, s, e, m.dayRegions && m.dayRegions[idx]);
        d.passCovered = hasPass ? (ev.inWindow && ev.scopeOk) : false;
      });
    });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(hasPass
      ? (en ? `🚄 Synced ${m.passObj.nameEn.split("(")[0].trim()} (Days ${s}–${e}) to Daily Schedule` : `🚄 パス適用期間（Day ${s}〜${e}）を日別スケジュールへ反映しました`)
      : (en ? "🎫 Cleared active Rail Pass flags on Daily Schedule" : "🎫 パス適用フラグを解除しました"));
  };

  window.syncRailFaresToBudget = function(opts) {
    const options = opts || {};
    const en = window.isEn();
    const m = window.computeRailPassMetrics();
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
          ? `${pName} costs ${diffStr} more than buying point-to-point tickets. Sync it to Tab 4 Budget anyway?`
          : `「${pName}」は個別購入より ${diffStr} 割高です。このままタブ4予算台帳へ反映しますか？`,
        function() {
          window.syncRailFaresToBudget({ force: true });
        },
        en ? "Sync Anyway" : "このまま反映"
      );
      return;
    }

    window.pushUndoSnapshot("Sync rail fares to budget");
    [state.dataEn.days, state.dataJa.days].forEach(arr => {
      if (!Array.isArray(arr)) return;
      arr.forEach((d, idx) => {
        const ev = window.evaluateRailDay(d, passObj, startDay, endDay, dayRegions && dayRegions[idx]);
        const synced = window.computeSyncedDayTravel(d, ev, passObj, passPrice, startDay);
        d.travelBase = synced.travelBase;
        d.passCovered = synced.passCovered;
        d._syncedPassCost = synced._syncedPassCost;
        d._syncedRailYouPay = synced._syncedRailYouPay;
      });
    });

    state.syncedRailPassCost = hasPass ? Math.max(0, Math.round(Number(passPrice) || 0)) : 0;
    state.syncedRailPassNameEn = hasPass ? (passObj.nameEn || null) : null;
    state.syncedRailPassNameJa = hasPass ? (passObj.nameJa || null) : null;

    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (hasPass ? "🔄 Synced Rail Pass & out-of-pocket fares into Tab 4 Budget!" : "🔄 Synced point-to-point fares into Tab 4 Budget!")
      : (hasPass ? "🔄 鉄道パスと実質交通費をタブ4予算台帳へ反映しました！" : "🔄 個別きっぷ交通費をタブ4予算台帳へ反映しました！"));
  };

  window.clearSyncedRailPass = function() {
    state.selectedPassId = "none";
    state.customPassPrice = null;
    window.syncRailFaresToBudget({ force: true });
  };

  window.pullScheduleTravelToRail = function() {
    const en = window.isEn();
    window.pushUndoSnapshot("Pull schedule travel to rail");
    let updated = 0;
    [state.dataEn.days, state.dataJa.days].forEach(arr => {
      if (!Array.isArray(arr)) return;
      arr.forEach(d => {
        const tb = Math.max(0, Math.round(Number(d.travelBase) || 0));
        if ((Number(d.jrOnly) || 0) === 0 && (Number(d.totalAllLegs) || 0) === 0 && tb > 0) {
          let jrSum = 0;
          let nonJrSum = 0;
          const legs = Array.isArray(d.legs) ? d.legs : [];
          legs.forEach(l => {
            const meta = typeof window.parseTransitLegMeta === "function" ? window.parseTransitLegMeta(l) : { fare: 0, kind: "nonJr" };
            if (meta.fare > 0) {
              if (meta.kind === "jr") jrSum += meta.fare;
              else nonJrSum += meta.fare;
            }
          });
          if (jrSum + nonJrSum > 0) {
            d.jrOnly = jrSum;
            d.totalAllLegs = jrSum + nonJrSum;
          } else {
            const hint = typeof window.parseTransitLegMeta === "function" ? window.parseTransitLegMeta(`${d.routeJp || ""} ${d.routeEn || ""}`) : { kind: "nonJr" };
            d.jrOnly = hint.kind === "jr" ? tb : 0;
            d.totalAllLegs = tb;
          }
          updated++;
        }
      });
    });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (updated > 0 ? "⚡ Imported Schedule travel fares into Rail Pass Optimizer!" : "✓ Rail Pass fares are already populated")
      : (updated > 0 ? "⚡ 日別スケジュールの交通費をシミュレーターへ取り込みました！" : "✓ 運賃データはすでに入力済みです"));
  };

  window.renderRailTable = function() {
    const en = window.isEn();
    const daysList = (window.curData().days) || [];
    const m = window.computeRailPassMetrics();
    const { passObj, passPrice, currentEval, noPassEval, bestAlt } = m;

    const titleEl = document.getElementById("railTabTitle");
    const leadEl = document.getElementById("railTabLead");
    if (titleEl) {
      titleEl.textContent = en
        ? "🚄 Rail Pass & Ground Transport Optimizer"
        : "🚄 鉄道パス＆現地交通費 最適化シミュレーター";
    }
    if (leadEl) {
      leadEl.innerHTML = en
        ? `Compare your selected pass against individual tickets across this <strong>${daysList.length}-day itinerary</strong>. Edit per-day JR vs Non-JR fares directly in the ledger below to simulate any custom Japan route.`
        : `現在の <strong>${daysList.length}日間ルート</strong> におけるJR運賃とJR以外の現地交通費（バス・私鉄・フェリー・ロープウェー等）をリアルタイム比較できます。下の表で各日の金額を直接編集可能です。`;
    }

    const activeName = en ? passObj.nameEn : passObj.nameJa;
    const hasPass = passObj.days > 0;
    const passBeatsPoint = hasPass && currentEval.netSavings > 0;

    // Strategy Card 1: Selected Pass Strategy
    const card1Html = hasPass ? `
      <div class="strategy-card ${passBeatsPoint ? "optimal" : ""}">
        <span class="strategy-badge" style="background:${passBeatsPoint ? "var(--forest)" : "var(--indigo)"};color:#FFF;">
          ${passBeatsPoint ? (en ? "★ Selected Pass Saves Money" : "★ パス利用がお得") : (en ? "Option 1: Selected Pass" : "プラン①：選択中のパス")}
        </span>
        <h3 style="font-size:15.5px;margin-bottom:6px;">${window.escapeHtml(activeName)}</h3>
        <div style="font-size:23px;font-weight:800;color:${passBeatsPoint ? "var(--forest)" : "var(--ink)"};margin:6px 0;">
          ${window.fmtJpy(currentEval.totalWithPass)} <small style="font-size:12.5px;color:var(--ink-muted);">(${window.fmtSgd(currentEval.totalWithPass)})</small>
        </div>
        <ul style="font-size:12px;color:var(--ink-muted);padding-left:18px;line-height:1.6;">
          <li><strong>${en ? `Window (Days ${currentEval.startDay}–${Math.min(daysList.length, currentEval.endDay)}):` : `適用期間（Day ${currentEval.startDay}〜${Math.min(daysList.length, currentEval.endDay)}）：`}</strong> ${en ? `Pass cost ${window.fmtJpy(passPrice)} covers ${window.fmtJpy(currentEval.coveredJrSum)} of JR/transit fares` : `パス代 ${window.fmtJpy(passPrice)} で対象運賃 ${window.fmtJpy(currentEval.coveredJrSum)} をカバー`}</li>
          <li><strong>${en ? "Out-of-Pocket Non-Covered Fares:" : "パス対象外（期間外JR＋私鉄/バス等）："}</strong> ${window.fmtJpy(currentEval.outOfPocketJrSum + currentEval.outOfPocketNonJrSum)}</li>
          <li><strong>${en ? "Net Difference vs Point-to-Point:" : "通常きっぷとの差額："}</strong> <strong style="color:${passBeatsPoint ? "var(--forest)" : "var(--accent)"};">${currentEval.netSavings >= 0 ? (en ? `Save ${window.fmtJpy(currentEval.netSavings)}` : `${window.fmtJpy(currentEval.netSavings)} お得`) : (en ? `Costs ${window.fmtJpy(Math.abs(currentEval.netSavings))} more` : `${window.fmtJpy(Math.abs(currentEval.netSavings))} 割高`)}</strong></li>
        </ul>
      </div>
    ` : `
      <div class="strategy-card optimal">
        <span class="strategy-badge" style="background:var(--forest);color:#FFF;">★ ${en ? "Active Strategy: Pay-As-You-Go" : "現在採用中：パスなし（都度払い）"}</span>
        <h3 style="font-size:15.5px;margin-bottom:6px;">${en ? "Point-to-Point Tickets & IC Card (No JR Pass)" : "個別きっぷ・交通系ICカード利用"}</h3>
        <div style="font-size:23px;font-weight:800;color:var(--forest);margin:6px 0;">
          ${window.fmtJpy(noPassEval.allSum)} <small style="font-size:12.5px;color:var(--ink-muted);">(${window.fmtSgd(noPassEval.allSum)})</small>
        </div>
        <ul style="font-size:12px;color:var(--ink-muted);padding-left:18px;line-height:1.6;">
          <li><strong>${en ? "JR Rail Fares:" : "JR区間運賃計："}</strong> ${window.fmtJpy(noPassEval.jrSum)}</li>
          <li><strong>${en ? "Non-JR (Metro, Buses, Ferries, Ropeways):" : "JR以外（地下鉄・バス・フェリー等）："}</strong> ${window.fmtJpy(noPassEval.nonJrSum)}</li>
          <li>${en ? "Ideal when regional/island travel relies mostly on buses, ferries, flights, or short rail hops." : "JR線の長距離乗車が少ない旅程・沖縄や都市型観光に最適です。"}</li>
        </ul>
      </div>
    `;

    // Strategy Card 2: No Rail Pass Benchmark
    const card2Html = `
      <div class="strategy-card ${hasPass && !passBeatsPoint ? "optimal" : ""}">
        <span class="strategy-badge" style="background:#E2E8F0;color:#334155;">${en ? "Benchmark: No Rail Pass (Point-to-Point)" : "比較基準：パスなし（全区間個別購入）"}</span>
        <h3 style="font-size:15.5px;margin-bottom:6px;">${en ? `All ${daysList.length} Days Individual Fares` : `全${daysList.length}日間 通常きっぷ＋現地交通`}</h3>
        <div style="font-size:23px;font-weight:800;color:var(--ink);margin:6px 0;">
          ${window.fmtJpy(noPassEval.allSum)} <small style="font-size:12.5px;color:var(--ink-muted);">(${window.fmtSgd(noPassEval.allSum)})</small>
        </div>
        <ul style="font-size:12px;color:var(--ink-muted);padding-left:18px;line-height:1.6;">
          <li><strong>${en ? "JR Fares Total:" : "JR運賃合計："}</strong> ${window.fmtJpy(noPassEval.jrSum)}</li>
          <li><strong>${en ? "Non-JR Transit Total:" : "JR以外の交通費："}</strong> ${window.fmtJpy(noPassEval.nonJrSum)}</li>
          <li><strong>${en ? "Verdict:" : "判定："}</strong> ${noPassEval.jrSum === 0
            ? (en ? "No JR rail legs in this itinerary — IC card / local passes apply." : "この旅程にJR長距離区間はありません（バス・フェリー・地下鉄中心）。")
            : (hasPass && passBeatsPoint
              ? (en ? `Buying individual tickets costs ${window.fmtJpy(currentEval.netSavings)} more than your pass.` : `個別購入より選択パスのほうが ${window.fmtJpy(currentEval.netSavings)} お得です。`)
              : (en ? "Point-to-point tickets / SmartEX beat buying an expensive rail pass here." : "パスを購入するより個別きっぷ・Suica払いが経済的です。"))}</li>
        </ul>
      </div>
    `;

    // Strategy Card 3: Best Alternative Pass Suggestion
    const altBeatsZero = bestAlt && bestAlt.eval.netSavings > 0;
    const altName = bestAlt ? (en ? bestAlt.pass.nameEn : bestAlt.pass.nameJa) : "";
    const card3Html = bestAlt ? `
      <div class="strategy-card ${!passBeatsPoint && altBeatsZero ? "optimal" : ""}">
        <span class="strategy-badge" style="background:var(--gold-soft);color:#92400E;">${en ? "Smart Catalog Recommendation" : "カタログ最適候補の自動提案"}</span>
        <h3 style="font-size:15.5px;margin-bottom:6px;">${altBeatsZero ? window.escapeHtml(altName) : (en ? "Point-to-Point Beats Other Passes" : "他のパスより個別きっぷが優位")}</h3>
        <div style="font-size:23px;font-weight:800;color:#B45309;margin:6px 0;">
          ${altBeatsZero ? window.fmtJpy(bestAlt.eval.totalWithPass) : window.fmtJpy(noPassEval.allSum)}
          <small style="font-size:12.5px;color:var(--ink-muted);">(${window.fmtSgd(altBeatsZero ? bestAlt.eval.totalWithPass : noPassEval.allSum)})</small>
        </div>
        <ul style="font-size:12px;color:var(--ink-muted);padding-left:18px;line-height:1.6;">
          ${altBeatsZero ? `
            <li><strong>${en ? `Best Window (Days ${bestAlt.eval.startDay}–${Math.min(daysList.length, bestAlt.eval.endDay)}):` : `最適開始日（Day ${bestAlt.eval.startDay}〜${Math.min(daysList.length, bestAlt.eval.endDay)}）：`}</strong> ${en ? `Covers ${window.fmtJpy(bestAlt.eval.coveredJrSum)} vs ${window.fmtJpy(bestAlt.pass.price)} pass` : `対象JR運賃 ${window.fmtJpy(bestAlt.eval.coveredJrSum)}（パス代 ${window.fmtJpy(bestAlt.pass.price)}）`}</li>
            <li><strong>${en ? "Net Savings vs Individual Tickets:" : "通常きっぷ比："}</strong> <strong style="color:var(--forest);">${en ? `Save ${window.fmtJpy(bestAlt.eval.netSavings)}` : `${window.fmtJpy(bestAlt.eval.netSavings)} お得`}</strong></li>
            <li><button type="button" class="btn" style="padding:3px 9px;font-size:11px;margin-top:4px;" data-pass-id="${window.escapeAttr(bestAlt.pass.id)}" data-start-day="${bestAlt.eval.startDay}" onclick="switchToRecommendedPass(this.dataset.passId, Number(this.dataset.startDay))">⚡ ${en ? "Switch to This Pass" : "このパスに切替"}</button></li>
          ` : `
            <li>${en ? `Across all ${daysList.length} days, JR fares total ${window.fmtJpy(noPassEval.jrSum)} — no alternative pass yields net savings.` : `全${daysList.length}日間のJR運賃計は ${window.fmtJpy(noPassEval.jrSum)} のため、他パスを購入するメリットはありません。`}</li>
          `}
        </ul>
      </div>
    ` : "";

    document.getElementById("railStrategyCards").innerHTML = card1Html + card2Html + card3Html;

    // Pass Selector + Editable Pass Price + Start Day Selector
    const passOptionsHtml = (window.JR_PASS_CATALOG || []).map(p =>
      `<option value="${window.escapeAttr(p.id)}" ${p.id === passObj.id ? "selected" : ""}>${window.escapeHtml(en ? p.nameEn : p.nameJa)} (${window.fmtJpy(p.price)})</option>`
    ).join("");

    document.getElementById("passSimLabel").innerHTML = `
      🎛️ ${en ? "Pass:" : "周遊パス:"}
      <select class="search-input" style="margin-left:4px;font-weight:700;min-width:240px;" onchange="selectJapanPass(this.value)">
        ${passOptionsHtml}
      </select>
      <span style="margin-left:8px;font-size:12px;">${en ? "Pass Price (¥):" : "パス価格 (¥):"}</span>
      <input type="number" class="editable-num" style="width:88px;" value="${passPrice}" step="500" min="0"
        onchange="updateCustomPassPrice(this.value)" title="${en ? "Edit pass price if promo or updated fare applies" : "実購入価格に合わせて変更可能"}">
    `;

    document.getElementById("passSimSub").textContent = hasPass
      ? (en ? `${passObj.days}-Day Window` : `${passObj.days}日間有効`)
      : (en ? "No Pass Selected" : "パス未選択");

    const sel = document.getElementById("passStartSelect");
    if (sel) {
      if (!hasPass) {
        sel.innerHTML = `<option value="1">${en ? "No Pass Activation Window Needed" : "パス適用期間なし"}</option>`;
        sel.disabled = true;
      } else {
        sel.disabled = false;
        let optsHtml = "";
        for (let s = 1; s <= daysList.length; s++) {
          const eDay = Math.min(daysList.length, s + passObj.days - 1);
          const d1 = daysList[s - 1] ? String(daysList[s - 1].date || "").slice(5) : "";
          const d2 = daysList[eDay - 1] ? String(daysList[eDay - 1].date || "").slice(5) : "";
          optsHtml += `<option value="${s}" ${s === currentEval.startDay ? "selected" : ""}>${en ? `Activate Day ${s} → Day ${eDay} (${d1}–${d2})` : `Day ${s}〜Day ${eDay} 開始 (${d1}〜${d2})`}</option>`;
        }
        sel.innerHTML = optsHtml;
      }
    }

    const applyBtn = document.getElementById("btnApplyPassWindow");
    if (applyBtn) applyBtn.textContent = en ? "✓ Sync Window to Schedule" : "✓ 日別スケジュールへ反映";
    const syncBudgetBtn = document.getElementById("btnSyncRailToBudget");
    if (syncBudgetBtn) syncBudgetBtn.textContent = en ? "🔄 Sync Rail Fares → Tab 4 Budget" : "🔄 実質交通費を予算表へ反映";

    const coveredLblEn = passObj.nonJr ? "Covered Transit Fares" : "Covered JR Fares";
    const coveredLblJa = passObj.nonJr ? "対象交通費" : "対象JR運賃";
    const schedTravelSum = daysList.reduce((s, d) => s + Math.max(0, Math.round(Number(d.travelBase) || 0)), 0);
    const pullBtnHtml = (noPassEval.allSum === 0 && schedTravelSum > 0)
      ? ` <button type="button" class="btn btn-primary" style="padding:3px 9px;font-size:11.5px;margin-left:6px;" onclick="pullScheduleTravelToRail()">⚡ ${en ? `Pull ${window.fmtJpy(schedTravelSum)} from Tab 2 Schedule` : `タブ2交通費 (${window.fmtJpy(schedTravelSum)}) を取込`}</button>`
      : "";

    document.getElementById("passSimSummary").innerHTML = (hasPass
      ? (en
        ? `Simulating <strong>${window.escapeHtml(activeName)}</strong> on <strong>Day ${currentEval.startDay}–${Math.min(daysList.length, currentEval.endDay)}</strong>: ${coveredLblEn} = <strong>${window.fmtJpy(currentEval.coveredJrSum)}</strong> vs Pass Price = <strong>${window.fmtJpy(passPrice)}</strong> (${currentEval.netSavings >= 0 ? `<strong style="color:var(--forest);">Save ${window.fmtJpy(currentEval.netSavings)} (${window.fmtSgd(currentEval.netSavings)})</strong>` : `<strong style="color:var(--accent);">Point-to-point is cheaper by ${window.fmtJpy(Math.abs(currentEval.netSavings))}</strong>`}). All-In Ground Transit = <strong>${window.fmtJpy(currentEval.totalWithPass)} (${window.fmtSgd(currentEval.totalWithPass)})</strong>.`
        : `<strong>${window.escapeHtml(activeName)}</strong> を <strong>Day ${currentEval.startDay}〜Day ${Math.min(daysList.length, currentEval.endDay)}</strong> で試算：${coveredLblJa} <strong>${window.fmtJpy(currentEval.coveredJrSum)}</strong> vs パス代 <strong>${window.fmtJpy(passPrice)}</strong>（${currentEval.netSavings >= 0 ? `<strong style="color:var(--forest);">${window.fmtJpy(currentEval.netSavings)} (${window.fmtSgd(currentEval.netSavings)}) お得</strong>` : `<strong style="color:var(--accent);">通常購入の方が ${window.fmtJpy(Math.abs(currentEval.netSavings))} お得</strong>`}）。交通費合計 ＝ <strong>${window.fmtJpy(currentEval.totalWithPass)} (${window.fmtSgd(currentEval.totalWithPass)})</strong>`)
      : (en
        ? `No Rail Pass active. Total point-to-point ground transit across all ${daysList.length} days = <strong>${window.fmtJpy(noPassEval.allSum)} (${window.fmtSgd(noPassEval.allSum)})</strong>.`
        : `鉄道パスなし。全${daysList.length}日間の現地交通費合計 ＝ <strong>${window.fmtJpy(noPassEval.allSum)} (${window.fmtSgd(noPassEval.allSum)})</strong>`)) + pullBtnHtml;

    document.getElementById("railTableHead").innerHTML = en ? `
      <tr>
        <th>Day</th><th>Date</th><th>Itinerary</th><th>Legs Breakdown</th><th>Pass Status</th>
        <th class="num-col">JR Fare (¥)</th><th class="num-col">Non-JR / Local (¥)</th><th class="num-col">All Legs (¥)</th><th class="num-col">Out-of-Pocket (¥)</th>
      </tr>
    ` : `
      <tr>
        <th>Day</th><th>日付</th><th>旅程</th><th>移動区間</th><th>パス適用</th>
        <th class="num-col">JR運賃 (¥)</th><th class="num-col">JR以外 (¥)</th><th class="num-col">全区間計 (¥)</th><th class="num-col">実質自己負担 (¥)</th>
      </tr>
    `;

    document.getElementById("railTableBody").innerHTML = daysList.map((d, idx) => {
      const ev = window.evaluateRailDay(d, passObj, currentEval.startDay, currentEval.endDay, m.dayRegions && m.dayRegions[idx]);
      let statusBadgeHtml;
      const winDayNum = d.day - currentEval.startDay + 1;
      if (ev.inWindow && ev.scopeOk && (ev.coveredJr > 0 || ev.coveredNonJr > 0)) {
        statusBadgeHtml = `<span class="pass-badge">✓ ${en ? `Covered (${winDayNum}/${passObj.days})` : `適用 (${winDayNum}/${passObj.days})`}</span>`;
      } else if (ev.inWindow && ev.scopeOk) {
        statusBadgeHtml = `<span class="pass-window-muted">${en ? `Day ${winDayNum}/${passObj.days} (${passObj.nonJr ? "No Eligible Fare" : "Non-JR Only"})` : `${winDayNum}/${passObj.days}日目 (${passObj.nonJr ? "対象外運賃" : "JR区間なし"})`}</span>`;
      } else if (ev.inWindow && !ev.scopeOk && (ev.jr > 0 || (passObj.nonJr && ev.nonJr > 0))) {
        const outLbl = passObj.nonJr ? (en ? "Non-Subway / Excluded" : "対象外路線") : (en ? "Out of Area" : "対象外エリア");
        statusBadgeHtml = `<span class="leg-chip non-jr" style="font-size:11px;padding:2px 7px;">${outLbl}</span>`;
      } else {
        statusBadgeHtml = `<span style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">${en ? "IC / Ticket" : "通常・IC"}</span>`;
      }

      return `
        <tr>
          <td><strong>Day ${d.day}</strong></td>
          <td style="white-space:nowrap;">${window.escapeHtml(d.date)} (${window.escapeHtml(d.dow)})</td>
          <td><strong>${window.escapeHtml(d.routeJp)}</strong></td>
          <td style="font-size:12px;color:var(--ink-muted);">${(d.legs || []).map(l => window.escapeHtml(l)).join(en ? " / " : " ／ ")}</td>
          <td>${statusBadgeHtml}</td>
          <td class="num-col"><input type="number" class="editable-num" value="${ev.jr}" min="0" step="100" onchange="updateRailDayFare(${idx}, 'jr', this.value)"></td>
          <td class="num-col"><input type="number" class="editable-num" value="${ev.nonJr}" min="0" step="100" onchange="updateRailDayFare(${idx}, 'nonJr', this.value)"></td>
          <td class="num-col">${window.fmtJpy(ev.all)}</td>
          <td class="num-col"><strong>${window.fmtJpy(ev.youPay)}</strong></td>
        </tr>
      `;
    }).join("");

    document.getElementById("railTableFoot").innerHTML = `
      <tr style="background:var(--surface-alt);font-weight:800;">
        <td colspan="5">${en ? `Total (${daysList.length} Days${hasPass ? ` • Includes ${window.fmtJpy(passPrice)} Pass` : ""})` : `合計 (${daysList.length}日間${hasPass ? ` • パス代 ${window.fmtJpy(passPrice)} 込` : ""})`}</td>
        <td class="num-col">${window.fmtJpy(currentEval.jrSum)}</td>
        <td class="num-col">${window.fmtJpy(currentEval.nonJrSum)}</td>
        <td class="num-col">${window.fmtJpy(currentEval.allSum)}</td>
        <td class="num-col" style="color:var(--forest);">${window.fmtJpy(currentEval.totalWithPass)}<br><small style="font-weight:600;">${window.fmtSgd(currentEval.totalWithPass)}</small></td>
      </tr>
    `;
  };
})();
