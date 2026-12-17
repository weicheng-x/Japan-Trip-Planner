// Tab 2: Detailed Daily Schedule Renderer & Intuitive Drag-and-Drop Reordering UI

(function() {
  let _dragFromIdx = null;

  function clearDragVisuals() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".day-card.dragging, .day-card.drag-over-top, .day-card.drag-over-bottom, .day-jump-btn.dragging, .day-jump-btn.drag-over-pill").forEach(el => {
      el.classList.remove("dragging", "drag-over-top", "drag-over-bottom", "drag-over-pill");
    });
  }

  window.armDayDrag = function(idx) {
    const card = typeof document !== "undefined" ? document.querySelector(`article.day-card[data-day-idx="${idx}"]`) : null;
    if (card) card.setAttribute("draggable", "true");
  };

  window.disarmDayDrag = function(idx) {
    const card = typeof document !== "undefined" ? document.querySelector(`article.day-card[data-day-idx="${idx}"]`) : null;
    if (card) card.setAttribute("draggable", "false");
  };

  window.handleDayDragStart = function(idx, evt) {
    _dragFromIdx = idx;
    if (evt && evt.dataTransfer) {
      evt.dataTransfer.effectAllowed = "move";
      evt.dataTransfer.setData("text/plain", String(idx));
    }
    const el = evt && evt.currentTarget;
    if (el && el.classList) setTimeout(() => el.classList.add("dragging"), 0);
  };

  window.handleDayDragOver = function(targetIdx, evt) {
    if (evt) {
      evt.preventDefault();
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
      if (typeof window !== "undefined" && typeof window.scrollBy === "function") {
        if (evt.clientY < 110) window.scrollBy(0, -14);
        else if (evt.clientY > (window.innerHeight || 900) - 90) window.scrollBy(0, 14);
      }
    }
    if (_dragFromIdx === null || _dragFromIdx === targetIdx) return;
    const el = evt && evt.currentTarget;
    if (!el || !el.classList) return;
    if (el.classList.contains("day-jump-btn")) {
      document.querySelectorAll(".day-jump-btn.drag-over-pill").forEach(x => { if (x !== el) x.classList.remove("drag-over-pill"); });
      el.classList.add("drag-over-pill");
      return;
    }
    const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    const isBottom = rect ? (evt.clientY > rect.top + rect.height / 2) : (_dragFromIdx < targetIdx);
    el.classList.toggle("drag-over-top", !isBottom);
    el.classList.toggle("drag-over-bottom", isBottom);
  };

  window.handleDayDragLeave = function(evt) {
    const el = evt && evt.currentTarget;
    if (el && el.classList) el.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-pill");
  };

  window.handleDayDrop = function(targetIdx, evt) {
    if (evt) evt.preventDefault();
    const fromIdx = _dragFromIdx;
    clearDragVisuals();
    _dragFromIdx = null;
    if (fromIdx === null || isNaN(fromIdx) || fromIdx === targetIdx) return;
    if (typeof window.reorderItineraryDay === "function") {
      window.reorderItineraryDay(fromIdx, targetIdx);
    }
  };

  window.handleDayDragEnd = function() {
    clearDragVisuals();
    _dragFromIdx = null;
    if (typeof document !== "undefined") {
      document.querySelectorAll("article.day-card[draggable='true']").forEach(c => c.setAttribute("draggable", "false"));
    }
  };

  function getDynamicRegionPills(dayPrefMap) {
    const en = window.isEn();
    const days = (window.curData().days) || [];
    const groups = new Map();
    days.forEach(d => {
      const pref = dayPrefMap
        ? (dayPrefMap.get(d) || null)
        : (typeof window.getPrimaryPrefectureForDay === "function" ? window.getPrimaryPrefectureForDay(d) : null);
      const key = pref ? `PREF:${pref.id}` : (d.region || (en ? "Other" : "その他"));
      if (!groups.has(key)) groups.set(key, { key, pref, count: 0 });
      groups.get(key).count += 1;
    });
    const pills = [{ key: "ALL", label: en ? `All Days (${days.length}d)` : `全日程 (${days.length}日)` }];
    groups.forEach(g => {
      if (g.pref) {
        const lbl = en ? `${g.pref.nameEn} (${g.count}d)` : `${g.pref.nameJa} (${g.count}日)`;
        pills.push({ key: g.key, label: lbl });
      } else {
        pills.push({ key: g.key, label: en ? `${window.formatRegionLabel(g.key, true)} (${g.count}d)` : `${g.key} (${g.count}日)` });
      }
    });
    return pills;
  }

  window.filterRegionKey = function(key) {
    if (key === "ALL") window.clearItinerarySearch();
    state.activeRegionKey = key;
    window.renderItineraryCards();
  };

  window.jumpToDayCard = function(dayNum) {
    if (state.scheduleViewMode === "day" && typeof window.openScheduleDayDetail === "function") {
      window.openScheduleDayDetail(dayNum);
      return;
    }
    window.clearItinerarySearch();
    state.activeRegionKey = "ALL";
    window.renderItineraryCards();
    const el = document.getElementById("day-card-" + dayNum);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Both the day and the compact list edit the same fields.
  const indexOfDay = el => Number(el.closest("[data-day-idx]").dataset.dayIdx);
  window.registerDelegatedChange("day-field",el=>{
    const index=indexOfDay(el), field=el.dataset.field;
    if (field==="region") window.updateDayRegionAndMap(index,el.value);
    else if (field==="routeJp") window.updateDayRouteAndMap(index,el.value);
    else window.updateDayField(index,field,el.value,el);
  });
  window.registerDelegatedClick("toggle-slots",el=>window.toggleDayDetail(indexOfDay(el)+1));
  window.registerDelegatedClick("add-sample",el=>window.fillStarterTimeSlots(indexOfDay(el)));
  window.registerDelegatedClick("sort-slots",el=>window.sortDayTimeSlots(indexOfDay(el)));
  window.registerDelegatedClick("delete-slot",el=>{
    const row=el.closest("[data-slot-id]");
    window.deleteDayTimeSlot(indexOfDay(row),row.dataset.slotId);
  });
  window.registerDelegatedChange("slot-field",el=>{
    const row=el.closest("[data-slot-id]");
    window.updateDayTimeSlotField(indexOfDay(row),row.dataset.slotId,el.dataset.field,el.value);
  });
  window.registerDelegatedChange("move-day",el=>window.reorderItineraryDay(indexOfDay(el),Number(el.value)));

  window.toggleDayDetail = function(dayNum) {
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = {};
    const nextOpen = !state.expandedDays[dayNum];
    state.expandedDays[dayNum] = nextOpen;
    document.getElementById("toggle-slots-"+dayNum)?.setAttribute?.("aria-expanded",String(nextOpen));
    window.saveState({ skipRevBump: true });
    const drawer = typeof document !== "undefined" ? document.getElementById(`day-detail-drawer-${dayNum}`) : null;
    if (drawer && drawer.classList) {
      if (nextOpen && !drawer.innerHTML?.trim()) {
        const idx = dayNum - 1;
        const day = window.curData().days[idx];
        if (day) drawer.innerHTML = window.buildSlotEditor(day, idx, window.isEn());
      }
      drawer.classList.toggle("open", nextOpen);
      const en = window.isEn();
      const arrowEl = document.getElementById(`day-detail-arrow-${dayNum}`);
      if (arrowEl) arrowEl.textContent = nextOpen ? "▼" : "▶";
      const hintEl = document.getElementById(`day-detail-hint-${dayNum}`);
      if (hintEl) hintEl.textContent = en ? (nextOpen ? "— Click to collapse" : "— Click to expand") : (nextOpen ? "— 閉じる" : "— 開く");
      return;
    }
    window.renderItineraryCards();
  };

  window.setAllDaysExpanded = function(expandFlag) {
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = {};
    ((window.curData().days) || []).forEach(d => { state.expandedDays[d.day] = !!expandFlag; });
    window.saveState();
    window.renderItineraryCards();
    window.showToast(window.isEn()
      ? (expandFlag ? "📂 Expanded all daily schedules" : "📁 Collapsed all daily schedules")
      : (expandFlag ? "📂 全日程を展開しました" : "📁 全日程を折りたたみました"));
  };

  // A sixty-day trip needs one list of destinations per opened picker, not
  // 3,600 option elements on every keystroke.
  window.prepareDayMove = function(select) {
    if (select.options.length!==1) return;
    const current=Number(select.value);
    const label=select.options[0].textContent;
    const options=window.curData().days.map((day,i)=>new Option(i===current?label:"→ D"+day.day,i,false,i===current));
    select.replaceChildren(...options);
  };

  window.renderItineraryCards = function() {
    window.parkPlannerMap();
    window.updatePlannerView();
    window.ensureAllDaysHaveTimeSlots();
    const en = window.isEn();
    const daysList = (window.curData().days) || [];
    if (state.scheduleViewMode === "day") {
      window.renderScheduleDayDetailView(daysList, state.selectedScheduleDay || 1, en);
      return;
    }
    const dayPrefMap = new Map();
    const hasPrefFn = typeof window.getPrimaryPrefectureForDay === "function";
    daysList.forEach(d => {
      dayPrefMap.set(d, hasPrefFn ? window.getPrimaryPrefectureForDay(d) : null);
    });
    const pills = getDynamicRegionPills(dayPrefMap);

    const locMeta = typeof window.resolveMatchedJapanLocations === "function"
      ? window.resolveMatchedJapanLocations(daysList, state.customMapLocations, state.mapScopeMode, state.lang)
      : { dayUnrecognizedByDayNum: {} };

    const viewMode = state.scheduleViewMode || "timeline";
    const isCompact = viewMode === "compact";
    const collapseBtnHtml = isCompact
      ? `<button type="button" class="btn btn-primary" id="btnToggleScheduleMode" style="padding:5px 10px;font-size:11.5px;" onclick="setScheduleViewMode('timeline')">⊞ ${en ? "Expand Timeline" : "タイムライン表示"}</button>`
      : `<button type="button" class="btn" id="btnToggleScheduleMode" style="padding:5px 10px;font-size:11.5px;" onclick="setScheduleViewMode('compact')">⊟ ${en ? "Edit list" : "編集リストへ縮小"}</button>`;

    const filterGroup = document.getElementById("regionFilters");
    filterGroup.innerHTML = pills.map(rk => `
      <button type="button" class="pill ${state.activeRegionKey === rk.key ? "active" : ""}" data-key="${window.escapeAttr(rk.key)}" onclick="filterRegionKey(this.dataset.key)">
        ${window.escapeHtml(rk.label)}
      </button>
    `).join("") + `
      <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:11.5px;margin-left:4px;" onclick="addItineraryDay()">${en ? "+ Add Day" : "+ 日程追加"}</button>
      ${collapseBtnHtml}
      ${isCompact ? `<button type="button" class="btn" style="padding:5px 10px;font-size:11.5px;" onclick="setAllDaysExpanded(true)">📂 ${en ? "Expand All" : "全展開"}</button>
      <button type="button" class="btn" style="padding:5px 10px;font-size:11.5px;" onclick="setAllDaysExpanded(false)">📁 ${en ? "Collapse All" : "全折畳"}</button>` : ""}
    `;

    const searchBox = document.getElementById("itinerarySearch");
    searchBox.placeholder = en
      ? "Search itinerary"
      : "都市名・ホテル・予定・カテゴリを検索...";

    const jumpStrip = document.getElementById("dayJumpStrip");
    if (jumpStrip) {
      jumpStrip.style.display = viewMode === "day" ? "none" : "";
      jumpStrip.innerHTML = `<span style="font-size:11px;font-weight:800;color:var(--ink-muted);align-self:center;margin-right:4px;" title="${window.escapeAttr(en ? "Click to jump or drag pills (e.g. D15 → D2) to reorder instantly" : "クリックで移動、ドラッグ（例：D15→D2）で瞬時に並べ替え")}">${en ? "⚡ Jump / Drag:" : "⚡ ジャンプ・並替:"}</span>` +
        daysList.map((d, idx) => `
          <button type="button" draggable="true" data-day-idx="${idx}" class="day-jump-btn ${d.passCovered ? "pass-day" : ""}"
            ${window.tripTools.dayDrag}
            onclick="jumpToDayCard(+this.dataset.dayIdx+1)"
            title="${window.escapeAttr(en ? `Day ${d.day}: ${d.routeJp} (Drag to swap/move)` : `Day ${d.day}：${d.routeJp}（ドラッグで移動可）`)}">
            D${d.day} ${d.date ? "(" + window.escapeHtml(d.date.slice(5).replace("-", "/")) + ")" : ""}
          </button>
        `).join("");
    }

    const query = (searchBox.value || "").toLowerCase().trim();
    const dayMatchesActiveKey = (d) => {
      if (state.activeRegionKey === "ALL") return true;
      const k = String(state.activeRegionKey || "");
      if (k.startsWith("PREF:")) {
        const targetPrefId = k.slice(5);
        const pref = dayPrefMap.get(d) || null;
        return !!(pref && pref.id === targetPrefId);
      }
      return d.region === k;
    };
    if (state.activeRegionKey !== "ALL" && !daysList.some(dayMatchesActiveKey)) {
      state.activeRegionKey = "ALL";
    }
    const filtered = daysList.filter(d => {
      if (!dayMatchesActiveKey(d)) return false;
      if (query) {
        const slotText = (d.timeSlots || []).map(s => `${s.timeFrom} ${s.timeTo} ${s.locFrom} ${s.locTo} ${s.category} ${s.desc}`).join(" ");
        const hay = `${d.routeJp} ${d.routeEn} ${d.hotel} ${d.region} ${d.tip} ${(d.legs || []).join(" ")} ${slotText}`.toLowerCase();
        return hay.includes(query);
      }
      return true;
    });

    const container = document.getElementById("itineraryList");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="section-card"><p>${en ? 'No days match your filter. Click "All Days" to reset.' : '条件に一致する日程がありません。「全日程」をクリックしてリセットしてください。'}</p></div>`;
      return;
    }

    if (viewMode === "timeline" && typeof window.renderScheduleTimelineView === "function") {
      window.renderScheduleTimelineView(daysList, filtered, locMeta, dayPrefMap, en);
      return;
    }

    const totalDaysCnt = daysList.length;
    const budget = window.computeBudgetSummary();
    container.innerHTML = filtered.map(d => {
      const idx = d.day - 1;
      const dayTotal = window.dayEstimate(d,budget).total;
      const weatherTip = window.getSeasonWeatherTip(d.region, state.startDate || d.date, en);
      const legsHtml = window.dayFares(d);

      const unrecInfo = locMeta.dayUnrecognizedByDayNum && locMeta.dayUnrecognizedByDayNum[d.day];
      const isUnrec = !!(unrecInfo && unrecInfo.unrecognized);
      const unrecRaw = (unrecInfo && unrecInfo.raw) || "";
      const unrecHtml = isUnrec ? `
        <span class="unrecognized-badge">
          ❗ ${en ? `"${window.escapeHtml(unrecRaw)}" · Not on map` : `「${window.escapeHtml(unrecRaw)}」地図に非表示`}
        </span>
      ` : "";

      const dayPref = dayPrefMap.get(d) || null;
      const prefBadgeHtml = dayPref
        ? `<span class="pref-day-badge" title="${en ? "Detected Prefecture" : "判定された都道府県"}">📍 ${window.escapeHtml(en ? `${dayPref.nameEn} Pref.` : dayPref.nameJa)}</span>`
        : "";

      const moveOptionsHtml = totalDaysCnt > 1
        ? `<select class="day-move-select" onfocus="prepareDayMove(this)" onpointerdown="prepareDayMove(this)" data-change-action="move-day" title="${en ? "Move this day directly to any position" : "移動先の日番号を直接選択"}">
            <option value="${idx}" selected>${en ? "Move" : "並替"} D${d.day}</option>
          </select>`
        : "";

      const cleanUrl = window.safeUrl(d.hotelUrl);
      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      const isExpanded = !!(state.expandedDays && state.expandedDays[d.day]);

      const catCounts = {};
      slots.forEach(s => { const k = s.category || "sightseeing"; catCounts[k] = (catCounts[k] || 0) + 1; });
      const catSummaryHtml = window.SLOT_CATEGORIES.filter(c => catCounts[c.key] > 0).map(c => `
        <span class="slot-cat-badge slot-cat-${c.key}">${c.icon} ${en ? c.labelEn : c.labelJa}: ${catCounts[c.key]}</span>
      `).join("");

      return `
        <article id="day-card-${d.day}" data-day-idx="${idx}" draggable="false"
          ${window.tripTools.dayDrag}
          class="day-card ${d.passCovered ? "pass-active" : ""} ${d.needsAttention || isUnrec ? "needs-attention" : ""}">
          <div class="day-header">
            <div class="day-title-group">
              <span class="day-drag-handle" onmousedown="armDayDrag(+this.closest('article').dataset.dayIdx)" onmouseup="disarmDayDrag(+this.closest('article').dataset.dayIdx)" title="${en ? "Drag handle to reorder day" : "ここをドラッグして日付を並べ替え"}">⠿</span>
              <span class="day-num">DAY ${d.day}</span>
              <span class="day-date">${d.date ? window.escapeHtml(d.date + " " + d.dow) : ""}</span>
              <input type="text" class="editable-text" style="width:130px;min-width:105px;font-weight:800;font-size:11.5px;padding:3px 8px;background:var(--surface-alt);border:1px solid var(--border);"
                value="${window.escapeAttr(d.region || "")}" data-change-action="day-field" data-field="region" title="${en ? "Edit area and update the map" : "エリアと地図を更新"}">
              ${prefBadgeHtml}
              ${unrecHtml}
              <span style="font-size:11px;color:var(--ink-muted);background:var(--bg);border:1px solid var(--border);padding:2px 8px;border-radius:999px;font-weight:600;">${window.escapeHtml(weatherTip)}</span>
              ${d.passCovered ? `<span class="pass-badge">🚄 ${en ? "Pass Active" : "パス適用"}</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="day-actions-mini">
                ${moveOptionsHtml}
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="duplicateDay(+this.closest('article').dataset.dayIdx, event)" title="${en ? "Duplicate day" : "この日を複製"}">📋</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="insertDayAfter(+this.closest('article').dataset.dayIdx, event)" title="${en ? "Insert day after this" : "この後に1日追加"}">+📄</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="moveDayOrder(+this.closest('article').dataset.dayIdx, -1, event)" ${idx === 0 ? "disabled" : ""} title="${en ? "Move day earlier" : "上へ移動"}">↑</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="moveDayOrder(+this.closest('article').dataset.dayIdx, 1, event)" ${idx === daysList.length - 1 ? "disabled" : ""} title="${en ? "Move day later" : "下へ移動"}">↓</button>
                <button type="button" class="btn btn-danger" style="padding:3px 7px;font-size:11px;" onclick="deleteSpecificDay(+this.closest('article').dataset.dayIdx, event)" title="${en ? "Delete this day" : "この日を削除"}">🗑️</button>
              </div>
              <div class="day-cost-pill" id="day-cost-pill-${d.day}">${window.fmtJpy(dayTotal)} <small>(${window.fmtSgd(dayTotal)})</small></div>
            </div>
          </div>

          <input type="text" class="editable-text day-route-title" value="${window.escapeAttr(d.routeJp || "")}" data-change-action="day-field" data-field="routeJp" title="${en ? "Edit route title (updates Map)" : "ルート編集（地図連動）"}">
          <input type="text" class="editable-text day-route-sub-input" value="${window.escapeAttr(d.routeEn || "")}" data-change-action="day-field" data-field="routeEn" title="${en ? "Edit route notes" : "詳細メモを編集"}">

          <div class="day-meta-grid">
            <div class="meta-item">
              <strong>🏨 ${en ? "Hotel Base" : "宿泊先"}</strong>
              <div style="display:flex;align-items:center;gap:5px;">
                <input type="text" class="day-meta-hotel-input" value="${window.escapeAttr(d.hotel || "")}" data-change-action="day-field" data-field="hotel">
                ${cleanUrl ? `<a id="day-hotel-link-${d.day}" href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener" title="${en ? "Open hotel site" : "公式サイトを開く"}" style="font-size:12px;font-weight:800;white-space:nowrap;">↗</a>` : ""}
              </div>
            </div>
            <div class="meta-item">
              <strong>🛏️ ${en ? "Stay (¥)" : "宿泊費 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.stay) || 0}" data-change-action="day-field" data-field="stay">
                <small id="day-stay-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.stay)})</small>
              </div>
            </div>
            <div class="meta-item">
              <strong>🚆 ${en ? "Travel (¥)" : "交通費 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.travelBase) || 0}" data-change-action="day-field" data-field="travelBase">
                <small id="day-travel-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.travelBase)})</small>
              </div>
            </div>
            <div class="meta-item">
              <strong>🍱 ${en ? "Dining & Fun (¥)" : "食・遊 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.fun) || 0}" data-change-action="day-field" data-field="fun">
                <small id="day-fun-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.fun)})</small>
              </div>
            </div>
          </div>

          <div class="legs-strip">${legsHtml}${window.copyDaysButton(d,daysList.length,idx)}</div>
          <div class="day-notes">
            <span>💡</span>
            <input type="text" class="editable-text" style="font-size:12px;color:var(--ink-muted);" value="${window.escapeAttr(d.tip || "")}" data-change-action="day-field" data-field="tip">
          </div>

          <button type="button" id="toggle-slots-${d.day}" class="day-detail-toggle-bar" data-action="toggle-slots" aria-expanded="${!!isExpanded}" aria-controls="day-detail-drawer-${d.day}">
            <span class="day-detail-toggle-title">
              <span><span id="day-detail-arrow-${d.day}">${isExpanded ? "▼" : "▶"}</span> 🕒 ${en ? `Day ${d.day} Time Slots (${slots.length})` : `Day ${d.day} 時間別スケジュール（${slots.length}件）`}</span>
              <span id="day-detail-hint-${d.day}" style="font-size:11px;font-weight:600;color:var(--ink-muted);">${en ? (isExpanded ? "— Click to collapse" : "— Click to expand") : (isExpanded ? "— 閉じる" : "— 開く")}</span>
            </span>
            <span class="day-cat-summary-pills">${catSummaryHtml}</span>
          </button>

          <div class="day-detail-drawer ${isExpanded ? "open" : ""}" id="day-detail-drawer-${d.day}">
            ${isExpanded ? window.buildSlotEditor(d, idx, en) : ""}
          </div>
        </article>
      `;
    }).join("");
  };

  window.debouncedRenderItineraryCards = typeof window.debounce === "function"
    ? window.debounce(() => window.renderItineraryCards(), 120)
    : () => window.renderItineraryCards();
})();
