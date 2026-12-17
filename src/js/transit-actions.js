// Day and edit-list views share the same fare entry, validation and undo boundary.
(function() {
  const {t,esc,attr,by,icon} = window.tripTools;
  const kinds = () => ({
    auto:t("Auto","自動"), jr:"JR", nonJr:t("Local / non-JR","JR以外"),
    air:t("Flight","航空券"), mixed:t("JR + local","JR＋その他")
  });
  window.dayFares = function(day) {
    const count = day.legs?.length || 0;
    const title = count ? t(`Fares · ${count}`,`運賃 · ${count}件`) : t("Add fare","運賃を追加");
    return `<details class="day-fares" id="dayFares_${day.day}">
      <summary data-action="show-fares" data-number="${day.day}">${icon("train")} ${title} ${icon("down")}</summary>
      <div class="fare-content"></div>
    </details>`;
  };

  // Existing forms keep unsaved edits when collapsed. New ones mount on first use.
  function showFares(summary) {
    const content = summary.nextElementSibling;
    if (content && !content.firstElementChild) content.innerHTML = fareForm(window.curData().days[+summary.dataset.number-1]);
  }
  window.registerDelegatedClick("show-fares",showFares);

  function fareForm(day) {
    const n = day.day, index = n-1;
    const source = state.dataEn.days[index], records = window.transitLegRecords(source);
    const types = kinds();
    const lines = records.map((leg,i) => {
      const label = day.legs?.[i] || source.legs[i];
      const split = leg.kind==="mixed" ? ` · JR ${window.fmtJpy(leg.jrFare)}` : "";
      return `<li><div>${esc(label)}
        <small>${types[leg.kind]}${split} · ${t("Total","合計")} ${window.fmtJpy(leg.fare)}</small></div>
        <button type="button" data-action="remove-fare" data-index="${index}" data-leg="${i}"
          aria-label="${t("Remove","削除")} ${attr(label)}">${icon("trash")}</button></li>`;
    }).join("");
    const unit = state.budgetMode==="per_person" ? t("per person","1名分") : t("whole group","全員分");
    return `
        <p>${t("Adds to transport","交通費に加算")} (${unit}). ${t("Flights stay out of rail comparisons.","航空券は鉄道パスの比較対象外です。")}</p>
        ${lines ? `<ul>${lines}</ul>` : ""}
        <form class="new-fare" data-index="${index}">
          <label>${t("Journey","移動区間")}<input id="newLegInput_${n}" placeholder="${t("Train, bus or flight","列車、バス、飛行機")}" required></label>
          <label>${t("Type","種別")}<select id="newLegKind_${n}" data-change-action="fare-type">${Object.entries(types).map(([key,label])=>`<option value="${key}">${label}</option>`).join("")}</select></label>
          <label>${t("Total (¥)","合計 (¥)")}<input id="newLegFare_${n}" type="number" step="1" min="0" inputmode="numeric" placeholder="¥"></label>
          <label hidden>JR (¥)<input id="newLegJr_${n}" type="number" step="1" min="1" disabled inputmode="numeric"></label>
          <button class="btn" type="submit">${icon("plus")}${t("Add fare","運賃追加")}</button>
          <p class="entry-error" id="fareError_${n}" role="alert"></p>
        </form>`;
  }
  window.registerDelegatedChange("fare-type",el=>{
    const input=el.form.querySelector("[id^=newLegJr_]");
    input.disabled=input.parentElement.hidden=el.value!=="mixed";
  });
  document.addEventListener("submit",e=>{
    if (!e.target.matches?.(".new-fare")) return;
    e.preventDefault();
    window.addDayTransitLeg(+e.target.dataset.index,e);
  });
  window.registerDelegatedClick("remove-fare",(el,e)=>window.removeDayTransitLeg(+el.dataset.index,+el.dataset.leg,e));

  function finish(index) {
    if (state.syncedPass) window.syncRailFaresToBudget({ force:true, silent:true, selection:state.syncedPass });
    else window.projectDayFacts(state.dataEn.days[index], state.dataJa.days[index]);
    window.saveState();
    window.refreshAfterEdit("financial");
    const panel=by("dayFares_"+(index+1));
    const summary=panel?.querySelector?.("summary");
    if (summary) {
      showFares(summary);
      panel.open=true;
    }
    by("newLegInput_"+(index+1))?.focus?.({preventScroll:true});
  }

  window.addDayTransitLeg = function(index, event) {
    event?.stopPropagation?.();
    const source = state.dataEn.days[index];
    if (!source) return;
    const n = index+1;
    const read = key => by(`newLeg${key}_${n}`)?.value?.trim() || "";
    const {label,record,error} = window.readFareEntry(read("Input"),read("Kind")||"auto",read("Fare"),read("Jr"));
    if (error) {
      const messages = {
        name:t("Enter a journey.","区間を入力してください。"),
        prices:t("Several prices found. Enter the total to charge.","複数の金額があります。合計を入力してください。"),
        conflict:t("The price in the journey differs from the total. Correct it or remove the price from the journey.","区間と合計の運賃が異なります。金額を合わせるか区間内の金額を削除してください。"),
        price:t("Enter a non-negative fare.","運賃は0円以上で入力してください。"),
        split:t("Enter the JR part, above zero and below the total.","JR分は0円より大きく、合計未満にしてください。")
      };
      by("fareError_"+n).textContent=messages[error];
      by(`newLeg${error==="split"?"Jr":error==="name"?"Input":"Fare"}_${n}`)?.focus?.();
      return;
    }
    window.pushUndoSnapshot("Add transit leg");
    window.editTransitLeg(source,state.syncedLocalTransit,null,record);
    for (const day of [source,state.dataJa.days[index]]) (day.legs ??= []).push(label);
    finish(index);
    window.showToast(t("Fare added","運賃を追加しました")+" · "+window.fmtJpy(record.fare));
  };

  window.removeDayTransitLeg = function(index, legIndex, event) {
    event?.stopPropagation?.();
    const source=state.dataEn.days[index];
    if (!Number.isInteger(legIndex) || !source?.legs?.[legIndex]) return;
    window.pushUndoSnapshot("Remove transit leg");
    window.editTransitLeg(source,state.syncedLocalTransit,legIndex);
    for (const day of [source,state.dataJa.days[index]]) day.legs?.splice(legIndex,1);
    finish(index);
    window.showToast(t("Fare removed","運賃を削除しました"));
  };
})();
