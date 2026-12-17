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

(function() {
  const {by,t,esc,attr,icon,date,head}= window.tripTools;
  const yen=window.fmtJpy,fx=window.fmtSgd;
  const names=()=>[t("Stay","宿泊"),t("Transport","交通"),t("Food & fun","食事・観光")];
  window.registerDelegatedClick("budget-settings",()=>{
    window.openTripSettings();
    by("settingsCap").focus();
  });
  window.registerDelegatedClick("ledger-expand",el=>{
    const row=el.closest("tr");
    const expanded=row.classList.toggle("expanded");
    row.querySelectorAll("[aria-expanded]").forEach(button=>button.setAttribute("aria-expanded",String(expanded)));
  });
  window.registerDelegatedClick("ledger-stay",el=>{
    const h=window.getDerivedHotelStays(window.curData()).find(st=>st.dayNums.includes(+el.dataset.day));
    window.jumpToLinkedEntity("hotels",{entityId:h?.stayIndex});
  });
  window.registerDelegatedChange("ledger-field",el=>{
    window.updateDayField(+el.dataset.idx,el.dataset.field,el.value);
    if (el.type==="number") el.value=window.curData().days[+el.dataset.idx][el.dataset.field];
  });
  function row(d,i,b) {
    const {stay,travel,fun,total,extra}=window.dayEstimate(d,b);
    const amounts=[stay,travel,fun], fields=names();
    const region=window.formatRegionLabel(d.region,window.isEn())||d.routeJp||t("Open day","未定");
    const field=(key,label,type="number")=>`<input aria-label="${attr("D"+d.day+" "+label)}" data-change-action="ledger-field" data-idx="${i}" data-field="${key}" type="${type}" ${type==="number"?'min="0" step="1"':""} value="${attr(d[key]??"")}">`;
    return `<tr id="budget-day-row-${d.day}">
      <td><button class="text-btn" data-action="open-day-detail" data-day-num="${d.day}">${date(d.date,d.day)}</button></td>
      <td><button data-action="ledger-expand" aria-expanded="false" class="ledger-place">${esc(region)}</button></td>
      ${["stay","travelBase","fun"].map((key,j)=>`<td class="entry"><span>${fields[j]}</span><div class="ledger-value"><b id="amount-${d.day}-${j}">${yen(amounts[j])}</b>${field(key,fields[j])}</div>
        ${j===1 && extra ? `<small>${t("Incl. ","うち ")}${yen(extra)}${t(" local"," 現地")}</small>` : ""}</td>`).join("")}
      <td class="day-sum"><b id="budget-row-jpy-${d.day}">${yen(total)}</b><small id="budget-row-fx-${d.day}">${fx(total)}</small></td>
      <td><button class="text-btn" data-action="ledger-expand" aria-expanded="false" aria-label="${t("Edit day","編集")} ${d.day}">${icon("edit")}</button></td>
      <td class="ledger-extra">
        <label>${t("Route","旅程")}${field("routeJp","Route","text")}</label>
        <label>${t("Hotel","宿泊先")}${field("hotel","Hotel","text")}</label>
        <button class="text-btn" data-action="ledger-stay" data-day="${d.day}">${t("Stays","宿泊")} ${icon("right")}</button>
        <button class="text-btn" data-action="open-fare-day" data-index="${i}">${t("JR & local fares","JR・現地運賃")} ${icon("right")}</button></td>
    </tr>`;
  }
  function totals(days,b) {
    window.renderBudgetDashboard(days,b,window.isEn());
    const footer=(label,value,id)=>`<tr><td>${label}</td><td id="budget${id}Jpy">${yen(value)}</td><td id="budget${id}Sgd">${fx(value)}</td></tr>`;
    const pass=t(state.syncedRailPassNameEn,state.syncedRailPassNameJa)||t("Rail pass","鉄道パス");
    by("budgetTableFoot").innerHTML=
      (b.railPassGroup ? footer(esc(pass)+` <button class="text-btn" data-action="switch-tab" data-tab="rail">${t("Change","変更")}</button> <button class="text-btn" data-action="clear-pass">${t("Remove","解除")}</button>`,b.railPassGroup,"RailPass") : "")+
      footer(b.railPassGroup ? t("Itinerary including applied pass","旅程合計（適用済みパス込み）") : t("Itinerary subtotal","旅程小計"),b.itineraryBaselineGroup,"ItineraryGrandTotal")+
      (b.unmergedTransitGroup?footer(t("Additional local fares","未合算の現地交通費"),b.unmergedTransitGroup,"Extra"):"")+
      footer(t("Shopping, net","買い物（割引後）"),b.shoppingNet,"ShoppingExpenses")+
      footer(t("Estimated total","総額"),b.finalGrandTotalGroup,"FinalGrandTotal")+
      (b.pax>1?footer(t("Per person","1名あたり"),b.perPaxFinal,"FinalPerPax"):"");
  }
  window.registerDelegatedClick("clear-pass",()=>window.clearSyncedRailPass());
  window.renderBudgetTable=function() {
    const days=window.curData().days,b=window.computeBudgetSummary();
    const mode=b.isPerPersonMode?t("Per-person inputs","1名分を入力"):t("Group inputs","全員分を入力");
    head("budget",`<button class="text-btn" onclick="openTripSettings()">${mode} · ${t(b.pax+" traveller"+(b.pax===1?"":"s"),b.pax+"名")} ${icon("down")}</button>`,
      `<button id="budgetFx" class="btn" onclick="openTripSettings(false,true)">${icon("filter")} 1 ${esc(state.currencyCode)} = ¥${Number(state.fxRate).toFixed(2)}</button>`);
    by("budgetView").innerHTML=`<div class="budget-top"><div id="budgetHeroDashboard"></div><div id="budgetChartsGrid"></div></div>
      <div class="tool-bar ledger-head"><h3>${t("Daily expenses","日別の費用")}</h3>
        <button id="btnMergeTransit" class="text-btn" onclick="syncLocalTransitToBudget()"></button></div>
      <details class="regional"><summary>${t("Categories & regions","カテゴリ・地域別")}</summary><p id="budgetAnalyticsLead"></p><div id="regionalBars"></div></details>
      ${b.unmergedTransitGroup?`<p>${t("Transport includes local fares. Edit the base fare or merge local fares to edit the combined amount.","交通費は現地分込み。基本額を編集するか、合算して全額を編集できます。")}</p>`:""}
      ${b.personMult>1?`<p>${t("Enter transport and food per person. Totals cover the group.","交通・食費は1名分を入力。合計はグループ全体。")} ${b.stayMult===1?t("Stay costs are shared.","宿泊費は共有。"):t("Enter stays per person.","宿泊費は1名分。")}</p>`:""}
      <table id="budgetTable"><thead><tr>${[t("Date","日付"),t("Destination","行き先"),...names(),t("Total","合計"),""].map(x=>`<th>${x}</th>`).join("")}</tr></thead>
      <tbody id="budgetTableBody"></tbody><tfoot id="budgetTableFoot"></tfoot></table>`;
    by("budgetTableBody").innerHTML=days.map((d,i)=>row(d,i,b)).join("");
    window.renderMergeTransit();
    totals(days,b);
  };
  window.patchBudgetSummaryInPlace=function(i) {
    const days=window.curData().days,b=window.computeBudgetSummary();
    if(!days[i]) return;
    const {stay,travel,fun,total}=window.dayEstimate(days[i],b);
    [stay,travel,fun].forEach((amount,j)=>by("amount-"+days[i].day+"-"+j).textContent=yen(amount));
    by("budget-row-jpy-"+days[i].day).textContent=yen(total);
    by("budget-row-fx-"+days[i].day).textContent=fx(total);
    totals(days,b);
  };
})();
