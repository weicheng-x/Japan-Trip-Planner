// Tab 3: Live Chronological Hotel Timeline (Derived from Tab 2 Schedule & Tab 4 Budget; Metadata-Only Editing)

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
    ? `🏨 Hotel Stay Timeline (${staysList.length} ${staysList.length === 1 ? "Stay" : "Stays"} • ${totalNights} Nights)`
    : `🏨 宿泊タイムライン（全${staysList.length}滞在・${totalNights}泊）`;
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

  document.getElementById("hotelsTabLead").innerHTML = en
    ? `Live chronological timeline derived automatically from <strong>Tab 2 (Schedule)</strong> &amp; <strong>Tab 4 (Budget)</strong>. Reordering days or changing hotels/rates updates stays here instantly; edit booking refs, access notes &amp; official URLs below.`
    : `<strong>タブ2（スケジュール）</strong>と<strong>タブ4（予算）</strong>から自動生成される時系列ホテルタイムラインです。日程の並べ替えや宿泊変更が即時反映されます（予約メモ・アクセス・公式URLはここで編集可）。`;

  const infoBarHtml = `
    <div class="hotel-flow-banner">
      <span>🔄 ${en ? "Synced live with Schedule & Budget — consecutive nights merge automatically; split stays appear in exact trip order." : "日程・予算とリアルタイム連動中 — 連泊は自動統合され、途中に別宿が入る場合は時系列で自動分割されます。"}</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn" style="font-size:11.5px;padding:4px 10px;" data-action="switch-tab" data-tab="itinerary">🗓️ ${en ? "Edit Stays in Schedule" : "タブ2で宿・日程を編集"}</button>
        <button type="button" class="btn" style="font-size:11.5px;padding:4px 10px;" data-action="switch-tab" data-tab="budget">💴 ${en ? "Edit Rates in Budget" : "タブ4で宿泊費を編集"}</button>
      </div>
    </div>
  `;

  const grid = document.getElementById("hotelGrid");
  if (!grid) return;

  if (staysList.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1 / -1;">${infoBarHtml}<div class="section-card" style="text-align:center;padding:24px;"><p class="lead" style="margin:0;">${en ? "No overnight hotel stays yet. Assign hotels on your days in Tab 2 (Schedule) or Tab 4 (Budget)." : "宿泊予定がまだありません。タブ2（スケジュール）またはタブ4（予算）で各日のホテルを設定してください。"}</p></div></div>`;
    return;
  }

  const timelineItemsHtml = staysList.map(h => {
    const cleanUrl = window.safeUrl(h.url);
    const mapsUrl = typeof window.buildGoogleMapsSearchUrl === "function" ? window.buildGoogleMapsSearchUrl(h.name, h.region) : "";
    const safeHKey = window.escapeAttr(h.hotelKey);
    const safeSKey = window.escapeAttr(h.stayKey);
    const dayChipsHtml = (h.dayNums || []).map(dn =>
      `<button type="button" class="rev-day-chip" data-action="open-day" data-day="${dn}">🗓️ D${dn}</button>`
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
              <span class="hotel-tl-dates">📅 ${window.escapeHtml(h.checkIn || "")} → ${window.escapeHtml(h.checkOut || "")}</span>
              <span class="tl-day-pill">${h.nights}${en ? "N" : "泊"}</span>
              ${returnBadgeHtml}
            </div>
            <div class="rev-day-chips">
              ${dayChipsHtml}
              <button type="button" class="rev-day-chip" data-action="jump-budget" data-day="${firstDayNum}" title="${en ? "View in Tab 4 Budget" : "タブ4の予算台帳を見る"}">💴 ${en ? "Budget" : "予算"}</button>
            </div>
          </div>

          <h3 class="hotel-tl-name">${window.escapeHtml(h.name)}</h3>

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

          <div class="hotel-tl-footer">
            <div>
              <span style="font-size:11.5px;color:var(--ink-muted);display:block;font-weight:700;">${window.escapeHtml(rateLabel)} × ${h.nights}${en ? "N" : "泊"}</span>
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
  _bindHotelsDelegation();
};
