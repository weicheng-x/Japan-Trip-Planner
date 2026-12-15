// Construct the compact hourly editor only for expanded days.
window.buildSlotEditor = function(d, idx, en) {
  const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
  const nextSlotDef = window.computeNextSlotDefaults(d, en);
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
  `;
};
