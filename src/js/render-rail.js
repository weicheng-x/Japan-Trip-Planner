// Tab 5: Dynamic Rail Pass & Ground Transport Optimizer UI (delegates pure math to src/domain/rail-engine.js)

(function() {
  window.renderRailTable = function() {
    const en = window.isEn();
    const daysList = (window.curData().days) || [];
    const m = window.computeRailPassMetrics();
    const { passObj, passPrice, currentEval, noPassEval, alternatives, bestWindow } = m;
    const t = (a,b) => en ? a : b;
    const yen = window.fmtJpy;
    const hasPass = passObj.days > 0;
    const tickets = t("Individual tickets", "個別きっぷ");
    const options = [{ id: "none", name: tickets, ev: noPassEval, selected: !hasPass }];
    function addPass(pass, ev, selected = false) {
      options.push({ id: pass.id, name: t(pass.nameEn, pass.nameJa), ev, selected });
    }
    if (hasPass) {
      addPass(passObj, currentEval, true);
      if (bestWindow.netSavings > currentEval.netSavings) addPass(passObj, bestWindow);
    }
    alternatives.forEach(alt => addPass(alt.pass, alt.eval));
    options.sort((a,b) => a.ev.totalWithPass - b.ev.totalWithPass);
    const best = options[0];
    const saved = yen(best.ev.netSavings);
    const verdict = !noPassEval.allSum ? t("Enter daily fares below to compare passes.", "日別運賃を入力するとパスを比較できます。")
      : best.id === "none" ? t("Individual tickets are the cheapest option.", "個別きっぷが最安です。")
      : t(`Save ${saved} with ${best.name} from Day ${best.ev.startDay}.`, `Day ${best.ev.startDay} から${best.name}で ${saved} お得です。`);
    document.getElementById("railTabTitle").textContent = t("Rail passes", "鉄道パス");
    document.getElementById("railTabLead").textContent = verdict;

    function row({id, name, ev, selected}) {
      const diff = yen(Math.abs(ev.netSavings));
      const status = ev.netSavings > 0 ? t(`Save ${diff}`, `${diff} お得`)
        : ev.netSavings < 0 ? t(`${diff} more`, `${diff} 割高`) : t("Ticket price","通常料金");
      const note = id === "none"
        ? `JR ${yen(ev.jrSum)} · ${t("Local","その他")} ${yen(ev.nonJrSum)}`
        : `D${ev.startDay}–${Math.min(ev.endDay,daysList.length)} · ${t("Pass","パス")} ${yen(ev.coveredJrSum-ev.netSavings)} · ${t("Covered","対象")} ${yen(ev.coveredJrSum)} · ${t("Extra fares","対象外")} ${yen(ev.allSum-ev.coveredJrSum)}`;
      return `<div class="pass-row">
        <div><strong>${window.escapeHtml(name)}</strong><small>${note}</small></div>
        <div class="pass-total"><strong>${yen(ev.totalWithPass)}</strong><small>${window.fmtSgd(ev.totalWithPass)}</small></div>
        <div class="pass-diff ${ev.netSavings > 0 ? "saving" : ""}">${status}</div>
        ${selected ? `<span class="pass-selected">${t("Selected","選択中")}</span>` :
          `<button class="btn" data-pass-id="${window.escapeAttr(id)}" data-start-day="${Number(ev.startDay)}"
            onclick="if (this.dataset.passId === state.selectedPassId) updatePassStartDay(this.dataset.startDay); else switchToRecommendedPass(this.dataset.passId, Number(this.dataset.startDay))">${t("Select","選択")}</button>`}
      </div>`;
    }
    const compare = document.getElementById("railStrategyCards");
    const open = compare.querySelector?.("details")?.open;
    const visible = options.filter((o,i) => o.selected || o.id === "none" || i < 2 || o.id === m.bestAlt?.pass.id);
    const rest = options.filter(o => !visible.includes(o));
    compare.innerHTML = visible.map(row).join("") + (rest.length ? `<details ${open ? "open" : ""}>
      <summary>${t("Other passes","その他のパス")} (${rest.length})</summary>${rest.map(row).join("")}</details>` : "");

    // Pass Selector + Editable Pass Price + Start Day Selector
    const passOptionsHtml = (window.JR_PASS_CATALOG || []).map(p =>
      `<option value="${window.escapeAttr(p.id)}" ${p.id === passObj.id ? "selected" : ""}>${window.escapeHtml(en ? p.nameEn : p.nameJa)} (${window.fmtJpy(p.price)})</option>`
    ).join("");

    document.getElementById("passSimLabel").innerHTML = `
      ${en ? "Compare" : "比較"}
      <select class="search-input" style="margin-left:4px;font-weight:700;min-width:240px;" onchange="selectJapanPass(this.value)">
        ${passOptionsHtml}
      </select>
      <span style="margin-left:8px;font-size:12px;">${en ? "Price (¥)" : "パス価格 (¥):"}</span>
      <input type="number" ${hasPass ? "" : "disabled"} class="editable-num" style="width:88px;" value="${passPrice}" step="500" min="0"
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
          const dates = d1 && d2 ? window.escapeHtml(` (${d1}–${d2})`) : "";
          optsHtml += `<option value="${s}" ${s === currentEval.startDay ? "selected" : ""}>${en ? `Activate Day ${s} → Day ${eDay}` : `Day ${s}〜Day ${eDay} 開始`}${dates}</option>`;
        }
        sel.innerHTML = optsHtml;
      }
    }

    const applyBtn = document.getElementById("btnApplyPassWindow");
    if (applyBtn) applyBtn.textContent = en ? "Apply to itinerary" : "日程へ反映";
    const syncBudgetBtn = document.getElementById("btnSyncRailToBudget");
    if (syncBudgetBtn) syncBudgetBtn.textContent = en ? "Sync fares to budget" : "運賃を予算へ反映";

    const schedTravelSum = daysList.reduce((s, d) => s + Math.max(0, Math.round(Number(d.travelBase) || 0)), 0);
    const pullBtnHtml = (noPassEval.allSum === 0 && schedTravelSum > 0)
      ? ` <button type="button" class="btn btn-primary" style="padding:3px 9px;font-size:11.5px;margin-left:6px;" onclick="pullScheduleTravelToRail()">⚡ ${en ? `Pull ${window.fmtJpy(schedTravelSum)} from itinerary` : `日程の交通費 (${window.fmtJpy(schedTravelSum)}) を取込`}</button>`
      : "";

    document.getElementById("passSimSummary").innerHTML =
      t("Edit JR and local fares below. Totals include the pass and all uncovered fares. Check route eligibility before buying.",
        "下のJR・その他の運賃を編集できます。合計はパス代と対象外運賃を含みます。購入前に適用区間をご確認ください。") + pullBtnHtml;

    document.getElementById("railTableHead").innerHTML = en ? `
      <tr>
        <th>Day</th><th>Date</th><th>Itinerary</th><th>Route</th><th>Coverage</th>
        <th class="num-col">JR Fare (¥)</th><th class="num-col">Local (¥)</th><th class="num-col">All Legs (¥)</th><th class="num-col">You pay (¥)</th>
      </tr>
    ` : `
      <tr>
        <th>Day</th><th>日付</th><th>旅程</th><th>移動区間</th><th>パス適用</th>
        <th class="num-col">JR運賃 (¥)</th><th class="num-col">JR以外 (¥)</th><th class="num-col">全区間計 (¥)</th><th class="num-col">実質自己負担 (¥)</th>
      </tr>
    `;

    document.getElementById("railTableBody").innerHTML = daysList.map((d, idx) => {
      const ev = window.evaluateRailDay(state.dataEn.days[idx], passObj, currentEval.startDay, currentEval.endDay, m.dayRegions && m.dayRegions[idx]);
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
          <td><button class="btn" data-action="open-day-detail" data-day-num="${Number(d.day)}">D${Number(d.day)}</button></td>
          <td style="white-space:nowrap;">${d.date ? window.escapeHtml(d.date + " " + d.dow) : "—"}</td>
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
