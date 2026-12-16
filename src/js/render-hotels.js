// Stays are derived from nights. Applying a quoted total is an explicit edit to those nights.
window.applyStayTotal = function(stayKey, total) {
  const stay = window.getDerivedHotelStays(window.curData()).find(h => h.stayKey === stayKey);
  if (!stay || String(total ?? "").trim() === "") return false;
  const rates = window.splitStayTotal(total, stay.nights);
  if (!rates.length) return false;
  window.pushUndoSnapshot("Allocate hotel total");
  stay.dayNums.forEach((n, i) => {
    for (const dataset of [state.dataEn, state.dataJa]) dataset.days[n - 1].stay = rates[i];
  });
  window.saveState();
  window.refreshActiveViews();
  window.showToast(window.isEn() ? "Nightly rates updated" : "宿泊費を各日に配分しました");
  return true;
};

window.updateHotelMetaField = function(hotelKey, field, val) {
  const key = typeof window.normalizeHotelKey === "function" ? window.normalizeHotelKey(hotelKey) : String(hotelKey || "").trim().toLowerCase();
  if (!key || !["url", "access", "highlights"].includes(field)) return;
  const cleanVal = String(val == null ? "" : val).trim();
  const mirror = field === "url" || (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText());
  const targets = mirror ? [state.dataEn, state.dataJa] : [window.curData()];

  targets.forEach(ds => {
    if (!ds || typeof ds !== "object") return;
    if (!ds.hotelMeta || typeof ds.hotelMeta !== "object") ds.hotelMeta = {};
    if (!ds.hotelMeta[key]) ds.hotelMeta[key] = { url: "", access: "", highlights: "" };
    ds.hotelMeta[key][field] = cleanVal;
    if (field === "url" && Array.isArray(ds.days)) {
      ds.days.forEach(d => {
        if (d && window.normalizeHotelKey(d.hotel) === key) {
          d.hotelUrl = cleanVal;
        }
      });
    }
  });
  window.saveState({ debounce: true });
  window.refreshActiveViews();
};

window.updateStayBookingNote = function(stayKey, val) {
  const key = String(stayKey || "").trim();
  if (!key) return;
  const cleanVal = String(val == null ? "" : val).trim();
  const stay = window.getDerivedHotelStays(window.curData()).find(st => st.stayKey === key);
  if (!stay) return;
  for (const n of stay.dayNums) {
    for (const ds of [state.dataEn, state.dataJa]) {
      const d = ds.days[n - 1];
      if (!d) continue;
      if (cleanVal) d.bookingRef = cleanVal;
      else delete d.bookingRef;
    }
  }
  window.indexNightBookings(state.dataEn, state.dataJa);
  window.saveState({ debounce: true });
};

function _bindHotelsDelegation() {
  if (typeof window.registerDelegatedEvents !== "function") return;
  window.registerDelegatedEvents("hotelGrid", {
    click: {
      "split-stay": el => {
        const input = el.closest(".stay-quote").querySelector("input");
        if (input.reportValidity()) window.applyStayTotal(el.dataset.stay, input.value);
      },
      "switch-tab": (el) => { if (el.dataset.tab) window.switchTabById(el.dataset.tab); },
      "open-day": (el) => window.openScheduleDayDetail(Number(el.dataset.day)),
      "jump-budget": (el) => window.jumpToLinkedEntity("budget", { dayNum: Number(el.dataset.day) })
    },
    change: {
      "hotel-meta": (el) => window.updateHotelMetaField(el.dataset.hkey, el.dataset.field, el.value),
      "stay-booking": (el) => window.updateStayBookingNote(el.dataset.skey, el.value)
    }
  });
}

window.renderHotelsTab = function() {
  const en = window.isEn();
  const ds = window.curData() || {};
  const staysList = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(ds) : [];
  const daysLen = (ds.days || []).length;
  const neededNights = Math.max(0, daysLen - 1);
  const totalStay = staysList.reduce((acc, h) => acc + (Number(h.totalJpy) || 0), 0);
  const totalNights = staysList.reduce((acc, h) => acc + (Number(h.nights) || 0), 0);

  document.getElementById("hotelsTabTitle").textContent = en
    ? `Stays`
    : `宿泊先`;
  document.getElementById("hotelSummaryHeader").textContent = en
    ? `Total ${totalNights} Nights: ${window.fmtJpy(totalStay)} (${window.fmtSgd(totalStay)})`
    : `全${totalNights}泊 合計：${window.fmtJpy(totalStay)} (${window.fmtSgd(totalStay)})`;

  const covEl = document.getElementById("hotelCoverageBadge");
  if (covEl) {
    const ok = totalNights >= neededNights;
    covEl.style.background = ok ? "var(--forest-soft)" : "#FEF3C7";
    covEl.style.color = ok ? "var(--forest)" : "#B45309";
    covEl.textContent = ok
      ? (en ? `✓ ${totalNights} / ${neededNights} nights covered` : `✓ ${totalNights} / ${neededNights}泊 カバー済`)
      : (en ? `⚠️ ${totalNights} / ${neededNights} trip nights covered` : `⚠️ ${totalNights} / ${neededNights}泊（未達）`);
  }

  document.getElementById("hotelsTabLead").textContent = en
    ? "Consecutive nights at the same hotel are grouped together. Enter a booking total or edit individual nights in Budget."
    : "同じホテルの連泊をまとめて表示します。予約総額を入力するか、予算で各日の料金を編集できます。";
  const infoBarHtml = `<div class="stay-tools">
    <button class="btn" data-action="switch-tab" data-tab="itinerary">${en ? "Edit itinerary" : "日程編集"}</button>
    <button class="btn" data-action="switch-tab" data-tab="budget">${en ? "Nightly rates" : "泊別料金"}</button>
  </div>`;
  _bindHotelsDelegation();

  const grid = document.getElementById("hotelGrid");
  if (!grid) return;

  if (staysList.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1 / -1;">${infoBarHtml}<div class="section-card" style="text-align:center;padding:24px;"><p class="lead" style="margin:0;">${en ? "No overnight hotel stays yet. Add a hotel in Itinerary or Budget." : "宿泊予定がまだありません。日程または予算で各日のホテルを設定してください。"}</p></div></div>`;
    return;
  }

  const expanded = new Set(Array.from(grid.querySelectorAll?.(".stay-editor[open]") || [], el => el.dataset.key));
  const timelineItemsHtml = staysList.map(h => {
    const cleanUrl = window.safeUrl(h.url);
    const mapsUrl = typeof window.buildGoogleMapsSearchUrl === "function" ? window.buildGoogleMapsSearchUrl(h.name, h.region) : "";
    const safeHKey = window.escapeAttr(h.hotelKey);
    const safeSKey = window.escapeAttr(h.stayKey);
    const dayChipsHtml = (h.dayNums || []).map(dn =>
      `<button type="button" class="rev-day-chip" data-action="open-day" data-day="${dn}">D${dn}</button>`
    ).join("");
    const firstDayNum = (h.dayNums && h.dayNums[0]) || 1;
    const returnBadgeHtml = h.occurrenceTotal > 1 && h.occurrenceNum > 1
      ? `<span class="hotel-return-pill">↩ ${en ? `Return Stay (${h.occurrenceNum}/${h.occurrenceTotal})` : `再滞在 (${h.occurrenceNum}/${h.occurrenceTotal})`}</span>`
      : "";
    const rateLabel = h.hasVariableRates
      ? (en ? `Avg ${window.fmtJpy(h.perNightJpy)}/night` : `平均 ${window.fmtJpy(h.perNightJpy)}/泊`)
      : (en ? `${window.fmtJpy(h.perNightJpy)}/night` : `${window.fmtJpy(h.perNightJpy)}/泊`);

    return `
      <div class="tl-item-wrap">
        <span class="tl-node-circle hotel-tl-node ${h.luxury ? "luxury" : ""}" aria-hidden="true"></span>
        <div class="hotel-card hotel-tl-card ${h.luxury ? "luxury" : ""}" id="hotel-card-${h.stayIndex}">
          <div class="hotel-tl-header">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="region-tag">${window.escapeHtml(h.region || (en ? "Japan" : "日本"))}</span>
              <span class="hotel-tl-dates">${h.checkIn ? window.escapeHtml(h.checkIn + " → " + h.checkOut) : ""}</span>
              <span class="tl-day-pill">${h.nights}${en ? "N" : "泊"}</span>
              ${returnBadgeHtml}
            </div>
            <div class="rev-day-chips">
              ${dayChipsHtml}
              <button type="button" class="rev-day-chip" data-action="jump-budget" data-day="${firstDayNum}" title="${en ? "View in Budget" : "予算を見る"}">${en ? "Budget" : "予算"}</button>
            </div>
          </div>

          <h3 class="hotel-tl-name">${window.escapeHtml(h.name)}</h3>

          <details class="stay-editor" data-key="${safeSKey}" ${expanded.has(h.stayKey) ? "open" : ""}>
          <summary>${en ? "Booking details & rates" : "予約情報と料金"}</summary>
          <div class="stay-quote">
            <label>${en ? "Booking total (¥)" : "宿泊総額（円）"}
              <input type="number" class="search-input" min="0" step="1" required value="${h.totalJpy}">
            </label>
            <button class="btn btn-primary" data-action="split-stay" data-stay="${safeSKey}">${en ? "Apply total" : "総額を配分"}</button>
            <p>${en ? "Replaces nightly rates. Any remaining yen go to the last night." : "各泊の料金を更新し、端数は最終泊に加えます。"}</p>
          </div>
          <div class="night-prices">${h.dayNums.map(n => `<button class="btn" data-action="jump-budget" data-day="${n}">D${n} · ${window.fmtJpy(ds.days[n - 1].stay)}</button>`).join("")}</div>
          <div class="hotel-meta-box">
            <div class="hotel-meta-row">
              <strong>🚉</strong>
              <input type="text" class="editable-text" style="font-size:12px;" data-hkey="${safeHKey}" data-field="access" data-change-action="hotel-meta"
                value="${window.escapeAttr(h.access || "")}"
                placeholder="${en ? "Station access note (shared across stays at this hotel)..." : "最寄り駅・アクセス（同ホテルで共有）..."}">
            </div>
            <div class="hotel-meta-row">
              <strong>✨</strong>
              <input type="text" class="editable-text" style="font-size:12px;color:var(--ink-muted);" data-hkey="${safeHKey}" data-field="highlights" data-change-action="hotel-meta"
                value="${window.escapeAttr(h.highlights || "")}"
                placeholder="${en ? "Highlights / room notes..." : "特徴・設備メモ..."}">
            </div>
            <div class="hotel-meta-row hotel-meta-divider">
              <span class="hotel-meta-lbl">🔖 ${en ? "Ref #:" : "予約メモ:"}</span>
              <input type="text" class="editable-text hotel-meta-input" data-skey="${safeSKey}" data-change-action="stay-booking"
                value="${window.escapeAttr(h.bookingNote || "")}"
                placeholder="${en ? "Booking confirmation # / check-in note for this stay..." : "この滞在の予約番号・チェックイン時刻..."}">
            </div>
            <div class="hotel-meta-row">
              <span class="hotel-meta-lbl">🔗 URL:</span>
              <input type="url" class="editable-text hotel-meta-input" data-hkey="${safeHKey}" data-field="url" data-change-action="hotel-meta"
                value="${window.escapeAttr(h.url || "")}"
                placeholder="https://...">
            </div>
          </div>

          </details>
          <div class="hotel-tl-footer">
            <div>
              <span style="font-size:11.5px;color:var(--ink-muted);display:block;font-weight:700;">${window.escapeHtml(rateLabel)} · ${h.nights}${en ? "N" : "泊"}</span>
              <strong style="font-size:15.5px;color:var(--ink);">${en ? "Subtotal" : "小計"} ${window.fmtJpy(h.totalJpy)} <small style="color:var(--ink-muted);">(${window.fmtSgd(h.totalJpy)})</small></strong>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              ${mapsUrl ? `<a href="${window.escapeAttr(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="font-size:12px;">📍 ${en ? "Maps" : "地図"}</a>` : ""}
              ${cleanUrl
                ? `<a href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="color:#FFF;">🔗 ${en ? "Official Hotel Site" : "ホテル公式サイト"}</a>`
                : `<span class="no-site-badge">${en ? "No official hotel site" : "公式サイトなし"}</span>`}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  grid.innerHTML = `<div style="grid-column: 1 / -1;">${infoBarHtml}<div class="tl-rail hotel-tl-rail">${timelineItemsHtml}</div></div>`;
};
