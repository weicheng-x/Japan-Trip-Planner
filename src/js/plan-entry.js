// One activity form for the day and the compact editor. Rows are drafts until submitted.
(function() {
  const { t, attr, esc, by } = window.tripTools;
  const categoryName = c => t(c.labelEn, c.labelJa);
  const sheet = () => by("newPlanSheet");
  const field = (key, n) => by(`newSlot${key}_${n}`);

  window.planEntryForm = function(day, compact = false) {
    const n = day.day, next = window.computeNextSlotDefaults(day,window.isEn());
    const input = (key,label,type="text",initial="",placeholder="") =>
      `<label class="entry-${key}">${label}<input id="newSlot${key}_${n}" type="${type}" value="${attr(initial)}" placeholder="${attr(placeholder)}"></label>`;
    return `<form class="plan-entry" data-day="${n}" novalidate>
      ${input("Desc",t("Activity","予定"),"text","",t("e.g. Walk to Takachiho Gorge","例：高千穂峡を散策"))}
      ${input("TimeFrom",t("Start","開始"),"time",next.timeFrom)}
      ${input("TimeTo",t("End","終了"),"time",next.timeTo)}
      <label class="entry-kind">${t("Category","カテゴリ")}<select id="newSlotCat_${n}">
        ${window.SLOT_CATEGORIES.map(c=>`<option value="${c.key}" ${c.key==="sightseeing"?"selected":""}>${categoryName(c)}</option>`).join("")}
      </select></label>
      ${input("LocFrom", t("From","出発地"), "text",next.locFrom)}
      ${input("LocTo", t("To or place","目的地・場所"),"text","",t("Optional","任意"))}
      ${compact ? "" : `<details class="entry-links"><summary>${t("Venue and links","施設とリンク")}</summary>
        ${input("Place",t("Map search name","地図の検索名"))}
        ${input("Map",t("Map URL or latitude, longitude","地図URL または 緯度,経度"),"text","","32.701, 131.301")}
        ${input("Url",t("Reference or Tabelog URL","参考・食べログURL"),"url","","https://")}
        <label>${t("Link to a saved item","保存済みの項目")}<select id="newSlotEntity_${n}"></select></label>
      </details>`}
      <p class="entry-error" role="alert"></p>
      <div class="entry-buttons">
        ${compact ? "" : `<button type="button" class="btn" data-action="continue-plan">${t("Add & continue","追加して続ける")}</button>`}
        <button class="btn btn-primary" type="submit">${t("Add plan","予定を追加")}</button>
      </div></form>`;
  };

  window.planEntrySheet = function(day) {
    return `<dialog id="newPlanSheet" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="newPlanTitle" onclick="if(event.target===this)closeAllModals()">
      <div class="modal-card">
        <div class="sheet-head"><h3 id="newPlanTitle">${t("Add to day "+day.day,day.day+"日目に追加")}</h3>
          <button class="icon-btn" aria-label="${t("Close","閉じる")}" onclick="closeAllModals()">×</button></div>
        <div class="entry-modes">
          <button data-action="entry-mode" aria-pressed="true">${t("One plan","1件ずつ")}</button>
          <button data-action="entry-mode" data-many="1" aria-pressed="false">${t("Paste several","まとめて貼り付け")}</button>
        </div>
        ${window.planEntryForm(day)}
        <form class="batch-entry" data-day="${day.day}" hidden>
          <label>${t("One plan per line, using 24-hour time","1行に1件、24時間表記")}
            <textarea rows="5" id="batchPlans" placeholder="${t("09:00–10:30 Visit the shrine\n11:00–12:00 Walk to the gorge","09:00–10:30 神社を参拝\n11:00–12:00 峡谷へ歩く")}"></textarea></label>
          <details><summary>${t("Paste from a spreadsheet","表計算から貼り付け")}</summary>
            <p>${t("Use columns for start, end and activity. Optional columns are category, from, to and map search name, in that order. Leave out the header.","開始、終了、予定の列を使用。任意でカテゴリ、出発地、目的地、地図の検索名の順に追加。見出し行は不要です。")}</p>
            <p>${window.SLOT_CATEGORIES.map(categoryName).join(" · ")}</p></details>
          <p class="entry-error" role="alert"></p>
          <label class="batch-toggle" hidden><input type="checkbox" data-change-action="batch-links"> ${t("Link plans to saved items","保存済みの項目とリンク")}</label>
          <div class="batch-preview"></div>
          <button class="btn btn-primary" type="submit" disabled>${t("Add plans","予定を追加")}</button>
        </form>
      </div></dialog>`;
  };

  window.registerDelegatedClick("entry-mode", el => {
    const batch = !!el.dataset.many;
    sheet().querySelector(".plan-entry").hidden = batch;
    sheet().querySelector(".batch-entry").hidden = !batch;
    sheet().querySelectorAll(".entry-modes button").forEach(b=>b.setAttribute("aria-pressed",String(b===el)));
    sheet().querySelector(batch ? "textarea" : ".entry-Desc input").focus();
  });

  function openEntry(el) {
    const day = window.curData().days[state.selectedScheduleDay-1];
    if (!day || !sheet()) return;
    const form = sheet().querySelector(".plan-entry");
    form.reset();
    delete field("LocFrom",day.day).dataset.manual;
    const entities = field("Entity", day.day);
    entities.innerHTML = window.planLinkOptions(window.curData(),"","",window.isEn());
    form.querySelector(".entry-error").textContent = "";
    if (el?.dataset.from) {
      field("TimeFrom",day.day).value = el.dataset.from;
      field("TimeTo",day.day).value = el.dataset.to;
      field("LocFrom",day.day).value = el.dataset.place || "";
    }
    window.showPlannerDialog(sheet());
    sheet().querySelector(".entry-modes button").click();
  }
  window.registerDelegatedClick("new-plan", openEntry);

  function attachLink(row,link="") {
    const separator=link.indexOf(":");
    if (separator>0) {
      row.linkType=link.slice(0,separator);
      row.linkId=link.slice(separator+1);
      if (row.linkType==="hotel") row.manualHotel=window.getDerivedHotelStays(window.curData())[Number(row.linkId)]?.hotelKey;
    }
    return row;
  }
  function previewLinks(form) {
    const show=form.querySelector(".batch-toggle input").checked;
    const options=show ? window.planLinkOptions(window.curData(),"","",window.isEn()) : "";
    form.querySelectorAll(".batch-link").forEach(select=>{
      if (show && !select.options.length) select.innerHTML=options;
      select.hidden=!show;
    });
  }
  window.registerDelegatedChange("batch-links",el=>previewLinks(el.form));

  function preview(form) {
    const parsed = window.tripDraft.parsePlans(by("batchPlans").value, window.SLOT_CATEGORIES);
    const {rows,errors} = parsed;
    const days = window.curData().days;
    const slots = days[+form.dataset.day-1].timeSlots || [];
    const proposed = rows.map((row,i)=>({...row,id:"proposed_"+i}));
    const {overlapIds} = window.analyzeTimeSlotIssues(slots.concat(proposed));
    form.querySelector(".entry-error").textContent = errors.length
      ? t("Check the times, activity and columns on lines ","時刻、予定、列を確認してください。行 ") + errors.join(", ") : "";
    const valid=rows.length && !errors.length;
    form.querySelector(".batch-toggle").hidden=!valid;
    // Match draft choices to their original row, including when a line is inserted above it.
    const choices = new Map();
    for (const select of form.querySelectorAll(".batch-link")) {
      if (select.value) choices.set(select.dataset.row,select.value);
    }
    form.querySelector(".batch-preview").innerHTML = proposed.map((row,i) => {
      const category = window.SLOT_CATEGORIES.find(c=>c.key===row.category);
      const route = [row.locFrom,row.locTo].filter(Boolean).map(esc).join(" → ");
      const venue = row.placeName && row.placeName!==row.locTo ? esc(row.placeName) : "";
      return `<div><b>${row.timeFrom} – ${row.timeTo}</b><span>${esc(row.desc)}
        <small>${[categoryName(category),route,venue].filter(Boolean).join(" · ")}</small>
        <select class="batch-link" hidden data-row="${attr(JSON.stringify(rows[i]))}" aria-label="${t("Link","リンク")} ${attr(row.desc)}"></select></span></div>`;
    }).join("") + (overlapIds.size > window.analyzeTimeSlotIssues(slots).overlapIds.size ?
      `<p>${t("Some plans overlap. You can still add them.","重複する予定があります。追加は可能です。")}</p>` : "");
    previewLinks(form);
    form.querySelectorAll(".batch-link").forEach(select=>{
      const choice=choices.get(select.dataset.row);
      if (choice) select.value=choice;
    });

    const button = form.querySelector("button");
    button.disabled = !rows.length || !!errors.length;
    button.textContent = t(`Add ${rows.length} ${rows.length===1?"plan":"plans"}`,`${rows.length}件の予定を追加`);
    return button.disabled ? [] : rows;
  }

  document.addEventListener("input", event => {
    const input = event.target;
    if (input.id === "batchPlans") preview(input.form);
    if (!input.form?.matches?.(".plan-entry")) return;
    const n = +input.form.dataset.day;
    if (input === field("LocFrom",n)) input.dataset.manual = "1";
    if (input !== field("TimeFrom",n) || !input.value) return;
    const origin = field("LocFrom",n);
    const day = window.curData().days[n-1];
    if (!origin.dataset.manual) {
      const prior = day.timeSlots.filter(s=>s.timeTo && s.timeTo<=input.value)
        .sort((a,b)=>window.parseTimeMinutes(b.timeTo)-window.parseTimeMinutes(a.timeTo))[0];
      origin.value = prior?.locTo || day.region || "";
    }
    const end = field("TimeTo",n);
    if (end.value<=input.value) end.value = window.addMinutesToHHMM(input.value,90);
  });

  function add(form, again) {
    const n = Number(form.dataset.day);
    const day = window.curData().days[n-1];
    const value = key => field(key,n)?.value?.trim() || "";
    const fail = (key,message) => {
      form.querySelector(".entry-error").textContent = message;
      field(key,n).focus();
    };
    const desc=value("Desc"), locFrom=value("LocFrom"), locTo=value("LocTo");
    const timeFrom=value("TimeFrom"), timeTo=value("TimeTo");
    if (!desc && !locTo) return fail("Desc",t("Enter an activity or destination.","予定または目的地を入力してください。"));
    if (!window.tripDraft.validRange(timeFrom,timeTo))
      return fail("TimeTo",t("End must be after start on the same day.","終了は同じ日の開始時刻より後にしてください。"));
    const row = {timeFrom,timeTo,locFrom,locTo,category:value("Cat"),desc:desc || [locFrom,locTo].filter(Boolean).join(" → ")};
    const mapUrl = window.routeGeometry.mapsUrl(value("Map"));
    if (mapUrl && !window.safeUrl(mapUrl)) return fail("Map",t("Use a map URL or coordinates in Japan.","地図URLまたは日本国内の座標を入力してください。"));
    if (mapUrl) row.mapUrl = mapUrl;
    const url = value("Url");
    if (url && !window.safeUrl(url)) return fail("Url",t("Use a valid http or https link.","http または https のURLを入力してください。"));
    if (url) row[window.TABELOG_HOST_RE.test(url)?"tabelogUrl":"refUrl"] = url;
    if (value("Place")) row.placeName = value("Place");
    attachLink(row,value("Entity"));
    if (form.closest("#newPlanSheet")) window.hidePlannerDialog(sheet());
    window.addTimeSlotRows(day.day-1,[row]);
    if (again) openEntry();
  }

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!form.matches?.(".plan-entry,.batch-entry")) return;
    event.preventDefault();
    if (form.matches(".plan-entry")) return add(form,false);
    const {rows,errors}=window.tripDraft.parsePlans(by("batchPlans").value,window.SLOT_CATEGORIES);
    if (errors.length) return preview(form);
    if (form.querySelector(".batch-toggle input").checked) {
      form.querySelectorAll(".batch-link").forEach((select,i)=>attachLink(rows[i],select.value));
    }
    if (rows.length) {
      window.hidePlannerDialog(sheet());
      window.addTimeSlotRows(+form.dataset.day-1,rows);
    }
  });
  window.registerDelegatedClick("continue-plan", el => add(el.form,true));
})();
