// One day, with an optional map and inline editor.
(function() {
  const {t,icon,esc,attr,by,view} = window.tripTools;
  const dayView = () => view("itinerary");
  window.registerDelegatedClick("day-layout", el => {
    dayView().layout = el.dataset.layout;
    window.renderItineraryCards();
  });
  window.toggleDayDetailInlineEdit = function() {
    dayView().editing = !dayView().editing;
    window.renderItineraryCards();
    by(dayView().editing ? "dayRegion" : "editDay")?.focus?.({preventScroll:true});
  };

  window.registerDelegatedClick("day-jump", el => {
    const section=by(el.dataset.target);
    section?.focus({preventScroll:true});
    section?.scrollIntoView({block:"start"});
  });
  function splitSummary(d) {
    const total=window.dayEstimate(d,window.computeBudgetSummary()).total;
    return `<span>${icon("bed")} ${esc(d.hotel || t("No stay","宿泊なし"))}</span>
      <button data-action="jump-budget-day" data-day-num="${d.day}">${icon("wallet")} ${window.fmtJpy(total)} ${icon("upRight")}</button>
      <button class="day-jump" data-action="day-jump" data-target="dayMapHost">${icon("pin")} ${t("Day map","地図へ")}</button>`;
  }
  function fitNotes(input) {
    input.style.height="auto";
    input.style.height=input.scrollHeight+2+"px";
  }
  function editor(d,idx) {
    const notes=(key,label)=>`<label class="day-field-${key}">${label}
      <textarea rows="2" data-change-action="day-field" data-field="${key}">${esc(d[key] || "")}</textarea></label>`;
    const field = (name,label,id="",number=false) =>
      `<label class="day-field-${name}">${label}
        <input ${id?`id="${id}"`:""} type="${number?"number":"text"}" ${number?'min="0" step="1" inputmode="numeric"':""}
         class="search-input" value="${attr(d[name]??"")}"
         data-change-action="day-field" data-field="${name}"></label>`;
    const unit = state.budgetMode==="per_person" ? t(" · each","・1名") : "";
    return `<div class="day-editor" data-day-idx="${idx}">
      ${field("region",t("City or area","都市・エリア"),"dayRegion")}
      ${field("routeJp",t("Day title","日程タイトル"),"dayTitleInput")}
      ${field("hotel",t("Hotel for this night","今夜の宿"),"dayHotel")}
      ${field("stay",t("Night (¥)","宿泊費 (¥)")+(state.shareHotelRoom?"":unit),"dayRate",true)}
      ${field("fun",t("Food & activities (¥)","食事・観光 (¥)")+unit,"dayFun",true)}
      ${notes("routeEn",t("Summary","概要"))}
      ${notes("tip",t("Travel notes","メモ"))}
      <p>${t("Use Fares for journeys or edit the transport total in Budget.","交通費は「運賃」で区間ごとに、または「予算」で合計額を編集できます。")}</p>
    </div>`;
  }

  function dayInfo(d,count) {
    const slots = d.timeSlots || [];
    const label = state.startDate ? window.tripTools.date(d.date,d.day,{weekday:"short",day:"numeric",month:"long"}) : "";
    const title = window.routeTitle(d);
    const status = [t(`Day ${d.day} of ${count}`,`${count}日間の${d.day}日目`), label].filter(Boolean);
    const sub = [d.region!==title && d.region, slots.length ? t(`${slots.length} ${slots.length===1?"plan":"plans"}`,`${slots.length}件`) : "",
      slots.length ? window.dayTimeSpan(slots,window.isEn()) : "",d.passCovered && t("Pass active","パス適用中")].filter(Boolean);
    return `<div class="eyebrow">${esc(status.join(" · "))}</div><h1>${esc(title)}</h1>
      ${sub.length?`<p>${esc(sub.join(" · "))}</p>`:""}`;
  }

  // Keep the active input alive when tabbing from area to title to hotel.
  window.patchDayInfo = function(d) {
    const days = window.curData().days;
    if (by("dayInfo")) by("dayInfo").innerHTML = dayInfo(d,days.length);
    for (const [id,value] of [["dayHotel",d.hotel],["dayRate",d.stay],["dayTitleInput",d.routeJp],["dayRegion",d.region]]) {
      const input = by(id);
      if (input && input!==document.activeElement) input.value = value ?? "";
    }
    if (by("splitSummary")) by("splitSummary").innerHTML=splitSummary(d);
    if (by("dayCosts")) by("dayCosts").innerHTML = window.costBreakdown(d)+window.stayPreview(d);
    if (window.routeMapDay) window.renderOverviewMapOnly();
  };

  function gapBefore(previous, slot, issues, en) {
    if (!previous || issues.outOfOrder || issues.reversedIds.size) return "";
    const from = window.parseTimeMinutes(previous.timeTo);
    const until = window.parseTimeMinutes(slot.timeFrom);
    if (from == null || until == null || until - from < 45) return "";
    const end = Math.min(until,from+60);
    const to = String(Math.floor(end/60)).padStart(2,"0")+":"+String(end%60).padStart(2,"0");
    return `<li class="time-gap"><button data-action="new-plan" data-from="${window.escapeAttr(previous.timeTo)}" data-to="${to}" data-place="${window.escapeAttr(previous.locTo || "")}">
      ${window.tripIcon("clock")} ${window.formatDurationLabel(until-from,en)} ${en ? "free" : "空き"} <span>${window.escapeHtml(previous.timeTo)} – ${window.escapeHtml(slot.timeFrom)}</span> ${window.tripIcon("plus")}</button></li>`;
  }

  window.renderScheduleDayDetailView = function(daysList, dayNum, en) {
    const container = document.getElementById("itineraryList");
    if (!container) return;
    const d = daysList.find(x => x.day === dayNum) || daysList[0];
    if (!d) return;
    const dayLayout = dayView().layout || "list";
    state.selectedScheduleDay = d.day;
    const idx = d.day - 1;
    const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
    const weatherTip = window.getSeasonWeatherTip(d.region, state.startDate || d.date, en);
    const prevDay = idx > 0 ? daysList[idx - 1] : null;
    const nextDay = idx < daysList.length - 1 ? daysList[idx + 1] : null;

    const editing = dayView().editing;
    const heroHtml = `
      <div class="day-top">
        <button class="day-all" onclick="closeScheduleDayDetail()">${icon("left")}${en ? "All days" : "全日程"}</button>
        <div class="day-layout">
          ${["list","split","map"].map((mode,i) => `<button data-action="day-layout" data-layout="${mode}" aria-pressed="${mode === dayLayout}">${(en ? ["Timeline","Split","Map"] : ["日程","分割","地図"])[i]}</button>`).join("")}
        </div>
        <div class="date-arrows">
          <button class="btn" aria-label="${en?"Previous day":"前日"}" data-action="open-day-detail" data-day-num="${idx}" ${prevDay?"":"disabled"}>${icon("left")}</button>
          <button class="btn" aria-label="${en?"Next day":"翌日"}" data-action="open-day-detail" data-day-num="${idx+2}" ${nextDay?"":"disabled"}>${icon("right")}</button>
        </div>
      </div>

      <header class="day-heading" id="day-card-${d.day}">
        <div id="dayInfo">${dayInfo(d,daysList.length)}</div>
        <div class="day-tools">
          ${dayLayout==="map" ? `<button class="btn btn-primary" data-action="new-plan">${icon("plus")}${t("Add plan","予定追加")}</button>` : ""}
          <button id="editDay" class="btn ${editing?"btn-primary":""}" aria-expanded="${!!editing}" onclick="toggleDayDetailInlineEdit()">
          ${icon(editing?"check":"edit")} ${editing?t("Done","完了"):t("Edit day","日程編集")}
          </button>
        </div>
      </header>
      ${dayLayout==="split"?`<div id="splitSummary">${splitSummary(d)}</div>`:""}
      ${editing?editor(d,idx):""}
      ${window.dayFares(d)}`;

    const slotIssues = window.analyzeTimeSlotIssues(slots);
    let latest = null;
    const hourlyHtml = slots.length === 0 ? `
      <div class="empty-plans">
        ${icon("clock")}
        <h3>${t("What’s first?","最初の予定は？")}</h3>
        <p>${t("Add a plan or paste several at once. Edit the day to set the city, hotel and spending.","予定を1件ずつ追加するか、まとめて貼り付けてください。日程編集で都市・ホテル・費用を設定できます。")}</p>
        <button class="text-btn" data-day-idx="${idx}" data-action="add-sample">${t("Use a sample schedule","サンプル日程を使う")}</button>
      </div>
    ` : `<ol class="hourly-rail">${slots.map((s, sIdx) => {
      const catMeta = (window.SLOT_CATEGORIES || []).find(c => c.key === (s.category || "sightseeing")) || { key: "other", icon: "📌", labelEn: "Other", labelJa: "その他" };
      const durMins = typeof window.computeSlotDurationMinutes === "function" ? window.computeSlotDurationMinutes(s) : null;
      const durStr = durMins && typeof window.formatDurationLabel === "function" ? window.formatDurationLabel(durMins, en) : "";
      const sIdStr = s.id != null ? String(s.id) : `idx_${sIdx}`;
      const isOverlap = slotIssues.overlapIds && slotIssues.overlapIds.has(sIdStr);
      const chips = [];
      if (!window.tripDraft.validRange(s.timeFrom,s.timeTo)) chips.push(`<span class="hourly-overlap-badge">${t("Check times","時刻を確認")}</span>`);
      if (isOverlap) {
        chips.push(`<span class="hourly-overlap-badge" title="${window.escapeAttr(en ? "Overlaps with an earlier scheduled activity" : "前の予定と時間帯が重複しています")}">⚠ ${en ? "Overlap" : "重複"}</span>`);
      }
      const route = [...new Set([s.locFrom,s.locTo].filter(Boolean))].join(" → ") || s.placeName || "";
      const gap = gapBefore(latest,s,slotIssues,en);
      if (!latest || window.parseTimeMinutes(latest.timeTo) < window.parseTimeMinutes(s.timeTo)) latest = s;
      return `
        ${gap}
        <li class="hourly-row" data-day-idx="${idx}" data-slot-idx="${sIdx}" draggable="false"
          data-reorder="slot">
          <div class="hourly-time-col">
            <div class="hourly-time-start">${window.escapeHtml(s.timeFrom || "")}</div>
            <div class="hourly-time-end">${window.escapeHtml(s.timeTo || "")}</div>
          </div>
          <div class="hourly-track-col"><span class="stop-symbol symbol-${catMeta.key}" title="${window.escapeAttr(en ? catMeta.labelEn : catMeta.labelJa)}">${window.tripTools.slotIcon(catMeta.key)}</span></div>
          <div class="hourly-slot-card" role="button" tabindex="0" data-slot-id="${window.escapeAttr(s.id)}"
            onclick="if(!event.target.closest('.hourly-drag-handle'))openPlanDetailModal(+this.closest('li').dataset.dayIdx, this.dataset.slotId)"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="hourly-slot-top">
              <div style="display:flex;align-items:baseline;flex-wrap:wrap;">
                <span class="hourly-drag-handle" title="${en ? "Drag to reorder (keeps timings unchanged)" : "ドラッグで並べ替え（時刻は変更されません）"}">⠿</span>
                <span class="hourly-slot-title">${window.escapeHtml(s.desc || s.placeName || s.locTo || "")}</span>
              </div>
              ${icon("right")}
            </div>
            <div class="hourly-slot-loc">${esc([route,durStr].filter(Boolean).join(" · "))}</div>
            ${chips.join("")}
          </div>
        </li>
      `;
    }).join("")}</ol>`;

    const navFooterHtml = `
      <div class="day-detail-nav-footer">
        ${prevDay ? `<button type="button" class="btn" data-action="open-day-detail" data-day-num="${prevDay.day}">← ${t(`Day ${prevDay.day}`,`${prevDay.day}日目`)}</button>` : `<span></span>`}
        ${nextDay ? `<button type="button" class="btn" data-action="open-day-detail" data-day-num="${nextDay.day}">${t(`Day ${nextDay.day}`,`${nextDay.day}日目`)} →</button>` : `<span></span>`}
      </div>
    `;

    container.innerHTML = `${heroHtml}
      <div class="day-columns layout-${dayLayout}">
        <div class="day-plans" id="dayPlans" tabindex="-1">
          <div class="plan-heading"><h2><span>${en?"Day plan":"予定"}</span><span class="phone-day">${en?"Day ":""}${idx+1}${en?"":"日目"}</span></h2>
            ${window.copyDaysButton(d,daysList.length,idx)}
            <button class="btn btn-primary" data-action="new-plan">${icon("plus")} ${en?"Add plan":"予定追加"}</button>
          </div>
          ${hourlyHtml}
          <details class="day-notes"><summary>${en ? "Notes & seasonal tips" : "メモと季節のヒント"}</summary>
            ${[d.routeEn,d.tip,weatherTip].filter(Boolean).map(line => `<p>${window.escapeHtml(line)}</p>`).join("")}
            <button class="btn" data-action="switch-tab" data-tab="rail">${en?"Rail & transit":"鉄道・交通"}</button>
            <button class="btn" data-action="switch-tab" data-tab="access">${en?"Local transport":"地下鉄・バス"}</button>
          </details>
        </div>
        <div class="trip-context" id="dayCosts">${window.costBreakdown(d)}${window.stayPreview(d)}</div>
        ${dayLayout !== "list" ? `<div id="dayMapHost" tabindex="-1">${dayLayout==="split"?`<button class="day-jump" data-action="day-jump" data-target="dayPlans">${icon("left")}${t("Back to plan","予定へ戻る")}</button>`:""}</div>` : ""}
      </div>
      ${navFooterHtml}
      ${window.planEntrySheet(d)}`;
    if (editing) container.querySelectorAll?.(".day-editor textarea").forEach(input=>{
      fitNotes(input);
      input.addEventListener("input",()=>fitNotes(input));
    });
    window.mountPlannerMap();
  };
})();
