// Category totals include shopping and the applied pass. Bars contain only day costs.
(function() {
  const {by, t, esc, icon, line} = window.tripTools;
  const yen=window.fmtJpy, fx=window.fmtSgd;

  const chartView=()=>window.tripTools.view("budget");
  const colour=["#82b2db","#71b7a6","#deae73","#af9dcd"];
  const fields=["stay","travel","fun"];
  const labels=()=>[t("Stays","宿泊"),t("Transport","交通"),t("Food & activities","食事・観光")];
  const dayName=n=>t("Day "+n,n+"日目");
  function categories(b) {
    const entries = [
      [t("Stays","宿泊"),b.stayGroup,"hotels",colour[0]],
      [t("Flights & transport","航空券・交通"),b.travelGroup+b.railPassGroup+b.unmergedTransitGroup,"rail",colour[1]],
      [t("Food & activities","食事・観光"),b.funGroup,"gourmet",colour[2]],
      [t("Shopping","買い物"),b.shoppingNet,"shopping",colour[3]]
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
    const [top,amount]=entries.reduce((a,b)=>a[1]>=b[1]?a:b);
    const share=Math.round(100*amount/(b.finalGrandTotalGroup||1));
    return {rows,donut:`<div class="donut-total"><svg viewBox="0 0 120 120" class="budget-donut-svg">${arcs}</svg>
      <b>${share}%</b></div><p>${amount?top+" · "+yen(amount):t("No expenses yet","支出なし")}</p>`,
      strip:entries.map(([,value,,color])=>value?`<i style="flex:${value};background:${color}"></i>`:"").join("")};
  }
  function breakdown(d) {
    if (!d) return "";
    const names=labels();
    return `<button class="text-btn" data-action="jump-budget-day" data-day-num="${d.day}">
        ${dayName(d.day)} · ${yen(d.total)} ${icon("edit")}</button>
      <div class="cost-key">${fields.map((key,i)=>`<span><i style="background:${colour[i]}"></i>${names[i]} ${yen(d[key])}</span>`).join("")}</div>`;
  }

  function spending({items}) {
    const view=chartView(), names=labels(), key=view.category || "total";
    const peak=items.reduce((a,d)=>!a || d[key]>a[key] ? d : a,null);
    const selected=items.find(d=>d.day===view.chartDay) || peak;
    const avg=Math.round(items.reduce((sum,d)=>sum+d[key],0)/(items.length||1));
    const height=y=>y/(peak?.[key]||1)*138;
    const bars=items.map(d=>{
      let y=140;
      const rects=fields.map((field,i)=>{
        if (key!=="total" && key!==field) return "";
        const h=height(d[field]);
        y-=h;
        return `<rect x="0" width="20" height="${h}" y="${y}" fill="${colour[i]}"/>`;
      }).join("");
      const title=window.escapeAttr([dayName(d.day),d.region,yen(d[key])].filter(Boolean).join(" · "));
      return `<button title="${title}" aria-label="${title}" aria-pressed="${d===selected}" data-action="inspect-day" data-day-num="${d.day}"><svg class="budget-velocity-svg" viewBox="0 0 20 140" preserveAspectRatio="none">${rects}</svg>${d.day}</button>`;
    }).join("");
    const choices=[t("All costs","すべて"),...names];
    return `<div class="tool-bar"><h3>${t("Daily spending","日別支出")}</h3>
      <select id="chartCategory" data-change-action="chart-category" aria-label="${t("Show category","表示する内訳")}">
      ${["total",...fields].map((k,i)=>`<option value="${k}" ${key===k?"selected":""}>${choices[i]}</option>`).join("")}</select></div>
      <div class="tool-big">${yen(avg)} <span>${t("daily average","1日平均")}</span></div>
      <small class="average-note">${t("Planned amounts include local fares. Passes and shopping count toward the trip total only.","予定額は現地交通費込み。パスと買い物は総額のみに含まれます。")}</small>
      <div class="chart-scroll"><div class="day-chart" style="--avg:${height(avg)}px">${bars}</div></div>
      <div id="dayBreakdown" aria-live="polite">${breakdown(selected)}</div>`;
  }
  window.registerDelegatedClick("inspect-day",el=>{
    const n=+el.dataset.dayNum, day=window.curData().days[n-1];
    if (!day) return;
    chartView().chartDay=n;
    el.parentNode.querySelectorAll("button").forEach(btn=>btn.setAttribute("aria-pressed",String(btn===el)));
    by("dayBreakdown").innerHTML=breakdown({day:n,...window.dayEstimate(day,window.computeBudgetSummary())});
  });
  window.registerDelegatedChange("chart-category",el=>{
    const v=chartView();
    v.category=el.value;
    v.chartDay=null;
    const series=window.computeDailyBudgetSeries(window.curData().days,window.computeBudgetSummary());
    by("budgetChartsGrid").innerHTML=spending(series);
    by("chartCategory").focus({preventScroll:true});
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
    by("budgetChartsGrid").innerHTML=spending(s);
    by("budgetAnalyticsLead").textContent=t("All-in average","総額の日平均")+" · "+yen(s.dailyAvg)+
      (b.pax>1?" · "+yen(b.perPaxFinal)+t(" per person"," / 人"):"")+
      (cap?" · "+t("Daily limit ","1日あたりの予算 ")+yen(s.dailyAllowanceJpy):"");
    const regional=window.computeRegionalGroundSpend(days,{
      stayMult:b.stayMult, personMult:b.personMult,railPassGroup:b.railPassGroup,
      intercityLabel:t("Arrival, departure & pass","到着・帰国・パス"),formatLabel:r=>window.formatRegionLabel(r,en),defaultLabel:t("Japan","日本")
    });
    const extras=b.unmergedTransitGroup;
    by("regionalBars").innerHTML=`<div class="regional-summary">${cats.donut}
      ${line(t("Itinerary subtotal","日程小計"),yen(regional.total),"tool-sum")}
      ${extras?line(t("Additional local fares","未合算の現地交通費"),"+"+yen(extras)):""}
      ${b.shoppingNet?line(t("Shopping","買い物"),"+"+yen(b.shoppingNet)):""}
      ${line(t("Total","総額"),yen(b.finalGrandTotalGroup))}
      ${extras?`<p>${t("Local fares remain separate until merged into daily transport.","現地交通費は日別の交通費に合算するまで別に計上されます。")}</p>`:""}</div>
      <div><h3>${t("Itinerary by region","地域別の旅費")}</h3>
      ${regional.entries.map(r=>`<div class="region-cost">${line(esc(r.label),yen(r.amount)+" · "+r.pct+"%")}<div style="width:${r.amount/(regional.total||1)*100}%"></div></div>`).join("")}</div>`;
  };
})();
