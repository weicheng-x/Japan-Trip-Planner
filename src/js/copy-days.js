// A native modal keeps keyboard focus inside the preview and closes on Escape.
(function() {
  const {t,esc,date} = window.tripTools;
  const yen = window.fmtJpy;
  const check = (key,label,checked=false) =>
    `<label><input type="checkbox" name="${key}" ${checked?"checked":""}> <span>${esc(label)}</span></label>`;

  window.copyDaysButton = (d,length,i) => length>1 && (d.stay || (d.hotel && i<length-1) || d.legs?.length)
    ? `<button type="button" class="text-btn copy-trigger" data-action="copy-days" data-index="${i}">${t("Copy to days","日別コピー")}</button>` : "";

  window.registerDelegatedClick("copy-days",button=>{
    const source=Number(button.dataset.index), days=window.curData().days, from=days[source];
    if (!from || days.length<2) return;
    const fares=window.transitLegRecords(state.dataEn.days[source]);
    const hasStay=!!(from.stay || (from.hotel && source<days.length-1));
    const includeLegs=!button.dataset.stay;
    const legs=includeLegs ? (from.legs||[]).map((leg,i)=>{
      const cost=fares[i]?.fare;
      const label=cost ? (window.parseTransitLegMeta(leg).fare===cost ? leg : leg+" · "+yen(cost)) : leg+t(" · no itemized fare"," · 個別運賃なし");
      return check("leg"+i,label,!!cost && fares[i].kind!=="air");
    }).join("") : "";
    const dialog=document.createElement("dialog");
    dialog.className="copy-days";
    dialog.setAttribute("aria-labelledby","copyTitle");
    dialog.innerHTML=`<form method="dialog">
      <header><h2 id="copyTitle">${t("Copy from day ","コピー元 · ")}${source+1}</h2>
        <button class="icon-btn" value="cancel" aria-label="${t("Close","閉じる")}">×</button></header>
      <div class="copy-body">
        ${hasStay?check("stay",(from.hotel||t("Stay","宿泊"))+" · "+yen(from.stay),true):""}
        ${legs}
        <p>${t("Booking notes and timed plans stay on the original day. Duplicate journeys are skipped.","予約メモと時間別の予定はコピーされません。重複する移動は除外します。")}</p>
        <h3>${t("Copy to days","コピー先")}</h3>
        <div class="copy-targets">${days.map((d,i)=>i===source?"":check("dest"+i,
          (d.date?"D"+(i+1)+" · ":"")+date(d.date,i+1)+" · "+(d.region || d.routeJp || "—"))).join("")}</div>
        ${hasStay?check("replace",t("Replace stays without a booking note","予約メモがない宿泊を置き換える")):""}
      </div>
      <div class="copy-preview" aria-live="polite"></div>
      <footer><button class="btn" value="cancel">${t("Cancel","キャンセル")}</button>
        <button class="btn btn-primary" value="apply" disabled>${t("Copy","コピー")}</button></footer></form>`;
    document.body.append(dialog);
    const form=dialog.querySelector("form"), checked=key=>form.elements.namedItem(key)?.checked;
    const apply=dialog.querySelector('[value="apply"]');
    const reasons={
      departure:t("Final day, no stay","最終日のため宿泊なし"),
      booked:t("Stay with booking note protected","予約メモがあるため変更なし"),
      occupied:t("Existing stay kept","既存の宿泊を維持"),
      same:t("Same stay","同じ宿泊"),
      duplicate:t("Duplicate journey skipped","同じ移動を除外")
    };
    function preview() {
      const targets=days.map((_,i)=>i).filter(i=>checked("dest"+i));
      const rows=window.dayCopy.preview(state.dataEn,state.dataJa,source,targets,{
        stay:checked("stay"),replace:checked("replace"),legs:fares.map((_,i)=>i).filter(i=>checked("leg"+i))
      });
      const changes=rows.filter(r=>r.stay || r.legs.length);
      apply.disabled=!changes.length;
      apply.textContent=t("Copy","コピー")+(changes.length?" · "+changes.length+t(changes.length===1?" day":" days","日"):"");
      dialog.querySelector(".copy-preview").innerHTML=rows.map(r=>{
        const info=r.conflicts.map(k=>reasons[k]);
        if (r.stay) info.unshift(t("Stay ","宿泊 ")+yen(from.stay));
        if (r.legs.length) info.unshift(r.legs.length+t(r.legs.length===1?" journey":" journeys","区間")+" · "+yen(r.legs.reduce((n,l)=>n+l.record.fare,0)));
        return `<p><b>D${r.index+1}</b> ${esc(info.join(" · ") || t("Choose what to copy","項目を選択"))}</p>`;
      }).join("");
      return changes;
    }
    form.addEventListener("change",preview);
    dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    form.addEventListener("submit",e=>{
      if (e.submitter!==apply) return;
      e.preventDefault();
      const changes=preview();
      if (!changes.length || days!==window.curData().days) return;
      dialog.close();
      dialog.remove();
      window.pushUndoSnapshot("Copy to days");
      window.dayCopy.apply(state.dataEn,state.dataJa,source,changes,state.syncedLocalTransit);
      if (state.syncedPass && changes.some(r=>r.legs.length))
        window.syncRailFaresToBudget({force:true,silent:true,selection:state.syncedPass});
      window.saveState();
      window.refreshActiveViews();
      window.showToast(t("Copied · Undo available","コピーしました · 元に戻せます"));
    });
    dialog.showModal();
  });
})();
