// Tab 2: Master-Detail Timeline Renderer (Picture 1 Day-by-Day Rail & Picture 2 Hourly Day Detail)

(function() {
  let dayLayout = "list";
  window.registerDelegatedClick("day-layout", el => {
    dayLayout = el.dataset.layout;
    window.renderItineraryCards();
  });
  window.registerDelegatedClick("new-plan", el => {
    const panel = document.getElementById("newPlanSheet");
    if (!panel) return;
    const day = state.selectedScheduleDay;
    if (el.dataset.from) {
      document.getElementById("newSlotTimeFrom_"+day).value = el.dataset.from;
      document.getElementById("newSlotTimeTo_"+day).value = el.dataset.to;
      document.getElementById("newSlotLocFrom_"+day).value = el.dataset.place || "";
    }
    panel.classList.add("open");
    document.getElementById("newSlotDesc_"+day).focus();
  });
  function gapBefore(slots, i, issues, en) {
    if (!i || issues.outOfOrder || issues.reversedIds?.size) return "";
    const previous = slots.slice(0,i).reduce((a,b) => (a.timeTo || "") >= (b.timeTo || "") ? a : b);
    const from = window.parseTimeMinutes(previous.timeTo);
    const until = window.parseTimeMinutes(slots[i].timeFrom);
    if (from == null || until == null || until - from < 45) return "";
    const end = Math.min(until,from+60);
    const to = String(Math.floor(end/60)).padStart(2,"0")+":"+String(end%60).padStart(2,"0");
    return `<li class="time-gap"><button data-action="new-plan" data-from="${window.escapeAttr(previous.timeTo)}" data-to="${to}" data-place="${window.escapeAttr(previous.locTo || "")}">
      ${window.tripIcon("clock")} ${window.formatDurationLabel(until-from,en)} ${en ? "free" : "空き"} <span>${window.escapeHtml(previous.timeTo)} – ${window.escapeHtml(slots[i].timeFrom)}</span> ${window.tripIcon("plus")}</button></li>`;
  }

  let _dayEditOpen = false;
  let _slotDragState = { dayIdx: null, fromIdx: null };

  function clearSlotDragVisuals() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".hourly-row.slot-dragging, .hourly-row.slot-drag-over-top, .hourly-row.slot-drag-over-bottom").forEach(el => {
      el.classList.remove("slot-dragging", "slot-drag-over-top", "slot-drag-over-bottom");
    });
  }

  window.armSlotDrag = function(slotIdx) {
    const row = typeof document !== "undefined" ? document.querySelector(`.hourly-row[data-slot-idx="${slotIdx}"]`) : null;
    if (row) row.setAttribute("draggable", "true");
  };

  window.disarmSlotDrag = function(slotIdx) {
    const row = typeof document !== "undefined" ? document.querySelector(`.hourly-row[data-slot-idx="${slotIdx}"]`) : null;
    if (row) row.setAttribute("draggable", "false");
  };

  window.handleSlotDragStart = function(dayIdx, slotIdx, evt) {
    evt?.stopPropagation?.();
    _slotDragState = { dayIdx, fromIdx: slotIdx };
    if (evt && evt.dataTransfer) {
      evt.dataTransfer.effectAllowed = "move";
      evt.dataTransfer.setData("text/plain", String(slotIdx));
    }
    const el = evt && evt.currentTarget;
    if (el && el.classList) setTimeout(() => el.classList.add("slot-dragging"), 0);
  };

  window.handleSlotDragOver = function(targetIdx, evt) {
    evt?.stopPropagation?.();
    if (evt) {
      evt.preventDefault();
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
    }
    if (_slotDragState.fromIdx === null || _slotDragState.fromIdx === targetIdx) return;
    const el = evt && evt.currentTarget;
    if (!el || !el.classList) return;
    const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    const isBottom = rect ? (evt.clientY > rect.top + rect.height / 2) : (_slotDragState.fromIdx < targetIdx);
    el.classList.toggle("slot-drag-over-top", !isBottom);
    el.classList.toggle("slot-drag-over-bottom", isBottom);
  };

  window.handleSlotDragLeave = function(evt) {
    evt?.stopPropagation?.();
    const el = evt && evt.currentTarget;
    if (el && el.classList) el.classList.remove("slot-drag-over-top", "slot-drag-over-bottom");
  };

  window.handleSlotDrop = function(dayIdx, targetIdx, evt) {
    evt?.stopPropagation?.();
    if (evt) evt.preventDefault();
    const fromIdx = _slotDragState.dayIdx === dayIdx ? _slotDragState.fromIdx : null;
    clearSlotDragVisuals();
    _slotDragState = { dayIdx: null, fromIdx: null };
    if (fromIdx === null || isNaN(fromIdx) || fromIdx === targetIdx) return;
    if (typeof window.reorderDayTimeSlot === "function") {
      window.reorderDayTimeSlot(dayIdx, fromIdx, targetIdx);
    }
  };

  window.handleSlotDragEnd = function() {
    clearSlotDragVisuals();
    _slotDragState = { dayIdx: null, fromIdx: null };
    if (typeof document !== "undefined") {
      document.querySelectorAll(".hourly-row[draggable='true']").forEach(r => r.setAttribute("draggable", "false"));
    }
  };

  const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const FULL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function formatPrettyDate(ymd, dow, en) {
    const m = String(ymd || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return `${ymd || ""} ${dow ? `(${dow})` : ""}`.trim();
    const mon = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    if (en) return `${dow || ""} ${day} ${FULL_MONTHS[mon] || ""}`.trim();
    return `${mon + 1}月${day}日(${dow || ""})`;
  }

  function formatDayNumOnly(ymd, fallbackDay) {
    const m = String(ymd || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? String(parseInt(m[3], 10)) : `D${fallbackDay}`;
  }

  window.setScheduleViewMode = function(mode) {
    const valid = (mode === "day" || mode === "compact") ? mode : "timeline";
    state.scheduleViewMode = valid;
    if (valid !== "day") _dayEditOpen = false;
    window.saveState({ skipRevBump: true });
    window.renderItineraryCards();
  };

  window.openScheduleDayDetail = function(dayNum) {
    const n = parseInt(dayNum, 10);
    if (Number.isNaN(n) || n < 1) return;
    state.scheduleViewMode = "day";
    state.selectedScheduleDay = n;
    _dayEditOpen = false;
    state.activeRegionKey = "ALL";
    window.clearItinerarySearch();
    window._dirtyTabs.add("itinerary");
    window.switchTab("itinerary", null, { skipScroll: true });
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.closeScheduleDayDetail = function() {
    state.scheduleViewMode = "timeline";
    _dayEditOpen = false;
    window.saveState({ skipRevBump: true });
    window.renderItineraryCards();
  };

  window.toggleDayDetailInlineEdit = function() {
    _dayEditOpen = !_dayEditOpen;
    window.renderItineraryCards();
  };

  function buildProportionalBarHtml(slots) {
    if (!Array.isArray(slots) || slots.length === 0) {
      return `<div class="tl-cat-bar"><span class="tl-cat-seg tl-seg-other" style="flex-grow:1;opacity:0.35;"></span></div>`;
    }
    const segs = slots.map(s => {
      const cat = s.category || "other";
      const mins = typeof window.computeSlotDurationMinutes === "function" ? window.computeSlotDurationMinutes(s) : null;
      const weight = Math.max(20, mins || 60);
      return `<span class="tl-cat-seg tl-seg-${window.escapeAttr(cat)}" style="flex-grow:${weight};flex-basis:0px;"></span>`;
    }).join("");
    return `<div class="tl-cat-bar" role="img" aria-label="Category timeline breakdown">${segs}</div>`;
  }

  function getDayTimeSpan(slots, en) {
    if (!Array.isArray(slots) || slots.length === 0) return en ? "No plans yet" : "予定未登録";
    const first = slots[0].timeFrom || "";
    const last = slots[slots.length - 1].timeTo || slots[slots.length - 1].timeFrom || "";
    if (first && last && last !== first) return `${first} – ${last}`;
    return first ? `${first} ${en ? "onwards" : "〜"}` : "";
  }

  window.renderScheduleTimelineView = function(daysList, filtered, locMeta, dayPrefMap, en) {
    const container = document.getElementById("itineraryList");
    if (!container) return;

    const countdown = typeof window.computeTripCountdown === "function"
      ? window.computeTripCountdown(state.startDate, state.endDate)
      : { status: "none", labelEn: "", labelJa: "", todayLabelEn: "", todayLabelJa: "" };

    const budget = window.computeBudgetSummary();
    const legendHtml = (window.SLOT_CATEGORIES || []).map(c =>
      `<li><span class="tl-legend-dot tl-seg-${c.key}"></span>${window.escapeHtml(en ? c.labelEn : c.labelJa)}</li>`
    ).join("");

    const headerHtml = `
      <div class="tl-header-bar">
        <div class="tl-header-top">
          <h2 class="tl-header-title">${en ? "Day by day" : "日別タイムライン"}</h2>
          <div class="tl-meta-pills">
            ${countdown.status !== "none" ? `<span class="tl-countdown-pill">⏳ ${window.escapeHtml(en ? countdown.labelEn : countdown.labelJa)}</span>` : ""}
          </div>
        </div>
        <ul class="tl-cat-legend" aria-label="Category legend">${legendHtml}</ul>
      </div>
    `;

    const todayRowHtml = countdown.status === "upcoming" ? `
      <div class="tl-today-row">
        <span class="tl-today-dot"></span>
        <span class="tl-today-badge">${en ? "Today" : "今日"}</span>
        <span>${window.escapeHtml(en ? `${countdown.todayLabelEn} · ${countdown.labelEn}` : `${countdown.todayLabelJa} · ${countdown.labelJa}`)}</span>
      </div>
    ` : "";

    let railItemsHtml = "";
    filtered.forEach((d, fIdx) => {
      const idx = d.day - 1;
      if (fIdx > 0 && typeof window.buildInterDayTransitConnector === "function") {
        const conn = window.buildInterDayTransitConnector(filtered[fIdx - 1], d, en);
        if (conn) {
          const metaParts = [conn.dateLabel, conn.timeLabel, conn.durationLabel].filter(Boolean).join(" · ");
          railItemsHtml += `
            <div class="tl-item-wrap">
              <span class="tl-node-transit" aria-hidden="true">🚆</span>
              <div class="tl-transit-card">
                <div class="tl-transit-route">${window.escapeHtml(conn.fromLabel)} → ${window.escapeHtml(conn.toLabel)}</div>
                <div class="tl-transit-meta">${window.escapeHtml(metaParts || conn.legSummary)}</div>
              </div>
            </div>
          `;
        }
      }

      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      const dayTotal = window.dayEstimate(d,budget).total;
      const timeSpan = getDayTimeSpan(slots, en);
      const unrecInfo = locMeta.dayUnrecognizedByDayNum && locMeta.dayUnrecognizedByDayNum[d.day];
      const isUnrec = !!(unrecInfo && unrecInfo.unrecognized);
      const unrecHtml = isUnrec
        ? `<span class="unrecognized-badge">❗ ${en ? `"${window.escapeHtml(unrecInfo.raw || "")}" → Tokyo` : `「${window.escapeHtml(unrecInfo.raw || "")}」→ 東京`}</span>`
        : "";
      const dayPref = dayPrefMap.get(d) || null;
      const prefHtml = dayPref
        ? `<span class="pref-day-badge">📍 ${window.escapeHtml(en ? `${dayPref.nameEn} Pref.` : dayPref.nameJa)}</span>`
        : "";

      railItemsHtml += `
        <div class="tl-item-wrap">
          <span class="tl-node-circle" aria-hidden="true"></span>
          <article id="day-card-${d.day}" data-day-idx="${idx}" draggable="false"
            ondragstart="handleDayDragStart(${idx}, event)"
            ondragover="handleDayDragOver(${idx}, event)"
            ondragleave="handleDayDragLeave(event)"
            ondrop="handleDayDrop(${idx}, event)"
            ondragend="handleDayDragEnd()"
            onclick="if(!event.target.closest('button,a,input,select,.day-drag-handle'))openScheduleDayDetail(${d.day})"
            class="day-card tl-day-card ${d.passCovered ? "pass-active" : ""} ${d.needsAttention || isUnrec ? "needs-attention" : ""}">
            <div class="tl-day-top">
              <div class="tl-day-date-left">
                <span class="day-drag-handle" onmousedown="armDayDrag(${idx})" onmouseup="disarmDayDrag(${idx})" title="${en ? "Drag to reorder day" : "ドラッグして並べ替え"}">⠿</span>
                <span>${window.escapeHtml(formatPrettyDate(d.date, d.dow, en))}</span>
                ${prefHtml}
                ${unrecHtml}
                ${d.passCovered ? `<span class="pass-badge">🚄 ${en ? "Pass Active" : "パス適用"}</span>` : ""}
              </div>
              <div class="tl-day-right">
                <span class="day-cost-pill" style="font-size:12px;padding:3px 9px;">${window.fmtJpy(dayTotal)}</span>
                <button class="tl-day-pill" data-action="open-day-detail" data-day-num="${Number(d.day)}">Day ${Number(d.day)}</button>
              </div>
            </div>
            <h3 class="tl-day-title">${window.escapeHtml(d.routeJp || d.region || (en ? "Open day" : "未定"))}</h3>
            ${d.routeEn ? `<p class="tl-day-summary">${window.escapeHtml(d.routeEn)}</p>` : ""}
            ${buildProportionalBarHtml(slots)}
            <div class="tl-day-footer">
              <div>
                <span class="tl-day-time-accent">${window.escapeHtml(timeSpan)}</span>
                <span> · ${slots.length} ${en ? (slots.length === 1 ? "plan" : "plans") : "件"} · ${window.escapeHtml(window.formatRegionLabel(d.region || "", en))}</span>
              </div>
              <span class="tl-chevron" aria-hidden="true">›</span>
            </div>
          </article>
        </div>
      `;
    });

    container.innerHTML = `${headerHtml}<div class="tl-rail">${todayRowHtml}${railItemsHtml}</div>`;
  };

  window.renderScheduleDayDetailView = function(daysList, dayNum, locMeta, dayPrefMap, en) {
    const container = document.getElementById("itineraryList");
    if (!container) return;
    const d = daysList.find(x => x.day === dayNum) || daysList[0];
    if (!d) {
      state.scheduleViewMode = "timeline";
      window.renderScheduleTimelineView(daysList, daysList, locMeta, dayPrefMap, en);
      return;
    }
    state.selectedScheduleDay = d.day;
    const idx = d.day - 1;
    const ds = window.curData() || {};
    const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
    const weatherTip = window.getSeasonWeatherTip(d.region, state.startDate || d.date, en);
    const timeSpan = getDayTimeSpan(slots, en);
    const nextSlotDef = window.computeNextSlotDefaults(d, en);
    const prevDay = idx > 0 ? daysList[idx - 1] : null;
    const nextDay = idx < daysList.length - 1 ? daysList[idx + 1] : null;

    const pickerHtml = `
      <div class="day-picker-bar" role="navigation" aria-label="Day switcher">
        <button type="button" class="btn" style="font-size:12px;padding:6px 11px;flex-shrink:0;" onclick="closeScheduleDayDetail()">← ${en ? "All Days" : "全日程"}</button>
        ${daysList.map(x => `
          <button type="button" class="day-picker-pill ${x.day === d.day ? "active" : ""}" onclick="openScheduleDayDetail(${x.day})" title="${window.escapeAttr(`Day ${x.day}: ${x.routeJp || ""}`)}">
            <span class="day-picker-dow">${window.escapeHtml(x.dow || (en ? "Day" : "日"))}</span>
            <span class="day-picker-num">${window.escapeHtml(formatDayNumOnly(state.startDate && x.date, x.day))}</span>
          </button>
        `).join("")}
      </div>
    `;

    const inlineEditHtml = _dayEditOpen ? `
      <div style="margin-top:14px;padding-top:14px;border-top:1px dashed var(--border-strong);display:grid;gap:10px;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;">
          <div>
            <label class="slot-field-lbl">${en ? "Region / City" : "エリア・都市"}</label>
            <input type="text" class="search-input" style="width:100%;min-width:0;" value="${window.escapeAttr(d.region || "")}" onchange="updateDayRegionAndMap(${idx}, this.value)">
          </div>
          <div>
            <label class="slot-field-lbl">${en ? "Hotel Base" : "宿泊ホテル"}</label>
            <input type="text" class="search-input" style="width:100%;min-width:0;" value="${window.escapeAttr(d.hotel || "")}" onchange="updateDayField(${idx}, 'hotel', this.value)">
          </div>
          <div>
            <label class="slot-field-lbl">${en ? "Stay (¥)" : "宿泊費 (¥)"}</label>
            <input type="number" class="editable-num" style="width:100%;" min="0" step="100" value="${Number(d.stay) || 0}" onchange="updateDayField(${idx}, 'stay', this.value, this)">
          </div>
          <div>
            <label class="slot-field-lbl">${en ? "Travel (¥)" : "交通費 (¥)"}</label>
            <input type="number" class="editable-num" style="width:100%;" min="0" step="100" value="${Number(d.travelBase) || 0}" onchange="updateDayField(${idx}, 'travelBase', this.value, this)">
          </div>
          <div>
            <label class="slot-field-lbl">${en ? "Dining & Fun (¥)" : "食・遊 (¥)"}</label>
            <input type="number" class="editable-num" style="width:100%;" min="0" step="100" value="${Number(d.fun) || 0}" onchange="updateDayField(${idx}, 'fun', this.value, this)">
          </div>
        </div>
        <div>
          <label class="slot-field-lbl">${en ? "Day Route Title" : "ルートタイトル"}</label>
          <input type="text" class="search-input" style="width:100%;" value="${window.escapeAttr(d.routeJp || "")}" onchange="updateDayRouteAndMap(${idx}, this.value)">
        </div>
        <div>
          <label class="slot-field-lbl">${en ? "Summary & Tip" : "概要・メモ"}</label>
          <input type="text" class="search-input" style="width:100%;" value="${window.escapeAttr(d.routeEn || "")}" onchange="updateDayField(${idx}, 'routeEn', this.value)">
        </div>
      </div>
    ` : "";

    const icon = window.tripIcon;
    const title = d.routeJp || d.region || (en ? "Open day" : "予定未定");
    const date = state.startDate ? formatPrettyDate(d.date, d.dow, en) : "";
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
      <div class="day-scene" id="day-card-${d.day}">
        <img alt="" src="${window.escapeAttr(window.getSeasonInfoFromDate(state.startDate).asset)}">
        <div><div class="eyebrow">Day ${d.day} / ${daysList.length} ${date ? " · " + window.escapeHtml(date) : ""}</div>
          <h2>${window.escapeHtml(title)}</h2>
          <p>${d.passCovered ? (en ? "Pass active · " : "パス適用中 · ") : ""}${window.escapeHtml(d.region || "")}${d.region ? " · " : ""}${window.escapeHtml(timeSpan)}</p>
        </div>
        <button class="photo-btn" onclick="toggleDayDetailInlineEdit()">${icon("edit")} ${en ? (_dayEditOpen ? "Done" : "Edit day") : (_dayEditOpen ? "完了" : "日程編集")}</button>
      </div>
      ${inlineEditHtml}
    `;

    const slotIssues = typeof window.analyzeTimeSlotIssues === "function"
      ? window.analyzeTimeSlotIssues(slots)
      : { reversedIds: new Set(), overlapIds: new Set(), outOfOrder: false };

    const hourlyHtml = slots.length === 0 ? `
      <div class="section-card" style="text-align:center;padding:22px;">
        <p class="lead" style="margin-bottom:10px;">${en ? "No hourly plans yet for this day." : "この日の時間帯別プランはまだありません。"}</p>
        <button type="button" class="btn btn-primary" onclick="fillStarterTimeSlots(${idx}, event)">✨ ${en ? "Fill Starter Slots" : "基本プランを自動生成"}</button>
      </div>
    ` : `<ol class="hourly-rail">${slots.map((s, sIdx) => {
      const catMeta = (window.SLOT_CATEGORIES || []).find(c => c.key === (s.category || "sightseeing")) || { key: "other", icon: "📌", labelEn: "Other", labelJa: "その他" };
      const durMins = typeof window.computeSlotDurationMinutes === "function" ? window.computeSlotDurationMinutes(s) : null;
      const durStr = durMins && typeof window.formatDurationLabel === "function" ? window.formatDurationLabel(durMins, en) : "";
      const links = typeof window.resolveSlotLinks === "function" ? window.resolveSlotLinks(s, d, ds, en) : {};
      const sIdStr = s.id != null ? String(s.id) : `idx_${sIdx}`;
      const isOverlap = slotIssues.overlapIds && slotIssues.overlapIds.has(sIdStr);
      const chips = [];
      if (isOverlap) {
        chips.push(`<span class="hourly-overlap-badge" title="${window.escapeAttr(en ? "Overlaps with an earlier scheduled activity" : "前の予定と時間帯が重複しています")}">⚠ ${en ? "Overlap" : "重複"}</span>`);
      }
      const slotIcon = {travel:"train", stay:"bed",meal:"meal",sightseeing:"view",shopping:"wallet"};
      const route = [s.locFrom,s.locTo].filter(Boolean).join(" → ") || links.venueName || "";
      return `
        ${gapBefore(slots,sIdx,slotIssues,en)}
        <li class="hourly-row" data-slot-idx="${sIdx}" draggable="false"
          ondragstart="handleSlotDragStart(${idx}, ${sIdx}, event)"
          ondragover="handleSlotDragOver(${sIdx}, event)"
          ondragleave="handleSlotDragLeave(event)"
          ondrop="handleSlotDrop(${idx}, ${sIdx}, event)"
          ondragend="handleSlotDragEnd()">
          <div class="hourly-time-col">
            <div class="hourly-time-start">${window.escapeHtml(s.timeFrom || "")}</div>
            <div class="hourly-time-end">${window.escapeHtml(s.timeTo || "")}</div>
          </div>
          <div class="hourly-track-col"><span class="stop-symbol symbol-${catMeta.key}" title="${window.escapeAttr(en ? catMeta.labelEn : catMeta.labelJa)}">${icon(slotIcon[catMeta.key] || "pin")}</span></div>
          <div class="hourly-slot-card" role="button" tabindex="0" data-slot-id="${window.escapeAttr(s.id)}"
            onclick="if(!event.target.closest('.hourly-drag-handle'))openPlanDetailModal(${idx}, this.dataset.slotId)"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPlanDetailModal(${idx}, this.dataset.slotId);}">
            <div class="hourly-slot-top">
              <div style="display:flex;align-items:baseline;flex-wrap:wrap;">
                <span class="hourly-drag-handle" onmousedown="armSlotDrag(${sIdx})" onmouseup="disarmSlotDrag(${sIdx})" title="${en ? "Drag to reorder (keeps timings unchanged)" : "ドラッグで並べ替え（時刻は変更されません）"}">⠿</span>
                <span class="hourly-slot-title">${window.escapeHtml(s.desc || s.placeName || s.locTo || "")}</span>
                ${durStr ? `<span class="hourly-slot-dur">· ${window.escapeHtml(durStr)}</span>` : ""}
              </div>
              ${icon("right")}
            </div>
            ${route ? `<div class="hourly-slot-loc">${window.escapeHtml(route)}</div>` : ""}
            ${chips.join("")}
          </div>
        </li>
      `;
    }).join("")}</ol>`;

    const addBarHtml = `
      <div class="slot-add-bar">
        <div>
          <label class="slot-field-lbl">${en ? "Time" : "時間"}</label>
          <div class="slot-time-wrap">
            <input type="time" id="newSlotTimeFrom_${d.day}" class="slot-time-input" value="${window.escapeAttr(nextSlotDef.timeFrom)}">
            <span>→</span>
            <input type="time" id="newSlotTimeTo_${d.day}" class="slot-time-input" value="${window.escapeAttr(nextSlotDef.timeTo)}">
          </div>
        </div>
        <div>
          <label class="slot-field-lbl">${en ? "Category" : "カテゴリ"}</label>
          <select id="newSlotCat_${d.day}" class="slot-cat-select slot-cat-sightseeing" style="padding:6px 10px;">
            ${(window.SLOT_CATEGORIES || []).map(c => `<option value="${c.key}">${c.icon} ${en ? c.labelEn : c.labelJa}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="slot-field-lbl">${en ? "From → To" : "出発地 → 目的地"}</label>
          <div class="slot-loc-wrap">
            <input type="text" id="newSlotLocFrom_${d.day}" class="slot-loc-input" value="${window.escapeAttr(nextSlotDef.locFrom)}" placeholder="${en ? "From..." : "出発地..."}">
            <span>→</span>
            <input type="text" id="newSlotLocTo_${d.day}" class="slot-loc-input" placeholder="${en ? "To..." : "目的地..."}">
          </div>
        </div>
        <div>
          <label class="slot-field-lbl">${en ? "Activity" : "予定詳細"}</label>
          <input type="text" id="newSlotDesc_${d.day}" class="slot-desc-input" placeholder="${en ? "Dinner, transit, sightseeing..." : "食事、移動、観光など..."}" onkeydown="if(event.key==='Enter'){addDayTimeSlot(${idx}, event);}">
        </div>
        <div>
          <button type="button" class="btn btn-primary" style="padding:7px 12px;font-size:12px;" onclick="addDayTimeSlot(${idx}, event)">${en ? "+ Add Plan" : "+ 予定追加"}</button>
        </div>
      </div>
    `;

    const navFooterHtml = `
      <div class="day-detail-nav-footer">
        ${prevDay ? `<button type="button" class="btn" onclick="openScheduleDayDetail(${prevDay.day})">← Day ${prevDay.day}</button>` : `<span></span>`}
        ${nextDay ? `<button type="button" class="btn" onclick="openScheduleDayDetail(${nextDay.day})">Day ${nextDay.day} →</button>` : `<span></span>`}
      </div>
    `;

    container.innerHTML = `${pickerHtml}${heroHtml}
      <div class="day-columns layout-${dayLayout}">
        <div class="day-plans">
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
        ${dayLayout !== "list" ? '<div id="dayMapHost"></div>' : ""}
      </div>
      ${navFooterHtml}
      <div id="newPlanSheet" class="modal-backdrop" role="dialog" aria-modal="true" onclick="if(event.target===this)closeAllModals()">
        <div class="modal-card"><div class="sheet-head"><h3>${en ? "Add a plan" : "予定を追加"}</h3><button class="icon-btn" aria-label="Close" onclick="closeAllModals()">×</button></div>
        ${addBarHtml}</div>
      </div>`;
    window.mountPlannerMap();
    const active = container.querySelector(".day-picker-pill.active");
    if (active?.parentElement) active.parentElement.scrollLeft = active.offsetLeft - active.parentElement.clientWidth / 2 + 24;
  };
})();
