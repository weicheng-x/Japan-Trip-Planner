// Day list, mode changes and plan drag ordering.

(function() {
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

  window.setScheduleViewMode = function(mode) {
    const valid = (mode === "day" || mode === "compact") ? mode : "timeline";
    state.scheduleViewMode = valid;
    if (valid !== "day") window.tripTools.view('itinerary').editing = false;
    window.saveState({ skipRevBump: true });
    window.renderItineraryCards();
  };

  window.openScheduleDayDetail = function(dayNum) {
    const n = parseInt(dayNum, 10);
    if (Number.isNaN(n) || n < 1) return;
    state.scheduleViewMode = "day";
    state.selectedScheduleDay = n;
    window.tripTools.view('itinerary').editing = false;
    state.activeRegionKey = "ALL";
    window.clearItinerarySearch();
    if (state.activeTab === "itinerary") {
      window.renderTabById("itinerary");
      window.saveState({skipRevBump:true, debounce:true});
    } else {
      window._dirtyTabs.add("itinerary");
      window.switchTab("itinerary", null, {skipScroll:true});
    }
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.closeScheduleDayDetail = function() {
    state.scheduleViewMode = "timeline";
    window.tripTools.view('itinerary').editing = false;
    window.saveState({ skipRevBump: true });
    window.renderItineraryCards();
  };

  function buildProportionalBarHtml(slots) {
    if (!Array.isArray(slots) || slots.length === 0) {
      return "";
    }
    const segs = slots.map(s => {
      const cat = s.category || "other";
      const mins = typeof window.computeSlotDurationMinutes === "function" ? window.computeSlotDurationMinutes(s) : null;
      const weight = Math.max(20, mins || 60);
      return `<span class="tl-cat-seg tl-seg-${window.escapeAttr(cat)}" style="flex-grow:${weight};flex-basis:0px;"></span>`;
    }).join("");
    return `<div class="tl-cat-bar" role="img" aria-label="Category timeline breakdown">${segs}</div>`;
  }

  window.routeTitle = function(d) {
    const title = String(d.routeJp || "").replace(/^(?:Day\s*\d+|\d+日目)\s*[:：·•–—-]\s*/i,"");
    return title || d.region || window.tripTools.t("Open day","予定未定");
  };

  window.dayTimeSpan = function(slots, en) {
    if (!slots.length) return en ? "No plans yet" : "予定未登録";
    let first = "", last = "";
    for (const s of slots) {
      if (s.timeFrom && (!first || s.timeFrom < first)) first = s.timeFrom;
      const end = s.timeTo || s.timeFrom;
      if (end && end > last) last = end;
    }
    return first && last && last !== first ? `${first} – ${last}` : first;
  };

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
            ${countdown.status !== "none" ? `<span class="tl-countdown-pill">${window.escapeHtml(en ? countdown.labelEn : countdown.labelJa)}</span>` : ""}
          </div>
        </div>
        <ul class="tl-cat-legend" aria-label="Category legend">${legendHtml}</ul>
      </div>
    `;

    let railItemsHtml = "";
    filtered.forEach((d, fIdx) => {
      const idx = d.day - 1;
      if (fIdx > 0 && filtered[fIdx-1].day + 1 === d.day && typeof window.buildInterDayTransitConnector === "function") {
        const conn = window.buildInterDayTransitConnector(filtered[fIdx - 1], d, en);
        if (conn) {
          const metaParts = [conn.dateLabel, conn.timeLabel, conn.durationLabel].filter(Boolean).join(" · ");
          railItemsHtml += `
            <div class="tl-item-wrap">
              <span class="tl-node-transit" aria-hidden="true">↓</span>
              <div class="tl-transit-card">
                <div class="tl-transit-route">${window.escapeHtml(conn.fromLabel)} → ${window.escapeHtml(conn.toLabel)}</div>
                <div class="tl-transit-meta">${window.escapeHtml(metaParts)}</div>
              </div>
            </div>
          `;
        }
      }

      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      const dayTotal = window.dayEstimate(d,budget).total;
      const timeSpan = window.dayTimeSpan(slots, en);
      const unrecInfo = locMeta.dayUnrecognizedByDayNum && locMeta.dayUnrecognizedByDayNum[d.day];
      const isUnrec = !!(unrecInfo && unrecInfo.unrecognized);
      const unrecHtml = isUnrec
        ? `<span class="unrecognized-badge">❗ ${en ? `"${window.escapeHtml(unrecInfo.raw || "")}" · Not on map` : `「${window.escapeHtml(unrecInfo.raw || "")}」地図に非表示`}</span>`
        : "";
      const dayPref = dayPrefMap.get(d) || null;
      const prefHtml = dayPref
        ? `<span class="pref-day-badge">${window.escapeHtml(en ? `${dayPref.nameEn} Pref.` : dayPref.nameJa)}</span>`
        : "";

      railItemsHtml += `
        <div class="tl-item-wrap">
          <span class="tl-node-circle" aria-hidden="true"></span>
          <article id="day-card-${d.day}" data-day-idx="${idx}" draggable="false"
            ${window.tripTools.dayDrag}
            onclick="if(!event.target.closest('button,a,input,select,.day-drag-handle'))openScheduleDayDetail(+this.dataset.dayIdx+1)"
            class="day-card tl-day-card ${d.passCovered ? "pass-active" : ""} ${d.needsAttention || isUnrec ? "needs-attention" : ""}">
            <div class="tl-day-top">
              <div class="tl-day-date-left">
                <span class="day-drag-handle" onmousedown="armDayDrag(+this.closest('article').dataset.dayIdx)" onmouseup="disarmDayDrag(+this.closest('article').dataset.dayIdx)" title="${en ? "Drag to reorder day" : "ドラッグして並べ替え"}">⠿</span>
                <span>${window.escapeHtml(formatPrettyDate(d.date, d.dow, en))}</span>
                ${prefHtml}
                ${unrecHtml}
                ${d.passCovered ? `<span class="pass-badge">${en ? "Pass Active" : "パス適用"}</span>` : ""}
              </div>
              <div class="tl-day-right">
                <span class="day-cost-pill" style="font-size:12px;padding:3px 9px;">${window.fmtJpy(dayTotal)}</span>
                <button class="tl-day-pill" data-action="open-day-detail" data-day-num="${Number(d.day)}">${en ? `Day ${d.day}` : `${d.day}日目`}</button>
              </div>
            </div>
            <h3 class="tl-day-title">${window.escapeHtml(window.routeTitle(d))}</h3>
            ${d.routeEn ? `<p class="tl-day-summary">${window.escapeHtml(d.routeEn)}</p>` : ""}
            ${buildProportionalBarHtml(slots)}
            <div class="tl-day-footer">
              <div>
                <span class="tl-day-time-accent">${window.escapeHtml(timeSpan)}</span>
                ${slots.length?`<span> · ${slots.length} ${en ? (slots.length===1?"plan":"plans") : "件"}</span>`:""}
                ${d.region && d.region!==window.routeTitle(d)?`<span> · ${window.escapeHtml(window.formatRegionLabel(d.region,en))}</span>`:""}
              </div>
              <span class="tl-chevron" aria-hidden="true">›</span>
            </div>
          </article>
        </div>
      `;
    });

    container.innerHTML = `${headerHtml}<div class="tl-rail">${railItemsHtml}</div>`;
  };

})();
