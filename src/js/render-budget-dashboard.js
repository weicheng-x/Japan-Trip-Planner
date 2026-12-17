// Category totals include shopping and the applied pass. Bars contain only day costs.
(function() {
  const {by, t, esc, icon, line} = window.tripTools;
  const yen=window.fmtJpy, fx=window.fmtSgd;

  function categories(b) {
    const entries = [
      [t("Stays","宿泊"),b.stayGroup,"hotels","#82b2db"],
      [t("Flights & transport","航空券・交通"),b.travelGroup+b.railPassGroup+b.unmergedTransitGroup,"rail","#71b7a6"],
      [t("Food & activities","食事・観光"),b.funGroup,"gourmet","#deae73"],
      [t("Shopping","買い物"),b.shoppingNet,"shopping","#af9dcd"]
    ];
    let offset=0;
    const arcs=entries.map(([label,value,tab,color])=>{
      const part=100*value/(b.finalGrandTotalGroup||1);
      const arc=`<circle cx="60" cy="60" r="50" pathLength="100" stroke="${color}" stroke-dasharray="${part} ${100-part}" stroke-dashoffset="${-offset}" data-action="switch-tab" data-tab="${tab}"><title>${label} · ${yen(value)}</title></circle>`;
      offset+=part;
      return arc;
    }).join("");
    const rows=entries.map(([label,value,tab,color])=>`<button class="category-link" data-action="switch-tab" data-tab="${tab}" title="${esc(fx(value))}">
      <i style="background:${color}"></i>${label}<small>${Math.round(100*value/(b.finalGrandTotalGroup||1))}%</small>
      <b>${yen(value)}</b>${icon("right")}</button>`).join("");
    return {rows,donut:`<svg viewBox="0 0 120 120" class="budget-donut-svg">${arcs}</svg>`,
      strip:entries.map(([,value,,color])=>value?`<i style="flex:${value};background:${color}"></i>`:"").join("")};
  }
  function spending(series) {
    const {items,maxDayTotal,peakDay} = series;
    const avg=Math.round(items.reduce((sum,d)=>sum+d.total,0)/(items.length||1));
    const height=y=>y/(maxDayTotal||1)*138;
    const bars=items.map(d=>{
      let y=140;
      const rects=[d.stay,d.travel,d.fun].map((cost,i)=>{
        const h=height(cost);
        y-=h;
        return `<rect x="0" width="20" height="${h}" y="${y}" fill="${["#82b2db","#71b7a6","#deae73"][i]}"/>`;
      }).join("");
      const title=esc("Day "+d.day+" · "+d.region+" · "+yen(d.total));
      return `<button title="${title}" aria-label="${title}" data-action="jump-budget-day" data-day-num="${d.day}"><svg class="budget-velocity-svg" viewBox="0 0 20 140" preserveAspectRatio="none">${rects}</svg>${d.day}</button>`;
    }).join("");
    return `<h3>${t("Daily spending","日別支出")}</h3>
      <div class="tool-big">${yen(avg)} <span>${t("daily average","1日平均")}</span></div>
      <small class="average-note">${t("Passes and shopping count toward the trip total only.","パスと買い物は旅行総額のみに含まれます。")}</small>
      <div class="chart-scroll"><div class="day-chart" style="--avg:${height(avg)}px">${bars}</div></div>
      <div class="tool-bar"><span>${peakDay?t("Peak","最高")+" · D"+peakDay.day+" · "+yen(peakDay.total):t("No expenses yet","支出なし")}</span>
      <button class="text-btn" data-action="budget-info">${t("What’s included?","内訳")}</button></div>`;
  }
  window.registerDelegatedClick("budget-info",()=>{
    const el=by("budgetInfo");
    el.hidden=!el.hidden;
  });
  window.renderBudgetDashboard=function(days,b,en) {
    const cap=state.budgetTargetJpy;
    const s=window.computeDailyBudgetSeries(days,b,cap);
    const cats=categories(b);
    const remaining=s.remainingJpy;
    const note=cap ? `<b class="${remaining<0?"pending":""}">${yen(Math.abs(remaining))} ${remaining<0?t("over","超過"):t("left","残り")}</b> / ${yen(cap)} · ${s.usedPct}%` : t("No limit set","上限なし");
    by("budgetHeroDashboard").innerHTML=`<div class="tool-bar"><h3>${b.pax>1?t("Group total","全員の合計"):t("Estimated total","旅費の見積り")}</h3>
      <button class="text-btn" data-action="budget-settings">${icon("edit")} ${t("Budget limit","予算設定")}</button></div>
      <div class="tool-big">${yen(b.finalGrandTotalGroup)} <span>${fx(b.finalGrandTotalGroup)}</span></div>
      ${b.pax>1?`<p>${yen(b.perPaxFinal)} ${t("per person"," / 人")}</p>`:""}
      <div class="budget-cap-track">${cats.strip}</div><div class="limit-note">${note}</div>${cats.rows}`;
    by("budgetChartsGrid").innerHTML=spending(s)+`<p id="budgetInfo" hidden>${t("Daily bars include all local fares. Shopping and any applied pass are added once to the trip total.","日別支出は現地交通費込み。買い物と適用済みパスは総額に一度だけ加算。")}</p>`;
    by("budgetAnalyticsLead").textContent=t("All-in average","総額の日平均")+" · "+yen(s.dailyAvg)+
      (b.pax>1?" · "+yen(b.perPaxFinal)+t(" per person"," / 人"):"")+
      (cap?" · "+t("Daily limit ","1日あたりの予算 ")+yen(s.dailyAllowanceJpy):"");
    const regional=window.computeRegionalGroundSpend(days,{
      stayMult:b.stayMult, personMult:b.personMult,railPassGroup:b.railPassGroup,
      intercityLabel:t("Arrival, departure & pass","到着・帰国・パス"),formatLabel:r=>window.formatRegionLabel(r,en),defaultLabel:t("Japan","日本")
    });
    by("regionalBars").innerHTML=`<div>${cats.donut}${cats.rows}</div><div>
      ${regional.entries.map(r=>line(esc(r.label),yen(r.amount)+" · "+fx(r.amount)+" · "+r.pct+"%")).join("")}
      ${line(t("Itinerary subtotal","日程小計"),yen(regional.total),"tool-sum")}</div>`;
  };
})();
