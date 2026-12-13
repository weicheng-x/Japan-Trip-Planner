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
    let fromIdx = _dragFromIdx;
    if ((fromIdx === null || isNaN(fromIdx)) && evt && evt.dataTransfer) {
      const parsed = parseInt(evt.dataTransfer.getData("text/plain"), 10);
      if (!isNaN(parsed)) fromIdx = parsed;
    }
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
        pills.push({ key: g.key, label: `📍 ${lbl}` });
      } else {
        pills.push({ key: g.key, label: en ? `${window.formatRegionLabel(g.key, true)} (${g.count}d)` : `${g.key} (${g.count}日)` });
      }
    });
    return pills;
  }

  window.filterRegionKey = function(key) {
    state.activeRegionKey = key;
    window.renderItineraryCards();
  };

  window.jumpToDayCard = function(dayNum) {
    if (state.scheduleViewMode === "day" && typeof window.openScheduleDayDetail === "function") {
      window.openScheduleDayDetail(dayNum);
      return;
    }
    state.activeRegionKey = "ALL";
    window.renderItineraryCards();
    const el = document.getElementById("day-card-" + dayNum);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  window.toggleDayDetail = function(dayNum, evt) {
    if (evt) {
      const tag = (evt.target && evt.target.tagName) ? evt.target.tagName.toUpperCase() : "";
      if (["INPUT", "SELECT", "TEXTAREA", "A", "OPTION", "BUTTON"].includes(tag)) return;
      if (evt.target && evt.target.closest && evt.target.closest(".day-detail-drawer, .day-drag-handle")) return;
    }
    if (!state.expandedDays || typeof state.expandedDays !== "object") state.expandedDays = {};
    const nextOpen = !state.expandedDays[dayNum];
    state.expandedDays[dayNum] = nextOpen;
    window.saveState({ skipRevBump: true });
    const drawer = typeof document !== "undefined" ? document.getElementById(`day-detail-drawer-${dayNum}`) : null;
    if (drawer && drawer.classList) {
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

  window.renderItineraryCards = function() {
    window.ensureAllDaysHaveTimeSlots();
    const en = window.isEn();
    const daysList = (window.curData().days) || [];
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
      : `<button type="button" class="btn" id="btnToggleScheduleMode" style="padding:5px 10px;font-size:11.5px;" onclick="setScheduleViewMode('compact')">⊟ ${en ? "Collapse to Edit List" : "編集リストへ縮小"}</button>`;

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
      ? "Search city, hotel, activity, or category..."
      : "都市名・ホテル・予定・カテゴリを検索...";

    const jumpStrip = document.getElementById("dayJumpStrip");
    if (jumpStrip) {
      jumpStrip.style.display = viewMode === "day" ? "none" : "";
      jumpStrip.innerHTML = `<span style="font-size:11px;font-weight:800;color:var(--ink-muted);align-self:center;margin-right:4px;" title="${window.escapeAttr(en ? "Click to jump or drag pills (e.g. D15 → D2) to reorder instantly" : "クリックで移動、ドラッグ（例：D15→D2）で瞬時に並べ替え")}">${en ? "⚡ Jump / Drag:" : "⚡ ジャンプ・並替:"}</span>` +
        daysList.map((d, idx) => `
          <button type="button" draggable="true" class="day-jump-btn ${d.passCovered ? "pass-day" : ""}"
            ondragstart="handleDayDragStart(${idx}, event)"
            ondragover="handleDayDragOver(${idx}, event)"
            ondragleave="handleDayDragLeave(event)"
            ondrop="handleDayDrop(${idx}, event)"
            ondragend="handleDayDragEnd()"
            onclick="jumpToDayCard(${d.day})"
            title="${window.escapeAttr(en ? `Day ${d.day}: ${d.routeJp} (Drag to swap/move)` : `Day ${d.day}：${d.routeJp}（ドラッグで移動可）`)}">
            D${d.day} (${window.escapeHtml(String(d.date || "").slice(5).replace("-", "/"))})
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

    if (viewMode === "day" && typeof window.renderScheduleDayDetailView === "function") {
      window.renderScheduleDayDetailView(daysList, state.selectedScheduleDay || filtered[0].day, locMeta, dayPrefMap, en);
      return;
    }
    if (viewMode === "timeline" && typeof window.renderScheduleTimelineView === "function") {
      window.renderScheduleTimelineView(daysList, filtered, locMeta, dayPrefMap, en);
      return;
    }

    const totalDaysCnt = daysList.length;
    container.innerHTML = filtered.map(d => {
      const idx = d.day - 1;
      const dayTotal = (Number(d.stay) || 0) + (Number(d.travelBase) || 0) + (Number(d.fun) || 0);
      const weatherTip = window.getSeasonWeatherTip(d.region, state.startDate || d.date, en);
      const legsHtml = (d.legs || []).map((l, legIdx) => {
        const isNonJr = /non-pass|post-pass|non-jr|パス対象外|パス期間後|jr以外|✈️/i.test(l);
        return `<span class="leg-chip ${isNonJr ? "non-jr" : ""}">🚆 ${window.escapeHtml(l)}<button type="button" class="leg-del-btn" onclick="removeDayTransitLeg(${idx}, ${legIdx}, event)" title="${en ? "Remove leg" : "区間を削除"}">×</button></span>`;
      }).join("") + `
        <span class="leg-add-inline">
          <select id="newLegKind_${d.day}" class="leg-kind-select" title="${en ? "JR vs Non-JR classification (syncs to Tab 5)" : "JR / JR以外の区分（タブ5連動）"}">
            <option value="auto">${en ? "Auto" : "自動"}</option>
            <option value="jr">JR</option>
            <option value="nonJr">${en ? "Non-JR" : "私鉄/バス"}</option>
          </select>
          <input type="text" id="newLegInput_${d.day}" class="leg-add-input"
            placeholder="${window.escapeAttr(en ? "Add transit leg (e.g. Tokyo → Kyoto ¥14,170)..." : "移動区間を追加 (例: 東京→京都 新幹線)...")}"
            onkeydown="if(event.key==='Enter'){event.preventDefault();addDayTransitLeg(${idx}, event);}">
          <input type="number" id="newLegFare_${d.day}" class="leg-fare-input" min="0" step="100"
            placeholder="¥" title="${en ? "Optional fare (¥) — auto-sums into Travel & Tab 5" : "運賃（任意・交通費＆タブ5に自動反映）"}"
            onkeydown="if(event.key==='Enter'){event.preventDefault();addDayTransitLeg(${idx}, event);}">
          <button type="button" class="btn" style="padding:2px 8px;font-size:11.5px;" onclick="addDayTransitLeg(${idx}, event)" title="${en ? "Add transit leg" : "移動区間を追加"}">+</button>
        </span>
      `;

      const unrecInfo = locMeta.dayUnrecognizedByDayNum && locMeta.dayUnrecognizedByDayNum[d.day];
      const isUnrec = !!(unrecInfo && unrecInfo.unrecognized);
      const unrecRaw = (unrecInfo && unrecInfo.raw) || "";
      const unrecHtml = isUnrec ? `
        <span class="unrecognized-badge">
          ❗ ${en ? `"${window.escapeHtml(unrecRaw)}" → Tokyo` : `「${window.escapeHtml(unrecRaw)}」→ 東京`}
        </span>
      ` : "";

      const dayPref = dayPrefMap.get(d) || null;
      const prefBadgeHtml = dayPref
        ? `<span class="pref-day-badge" title="${en ? "Detected Prefecture" : "判定された都道府県"}">📍 ${window.escapeHtml(en ? `${dayPref.nameEn} Pref.` : dayPref.nameJa)}</span>`
        : "";

      const moveOptionsHtml = totalDaysCnt > 1
        ? `<select class="day-move-select" onchange="reorderItineraryDay(${idx}, Number(this.value))" title="${en ? "Move this day directly to any position" : "移動先の日番号を直接選択"}">
            ${daysList.map((t, tIdx) => `<option value="${tIdx}" ${tIdx === idx ? "selected" : ""}>${tIdx === idx ? (en ? `Move D${d.day}` : `並替 D${d.day}`) : `→ D${t.day}`}</option>`).join("")}
          </select>`
        : "";

      const cleanUrl = window.safeUrl(d.hotelUrl);
      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      const nextSlotDef = window.computeNextSlotDefaults(d, en);
      const isExpanded = !!(state.expandedDays && state.expandedDays[d.day]);

      const catCounts = {};
      slots.forEach(s => { const k = s.category || "sightseeing"; catCounts[k] = (catCounts[k] || 0) + 1; });
      const catSummaryHtml = window.SLOT_CATEGORIES.filter(c => catCounts[c.key] > 0).map(c => `
        <span class="slot-cat-badge slot-cat-${c.key}">${c.icon} ${en ? c.labelEn : c.labelJa}: ${catCounts[c.key]}</span>
      `).join("");

      const slotIssues = typeof window.analyzeTimeSlotIssues === "function"
        ? window.analyzeTimeSlotIssues(slots)
        : { reversedIds: new Set(), overlapIds: new Set(), outOfOrder: false };

      const slotRowsHtml = slots.length === 0 ? `
        <tr><td colspan="5" style="text-align:center;padding:12px;color:var(--ink-muted);font-weight:700;">
          ${en ? "No time slots yet. Add your first slot below or click Fill Starter Slots above!" : "時間割はまだありません。下から予定を追加するか上の「基本枠を生成」をクリックできます。"}
        </td></tr>
      ` : slots.map((s, sIdx) => {
        const cKey = s.category || "sightseeing";
        const sIdStr = s.id != null ? String(s.id) : `idx_${sIdx}`;
        const sIdAttr = window.escapeAttr(s.id);
        const isRev = slotIssues.reversedIds.has(sIdStr);
        const isOv = slotIssues.overlapIds.has(sIdStr);
        const warnBadges = `${isRev ? `<span class="slot-warn-badge">⚠️ ${en ? "Reversed" : "時刻逆転"}</span>` : ""}${isOv ? `<span class="slot-warn-badge">⚠️ ${en ? "Overlap" : "重複"}</span>` : ""}`;
        return `
          <tr draggable="true"
            ondragstart="handleSlotDragStart(${idx}, ${sIdx}, event)"
            ondragover="handleSlotDragOver(${sIdx}, event)"
            ondragleave="handleSlotDragLeave(event)"
            ondrop="handleSlotDrop(${idx}, ${sIdx}, event)"
            ondragend="handleSlotDragEnd()">
            <td style="width:210px;">
              <div class="slot-time-wrap">
                <span class="hourly-drag-handle" title="${en ? "Drag to reorder (keeps timings unchanged)" : "ドラッグで並べ替え（時刻は保持）"}">⠿</span>
                <input type="time" class="slot-time-input" value="${window.escapeAttr(s.timeFrom || "09:00")}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'timeFrom', this.value)">
                <span style="color:var(--ink-muted);font-weight:800;">→</span>
                <input type="time" class="slot-time-input" value="${window.escapeAttr(s.timeTo || "10:30")}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'timeTo', this.value)">
              </div>
              ${warnBadges ? `<div class="slot-warn-row">${warnBadges}</div>` : ""}
            </td>
            <td style="width:150px;">
              <select class="slot-cat-select slot-cat-${cKey}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'category', this.value)">
                ${window.SLOT_CATEGORIES.map(c => `<option value="${c.key}" ${c.key === cKey ? "selected" : ""}>${c.icon} ${en ? c.labelEn : c.labelJa}</option>`).join("")}
              </select>
            </td>
            <td style="width:270px;">
              <div class="slot-loc-wrap">
                <input type="text" class="slot-loc-input" placeholder="${en ? "From..." : "出発地..."}" value="${window.escapeAttr(s.locFrom || "")}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'locFrom', this.value)">
                <span style="color:var(--ink-muted);font-weight:800;">→</span>
                <input type="text" class="slot-loc-input" placeholder="${en ? "To..." : "目的地..."}" value="${window.escapeAttr(s.locTo || "")}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'locTo', this.value)">
              </div>
            </td>
            <td>
              <input type="text" class="slot-desc-input" placeholder="${en ? "Activity description..." : "予定内容..."}" value="${window.escapeAttr(s.desc || "")}" data-slot-id="${sIdAttr}" onchange="updateDayTimeSlotField(${idx}, this.dataset.slotId, 'desc', this.value)">
            </td>
            <td style="width:48px;text-align:right;">
              <button type="button" class="btn btn-danger" style="padding:3px 7px;font-size:11px;" data-slot-id="${sIdAttr}" onclick="deleteDayTimeSlot(${idx}, this.dataset.slotId, event)" title="${en ? "Delete slot" : "削除"}">🗑️</button>
            </td>
          </tr>
        `;
      }).join("");

      return `
        <article id="day-card-${d.day}" data-day-idx="${idx}" draggable="false"
          ondragstart="handleDayDragStart(${idx}, event)"
          ondragover="handleDayDragOver(${idx}, event)"
          ondragleave="handleDayDragLeave(event)"
          ondrop="handleDayDrop(${idx}, event)"
          ondragend="handleDayDragEnd()"
          class="day-card ${d.passCovered ? "pass-active" : ""} ${d.needsAttention || isUnrec ? "needs-attention" : ""}">
          <div class="day-header">
            <div class="day-title-group">
              <span class="day-drag-handle" onmousedown="armDayDrag(${idx})" onmouseup="disarmDayDrag(${idx})" title="${en ? "Drag handle to reorder day" : "ここをドラッグして日付を並べ替え"}">⠿</span>
              <span class="day-num">DAY ${d.day}</span>
              <span class="day-date">${window.escapeHtml(d.date)} (${window.escapeHtml(d.dow)})</span>
              <input type="text" class="editable-text" style="width:130px;min-width:105px;font-weight:800;font-size:11.5px;padding:3px 8px;background:var(--surface-alt);border:1px solid var(--border);"
                value="${window.escapeAttr(d.region || "")}" onchange="updateDayRegionAndMap(${idx}, this.value)" title="${en ? "Edit Region/City (updates Map & auto-fills 3-4★ Hotel)" : "エリア編集（地図＆3〜4★ホテル自動設定）"}">
              ${prefBadgeHtml}
              ${unrecHtml}
              <span style="font-size:11px;color:var(--ink-muted);background:var(--bg);border:1px solid var(--border);padding:2px 8px;border-radius:999px;font-weight:600;">${window.escapeHtml(weatherTip)}</span>
              ${d.passCovered ? `<span class="pass-badge">🚄 ${en ? "Pass Active" : "パス適用"}</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="day-actions-mini">
                ${moveOptionsHtml}
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="duplicateDay(${idx}, event)" title="${en ? "Duplicate day" : "この日を複製"}">📋</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="insertDayAfter(${idx}, event)" title="${en ? "Insert day after this" : "この後に1日追加"}">+📄</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="moveDayOrder(${idx}, -1, event)" ${idx === 0 ? "disabled" : ""} title="${en ? "Move day earlier" : "上へ移動"}">↑</button>
                <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="moveDayOrder(${idx}, 1, event)" ${idx === daysList.length - 1 ? "disabled" : ""} title="${en ? "Move day later" : "下へ移動"}">↓</button>
                <button type="button" class="btn btn-danger" style="padding:3px 7px;font-size:11px;" onclick="deleteSpecificDay(${idx}, event)" title="${en ? "Delete this day" : "この日を削除"}">🗑️</button>
              </div>
              <div class="day-cost-pill" id="day-cost-pill-${d.day}">${window.fmtJpy(dayTotal)} <small>(${window.fmtSgd(dayTotal)})</small></div>
            </div>
          </div>

          <input type="text" class="editable-text day-route-title" value="${window.escapeAttr(d.routeJp || "")}" onchange="updateDayRouteAndMap(${idx}, this.value)" title="${en ? "Edit route title (updates Map)" : "ルート編集（地図連動）"}">
          <input type="text" class="editable-text day-route-sub-input" value="${window.escapeAttr(d.routeEn || "")}" onchange="updateDayField(${idx}, 'routeEn', this.value)" title="${en ? "Edit route notes" : "詳細メモを編集"}">

          <div class="day-meta-grid">
            <div class="meta-item">
              <strong>🏨 ${en ? "Hotel Base" : "宿泊先"}</strong>
              <div style="display:flex;align-items:center;gap:5px;">
                <input type="text" class="day-meta-hotel-input" value="${window.escapeAttr(d.hotel || "")}" onchange="updateDayField(${idx}, 'hotel', this.value)">
                ${cleanUrl ? `<a id="day-hotel-link-${d.day}" href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener" title="${en ? "Open hotel site" : "公式サイトを開く"}" style="font-size:12px;font-weight:800;white-space:nowrap;">↗</a>` : ""}
              </div>
            </div>
            <div class="meta-item">
              <strong>🛏️ ${en ? "Stay (¥)" : "宿泊費 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.stay) || 0}" onchange="updateDayField(${idx}, 'stay', this.value)">
                <small id="day-stay-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.stay)})</small>
              </div>
            </div>
            <div class="meta-item">
              <strong>🚆 ${en ? "Travel (¥)" : "交通費 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.travelBase) || 0}" onchange="updateDayField(${idx}, 'travelBase', this.value)">
                <small id="day-travel-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.travelBase)})</small>
              </div>
            </div>
            <div class="meta-item">
              <strong>🍱 ${en ? "Dining & Fun (¥)" : "食・遊 (¥)"}</strong>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <input type="number" class="editable-num day-meta-num" min="0" step="100" value="${Number(d.fun) || 0}" onchange="updateDayField(${idx}, 'fun', this.value)">
                <small id="day-fun-fx-${d.day}" style="color:var(--ink-muted);">(${window.fmtSgd(d.fun)})</small>
              </div>
            </div>
          </div>

          <div class="legs-strip">${legsHtml}</div>
          <div class="day-notes">
            <span>💡</span>
            <input type="text" class="editable-text" style="font-size:12px;color:var(--ink-muted);" value="${window.escapeAttr(d.tip || "")}" onchange="updateDayField(${idx}, 'tip', this.value)">
          </div>

          <div class="day-detail-toggle-bar" onclick="toggleDayDetail(${d.day}, event)">
            <div class="day-detail-toggle-title">
              <span><span id="day-detail-arrow-${d.day}">${isExpanded ? "▼" : "▶"}</span> 🕒 ${en ? `Day ${d.day} Time Slots (${slots.length})` : `Day ${d.day} 時間別スケジュール（${slots.length}件）`}</span>
              <span id="day-detail-hint-${d.day}" style="font-size:11px;font-weight:600;color:var(--ink-muted);">${en ? (isExpanded ? "— Click to collapse" : "— Click to expand") : (isExpanded ? "— 閉じる" : "— 開く")}</span>
            </div>
            <div class="day-cat-summary-pills">${catSummaryHtml}</div>
          </div>

          <div class="day-detail-drawer ${isExpanded ? "open" : ""}" id="day-detail-drawer-${d.day}">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div style="font-size:13px;font-weight:800;">📋 ${en ? `Day ${d.day} (${window.escapeHtml(d.date)}) Hourly Plan` : `Day ${d.day}（${window.escapeHtml(d.date)}）時間帯別スケジュール`}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${slots.length === 0 ? `<button type="button" class="btn" style="padding:4px 10px;font-size:11.5px;" onclick="fillStarterTimeSlots(${idx}, event)">✨ ${en ? "Fill Starter Slots" : "基本枠を生成"}</button>` : ""}
                <button type="button" class="btn ${slotIssues.outOfOrder ? "btn-warn-highlight" : ""}" style="padding:4px 10px;font-size:11.5px;" onclick="sortDayTimeSlots(${idx}, event)">⇅ ${en ? "Sort by Time" : "時間順整列"}</button>
              </div>
            </div>
            <div class="data-table-wrap" style="margin-bottom:10px;">
              <table class="slot-list-table">
                <thead>
                  <tr>
                    <th>${en ? "Time (From → To)" : "時間"}</th>
                    <th>${en ? "Category" : "カテゴリ"}</th>
                    <th>${en ? "From → To" : "区間・場所"}</th>
                    <th>${en ? "Activity Description" : "予定・メモ"}</th>
                    <th style="text-align:right;">${en ? "Del" : "削除"}</th>
                  </tr>
                </thead>
                <tbody>${slotRowsHtml}</tbody>
              </table>
            </div>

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
                  ${window.SLOT_CATEGORIES.map(c => `<option value="${c.key}">${c.icon} ${en ? c.labelEn : c.labelJa}</option>`).join("")}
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
                <button type="button" class="btn btn-primary" style="padding:7px 12px;font-size:12px;" onclick="addDayTimeSlot(${idx}, event)">${en ? "+ Add Slot" : "+ 追加"}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  };

  window.debouncedRenderItineraryCards = typeof window.debounce === "function"
    ? window.debounce(() => window.renderItineraryCards(), 120)
    : () => window.renderItineraryCards();
})();
