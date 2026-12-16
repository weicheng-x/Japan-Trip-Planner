// Compare complete ground fares, with explicit actions for schedule flags and budget sync.
(function() {
  const {t,esc,attr,by,icon,view,head,pair,date,line,narrow} = window.tripTools;
  const yen=window.fmtJpy;
  const tickets=()=>t("Individual tickets","個別きっぷ");
  const name=p=>p.days ? t(p.nameEn,p.nameJa) : tickets();
  function range(days,ev) {
    const start=ev.startDay,end=Math.min(days.length,ev.endDay);
    return date(days[start-1]?.date,start)+" – "+date(days[end-1]?.date,end);
  }
  function difference(net) {
    return net===0?t("Same price","同額"):yen(Math.abs(net))+(net>0?t(" less"," お得"):t(" more"," 割高"));
  }
  function ranked(m,days) {
    const options=[{pass:window.JR_PASS_CATALOG.find(p=>p.id==="none"),eval:m.noPassEval},...m.alternatives];
    if (m.passObj.days) options.push({pass:m.passObj,eval:m.currentEval});
    options.sort((a,b)=>a.eval.totalWithPass-b.eval.totalWithPass);
    const best=options[0],gap=options[1]?.eval.totalWithPass-best.eval.totalWithPass;
    const title=!m.noPassEval.allSum?t("Add daily fares","運賃を入力"):best.pass.days?
      esc(name(best.pass))+t(" costs less"," がお得"):gap?t("Individual tickets cost less","個別きっぷがお得"):t("Several options tie","同額の候補あり");
    const note=!m.noPassEval.allSum?t("Enter JR and local fares to compare passes.","JR・現地運賃で比較できます。"):
      best.pass.days ? t("Save ","節約 ")+yen(best.eval.netSavings)+t(" over individual tickets.","（個別きっぷとの比較）"):
      gap?t("Save ","節約 ")+yen(gap)+t(" over the cheapest pass shown.","（表示中の最安パスとの比較）"):yen(best.eval.totalWithPass);
    const other = window.JR_PASS_CATALOG.filter(p=>!options.some(x=>x.pass.id===p.id));
    const catalogue = other.length ? `<details class="other-passes"><summary>${t("Other passes","その他のパス")} (${other.length})</summary>
      <p>${t("No matching fares found for these passes. Choose one to inspect its coverage.","条件に合う運賃がありません。選択して適用範囲を確認できます。")}</p>
      ${other.map(p=>`<button class="tool-row" data-action="preview-pass" data-pass-id="${attr(p.id)}" data-start="1">
        <span class="tool-subject">${esc(name(p))}</span>${yen(p.price)}${icon("right")}</button>`).join("")}</details>`:"";
    return `<div class="rail-verdict">${icon("check")}<div><b>${title}</b><p>${note}</p></div></div>
      <div class="tool-city">${t("Option","候補")}<span>${t("Ground transport","地上交通費")}</span></div>
      ${options.map(({pass,eval:ev})=>{
        const selected=pass.id===m.passObj.id;
        const applied=state.syncedPass;
        const synced=applied && applied.selectedPassId===pass.id && (!pass.days ||
          (applied.passStartDay===ev.startDay && state.syncedRailPassCost===(selected?m.passPrice:pass.price)));
        return `<button class="tool-row ${selected?"picked":""}" data-action="preview-pass" data-pass-id="${attr(pass.id)}" data-start="${ev.startDay}">
          <span class="tool-subject"><b>${esc(name(pass))} ${synced?icon("check"):""}</b>
          <small>${pass.days?pass.days+t(" days · ","日間 · ")+range(days,ev):t("JR & local fares","JRと現地運賃")}</small></span>
          <span class="tool-tail"><b>${yen(ev.totalWithPass)}</b><small>${pass.days?difference(ev.netSavings):t("Baseline","基準")}</small></span>${icon("right")}</button>`;
      }).join("")}${catalogue}`;
  }
  function preview(m,days) {
    const {currentEval:e,passObj:p,passPrice:price}=m;
    const start=e.startDay, end=Math.min(e.endDay,days.length);
    const dates=days.map((d,i)=>`<button data-action="pass-day" data-day="${i+1}" title="${attr(date(d.date,i+1))}" class="${i+1===start?"first":i+1>start&&i+1<=end?"in":""}">${i+1}</button>`).join("");
    const controls=p.days?`<div class="tool-bar"><label>${t("Price","価格")} (¥) <input aria-label="${t("Pass price","パス料金")}" type="number" min="0" id="passPrice" value="${price}" onchange="updateCustomPassPrice(this.value)"></label>
      <button class="text-btn" onclick="updateCustomPassPrice(null)">${t("Reset price","標準料金")}</button></div>
      <div class="pass-window">
        <div class="tool-bar">
          <button data-action="pass-day" data-day="${start-1}" ${start===1?"disabled":""} aria-label="${t("Earlier","前へ")}">${icon("left")}</button>
          <b>${range(days,e)}</b>
          <button data-action="pass-day" data-day="${start+1}" ${start>=days.length?"disabled":""} aria-label="${t("Later","次へ")}">${icon("right")}</button>
        </div>
        <div class="rail-days" id="passStartSelect">${dates}</div>
        <button class="text-btn" data-action="pass-day" data-day="${m.bestWindow.startDay}">${t("Use best dates","最適な日程を使用")} · ${range(days,m.bestWindow)}</button>
      </div>`:"";
    return `<div class="tool-inner rail-inner">
      <div class="tool-bar"><small>${t("Preview","比較中")}</small>${icon("train")}</div>
      <h2>${esc(name(p))}</h2>${controls}
      ${line(t("Individual fares","全運賃"),yen(e.allSum))}
      ${p.days?line(t("Fares covered","対象運賃"),"−"+yen(e.coveredJrSum))+line(t("Pass price","パス料金"),"+"+yen(price)):line("JR",yen(e.jrSum))+line(t("Local","その他"),yen(e.nonJrSum))}
      ${line(t("Ground transport","地上交通費"),yen(e.totalWithPass),"tool-sum")}
      <p>${window.fmtSgd(e.totalWithPass)} · ${p.days?difference(e.netSavings):t("Pay per ride","都度払い")}</p>
      <button class="btn btn-primary tool-wide" id="btnSyncRailToBudget" onclick="syncRailFaresToBudget()">${t("Apply to budget","予算に適用")}</button>
      <button class="text-btn tool-wide" id="btnApplyPassWindow" onclick="applyPassWindowToSchedule()">${t("Only mark itinerary days","日程の対象日だけ変更")}</button>
      <p>${t("Budget includes the pass and uncovered fares. Check route eligibility before buying.","予算にパスと対象外の運賃を反映します。購入前に適用区間をご確認ください。")}</p>
      <button class="text-btn" data-action="rail-fares">${t("Coverage by day","日別の適用範囲")} ${icon("right")}</button>
    </div>`;
  }
  function fares(m,days) {
    const {passObj:p,currentEval:e}=m;
    const rows=days.map((d,i)=>{
      const ev=window.evaluateRailDay(state.dataEn.days[i],p,e.startDay,e.endDay,m.dayRegions[i]);
      const reason=!p.days?t("Individual","個別"):!ev.inWindow?t("Outside dates","期間外"):!ev.scopeOk?t("Outside scope","路線・エリア対象外"):ev.all>ev.youPay?t("Covered ","対象 ")+yen(ev.all-ev.youPay):t("No eligible fares","対象運賃なし");
      const field=(key,title,val)=>`<label>${title}<input type="number" data-change-action="fare-change" data-index="${i}" data-kind="${key}" min="0" step="1" value="${val}"></label>`;
      return `<div class="fare-row" id="fare-${i}"><div><button class="text-btn" data-action="open-day-detail" data-day-num="${i+1}">D${i+1} · ${date(d.date,i+1)}</button>
        <b>${esc(d.routeJp)}</b><p>${(d.legs||[]).map(esc).join(" / ")}</p></div>
        ${field("jr",t("JR (¥)","JR（円）"),ev.jr)}${field("local",t("Local (¥)","その他（円）"),ev.nonJr)}
        <span class="tool-tail"><b>${yen(ev.youPay)} / ${yen(ev.all)}</b><small>${reason}</small>${ev.excludedJr ? `<small>${t("Tokaido Shinkansen excluded","東海道新幹線は対象外")}</small>` : ""}</span></div>`;
    }).join("");
    return `<div class="tool-bar"><h3>${esc(name(p))} · ${yen(e.totalWithPass)}</h3>
      <button class="text-btn" onclick="pullScheduleTravelToRail()">${t("Import missing fares","運賃を日程から補完")}</button></div>
      <p>${t("You pay / individual fares. Flights are separate. Return to comparison and apply your changes to Budget.","実費 / 通常運賃。航空券は別。変更後は比較画面から予算に適用してください。")}</p>
      <div id="railTableBody">${rows}</div>`;
  }
  window.registerDelegatedClick("preview-pass",el=>{
    const v=view("rail");
    v.detail=narrow(); v.scroll=window.scrollY||0;
    if (el.dataset.passId===state.selectedPassId) window.renderRailTable();
    else window.switchToRecommendedPass(el.dataset.passId,el.dataset.start);
    if(v.detail) window.scrollTo?.(0,0);
    else by("railView").querySelector?.(".picked")?.focus?.({preventScroll:true});
  });
  window.registerDelegatedClick("pass-day",el=>window.updatePassStartDay(el.dataset.day));
  window.registerDelegatedClick("rail-fares",()=>{
    const v=view("rail");
    v.fares=!v.fares;
    v.detail=false;
    by("tab-rail").classList.remove("inspecting");
    window.renderRailTable();
    window.scrollTo?.(0,0);
  });
  window.registerDelegatedClick("open-fare-day",el=>{
    Object.assign(view("rail"),{fares:true,detail:false});
    window._dirtyTabs.add("rail");
    window.switchTab("rail",null,{skipScroll:true});
    by("fare-"+el.dataset.index)?.scrollIntoView?.({block:"center"});
  });
  window.registerDelegatedChange("fare-change",el=>window.updateRailDayFare(+el.dataset.index,el.dataset.kind,el.value));
  window.renderRailTable=function() {
    const m=window.computeRailPassMetrics(),days=window.curData().days,v=view("rail");
    head("rail",days.length+t(" days · Ground fares only","日間 · 地上交通費のみ"),
      `<button class="btn" data-action="rail-fares">${icon(v.fares?"left":"train")} ${v.fares?t("Compare passes","比較に戻る"):t("Daily fares","日別運賃")}</button>`);
    if (v.fares) by("tab-rail").classList.remove("inspecting");
    by("railView").innerHTML=v.fares?fares(m,days):pair("rail",`<div id="railStrategyCards">${ranked(m,days)}</div>`,preview(m,days));
  };
})();
