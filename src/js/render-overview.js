// Overview and checklist. The map owns its own rendering and interaction.
(function() {
  const {t,by,icon,esc,attr} = window.tripTools;
  let activeTrip;
  function routeRows(days) {
    const phases = [];
    for (const day of days) {
      const last=phases.at(-1);
      if (last && last[0].region===day.region && day.region) last.push(day);
      else phases.push([day]);
    }
    return phases.map(phase=>{
      const first=phase[0], last=phase.at(-1);
      const numbers=first===last ? first.day : `${first.day}–${last.day}`;
      const title = window.formatRegionLabel(first.region,window.isEn()) || window.routeTitle(first);
      const plans = phase.reduce((sum,d)=>sum+(d.timeSlots?.length||0),0);
      const hotels = [...new Set(phase.map(d=>d.hotel).filter(Boolean))];
      const detail = [plans ? t(`${plans} ${plans===1?"plan":"plans"}`,`${plans}件`) : t("No plans yet","予定なし"), ...hotels];
      return `<div class="route-row"><button data-action="open-day-detail" data-day-num="${first.day}">
        <small>${t(`${first===last?"Day":"Days"} ${numbers}`,`${numbers}日目`)}</small>
        <span><strong>${esc(title)}</strong><small>${esc(detail.join(" · "))}</small></span>${icon("right")}</button>
        ${phase.length>1?`<div>${window.tripTools.dayLinks(phase.map(d=>d.day))}</div>`:""}</div>`;
    }).join("");
  }

  window.renderOverviewTab = function() {
    if (activeTrip!==state.dataEn) {
      activeTrip=state.dataEn;
      by("prepAddFormWrap").classList.remove("open");
      by("prepAddFormWrap").reset?.();
      by("prepErrorBanner").classList.remove("show");
      by("btnAddNewPrepItem").setAttribute("aria-expanded","false");
    }
    const days = window.curData().days;
    const planned=days.filter(d=>d.timeSlots?.length).length;
    const firstOpen=days.find(d=>!d.timeSlots?.length);
    const notes=window.isEn()?state.customSubtitleEn:state.customSubtitleJa;
    const begin=firstOpen?.day || 1;
    by("overviewLeftCol").innerHTML = `
      <div class="trip-outline">
        <div class="outline-head"><div><h2>${t("Itinerary","日程")}</h2>
          <p>${t(`${planned} of ${days.length} days planned`,`${days.length}日中${planned}日に予定あり`)}</p></div>
          <button class="btn" data-action="open-day-detail" data-day-num="${begin}">${t(`Open day ${begin}`,`${begin}日目を開く`)} ${icon("right")}</button>
        </div>
        ${notes?`<p class="outline-notes">${esc(notes)}</p>`:""}
        ${routeRows(days)}
        <div class="outline-actions">
          <button class="btn" onclick="addItineraryDay()">${icon("plus")}${t("Add day","日程追加")}</button>
          <button class="btn" onclick="removeLastItineraryDay()">${t("Remove last day","最終日削除")}</button>
          <span><button class="text-btn" onclick="syncRegionalCatalogsFromSchedule()">${t("Sync food & guides","グルメ・ガイドを同期")}</button>
            ${window.buildCatalogDisclaimerIconHtml(window.isEn())}</span>
        </div>
      </div>
      <details class="howto"><summary>${t("Planning offline","オフラインでの計画")}</summary>
        <p>${t("Choose a date to edit its plans, hotel and fares. Your current edits stay on this device. Save a named copy before switching trips. Share / Export creates a file you can open elsewhere.",
          "日付から予定、宿、運賃を編集します。編集中の旅はこの端末に保存されます。切り替える前に名前を付けて保存してください。共有・書出で別の端末でも使えるファイルを作成できます。")}</p>
        <p>${t("The offline map covers 47 prefectures and 1,747 municipalities. It connects matched areas in itinerary order. Add a plan’s coordinates for a precise pin. External sites and live exchange rates need a connection.",
          "地図は全国47都道府県・1,747市区町村に対応。旅程順に認識した地点を結びます。予定に緯度と経度を入力すると正確な場所が表示されます。外部サイトと為替の更新には接続が必要です。")}</p>
      </details>`;
    if (!window.routeMapDay) window.renderOverviewMapOnly();
    window.renderPrepChecklist();
  };

  window.togglePrepTask = function(id) {
    window.pushUndoSnapshot("Toggle preparation task");
    (state.prepDone ??= {})[id] = !state.prepDone[id];
    window.saveState();
    window.renderPrepChecklist();
    const inputs=by("prepChecklistGrid").querySelectorAll?.("input") || [];
    Array.from(inputs).find(el=>el.dataset.taskId===id)?.focus({preventScroll:true});
  };
  window.togglePrepAddForm = function(open) {
    const form=by("prepAddFormWrap");
    const show=typeof open==="boolean" ? open : !form.classList.contains("open");
    form.classList.toggle("open",show);
    by("btnAddNewPrepItem").setAttribute("aria-expanded",String(show));
    by("prepErrorBanner").classList.remove("show");
    if (!show) form.reset?.();
    by(show?"prepInputTitle":"btnAddNewPrepItem").focus?.();
  };
  window.submitNewPrepItem = function() {
    const title=by("prepInputTitle").value.trim(), sub=by("prepInputDetails").value.trim();
    const url=by("prepInputUrl").value.trim();
    if (!title || (url && !window.safeUrl(url))) {
      const error=by("prepErrorBanner");
      error.classList.add("show");
      error.textContent=!title ? t("Enter a title.","タイトルを入力してください。") : t("Enter an http or https link.","http または https のURLを入力してください。");
      by(title?"prepInputUrl":"prepInputTitle").focus?.();
      return;
    }
    window.pushUndoSnapshot("Add checklist item");
    const item={id:window.makeUid("prep"),title,sub};
    if (url) item.url=url;
    for (const data of [state.dataEn,state.dataJa]) data.prep.push({...item});
    window.saveState();
    window.togglePrepAddForm(false);
    window.renderPrepChecklist();
    window.showToast(t("Checklist item added","項目を追加しました"));
  };
  window.deletePrepTask = function(id) {
    window.pushUndoSnapshot("Delete checklist item");
    for (const data of [state.dataEn,state.dataJa]) data.prep=data.prep.filter(t=>t.id!==id);
    delete state.prepDone[id];
    window.saveState();
    window.renderPrepChecklist();
    window.showToast(t("Item removed · Undo to restore","項目を削除しました。元に戻すことができます"));
  };
  window.renderPrepChecklist = function() {
    const tasks=window.curData().prep || [];
    const complete=tasks.filter(x=>state.prepDone[x.id]).length;
    const percent=tasks.length ? Math.round(100*complete/tasks.length) : 0;
    by("btnUpdatePrepItem").textContent=t("Add","追加");
    by("checklistProgressBadge").textContent=t(`${complete} of ${tasks.length} done`,`${tasks.length}件中${complete}件完了`);
    by("checklistProgressBar").style.width=percent+"%";
    by("prepChecklistGrid").innerHTML = tasks.map(task=>{
      const id=attr(task.id), link=window.safeUrl(task.url);
      return `<div class="prep-row">
        <label><input type="checkbox" data-task-id="${id}" ${state.prepDone[task.id]?"checked":""} onchange="togglePrepTask(this.dataset.taskId)">
          <span>${esc(task.title)}${task.sub?`<small>${esc(task.sub)}</small>`:""}</span></label>
        <button type="button" class="icon-btn" data-task-id="${id}" onclick="deletePrepTask(this.dataset.taskId)"
          aria-label="${t("Remove","削除")} ${attr(task.title)}">${icon("trash")}</button>
        ${link ? `<a href="${attr(link)}" target="_blank" rel="noopener noreferrer">${t("Open Booking / Portal","予約・公式ページを開く")} ${icon("upRight")}</a>` : ""}
      </div>`;
    }).join("") || `<p class="lead">${t("Add bookings and reminders for your trip.","予約や旅のメモを追加しましょう。")}</p>`;
  };
})();
