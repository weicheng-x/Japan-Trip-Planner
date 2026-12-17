// Item Detail & Link Modal (Picture 3), Inline Plan Editor & Two-Way Cross-Tab Navigator

(function() {
  let _modalState = { dayIdx: null, slotId: null, editOpen: false };

  function flashHighlightEl(el) {
    if (!el || !el.classList) return;
    el.classList.remove("cross-tab-highlight");
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    el.classList.add("cross-tab-highlight");
    setTimeout(() => {
      if (el && el.classList) el.classList.remove("cross-tab-highlight");
    }, 1800);
  }

  window.jumpToLinkedEntity = function(tabId, opts) {
    const o = opts || {};
    if (typeof window.closeAllModals === "function") window.closeAllModals();

    if (tabId === "itinerary" && o.dayNum) {
      if (typeof window.openScheduleDayDetail === "function") {
        window.openScheduleDayDetail(o.dayNum);
        return;
      }
    }

    if (tabId === "gourmet" && state.activeFoodKey !== "ALL") state.activeFoodKey = "ALL";
    if (tabId === "guides" && state.activeGuideKey !== "ALL") state.activeGuideKey = "ALL";
    if (tabId === "access" && state.activeAccessKey !== "ALL") state.activeAccessKey = "ALL";

    window.tripTools.follow(tabId, o.entityId);
    window._dirtyTabs.add(tabId);
    window.switchTab(tabId, null, { skipScroll: true });

    if (typeof document === "undefined") return;
    let targetEl = null;
    if (tabId === "hotels" && o.entityId !== undefined && o.entityId !== "") {
      targetEl = document.getElementById(`hotel-card-${o.entityId}`);
    } else if (tabId === "gourmet" && o.entityId !== undefined && o.entityId !== "") {
      targetEl = document.getElementById(`food-card-${o.entityId}`);
    } else if (tabId === "guides" && o.entityId !== undefined && o.entityId !== "") {
      targetEl = document.getElementById(`guide-row-${o.entityId}`);
    } else if (tabId === "access" && o.entityId !== undefined && o.entityId !== "") {
      targetEl = document.getElementById(`access-row-${o.entityId}`);
    } else if (tabId === "budget" && o.dayNum) {
      targetEl = document.getElementById(`budget-day-row-${o.dayNum}`);
    }
    if (window.tripTools.isDetail(tabId)) window.scrollTo?.(0,0);
    else if (targetEl) flashHighlightEl(targetEl);
    else if (typeof window.scrollTo === "function") window.scrollTo({ top: 180, behavior: "smooth" });
  };

  window.focusDayOnOverviewMap = function(dayIdx, slotId) {
    const day = window.curData().days[dayIdx];
    if (!day) return;
    const slot = day.timeSlots?.find(s => String(s.id) === slotId);
    const stop = window.plannerRoute.stopForDay(day,slot);
    window.closeAllModals();
    window.parkPlannerMap();
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapScopeMode = "schedule";
    state.mapPopupDismissed = false;
    state.manualMapZoom = null;
    state.selectedMapStopId = stop && !stop.isPrefFallback ? stop.id : null;
    state.focusedPrefId = state.selectedMapStopId ? null : window.getPrimaryPrefectureForDay(day)?.id || null;
    window._dirtyTabs.add("overview");
    window.switchTab("overview", null, { skipScroll: true });
    const mapCard = typeof document !== "undefined" ? document.getElementById("overviewMapCard") : null;
    if (mapCard) flashHighlightEl(mapCard);
  };

  window.planLinkOptions = function(dataset, curLinkType, curLinkId, en) {
    const ds = dataset || {};
    const curVal = curLinkType && curLinkId !== "" ? `${curLinkType}:${curLinkId}` : (curLinkType || "");
    let html = `<option value="">${en ? "Auto-match by name / region" : "名前・エリアから自動リンク"}</option>`;

    const derivedHotels = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(ds) : [];
    if (derivedHotels.length > 0) {
      html += `<optgroup label="${en ? "🏨 Hotels" : "🏨 ホテル"}">` +
        derivedHotels.map((h, i) => {
          const v = `hotel:${i}`;
          const dRange = h.dayNums && h.dayNums.length > 0
            ? (h.dayNums.length === 1 ? `D${h.dayNums[0]}` : `D${h.dayNums[0]}–D${h.dayNums[h.dayNums.length - 1]}`)
            : "";
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(`${h.name}${dRange ? ` (${dRange})` : ""}`)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.food) && ds.food.length > 0) {
      html += `<optgroup label="${en ? "🍜 Gourmet" : "🍜 グルメ"}">` +
        ds.food.map(f => {
          const v = `food:${f.id}`;
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(`${f.place} — ${f.dish}`)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.guides) && ds.guides.length > 0) {
      html += `<optgroup label="${en ? "📖 Sightseeing Guides" : "📖 観光ガイド"}">` +
        ds.guides.map(g => {
          const v = `guide:${g.id}`;
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(g.location)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.access) && ds.access.length > 0) {
      html += `<optgroup label="${en ? "🚌 Metro PDFs & Bus" : "🚌 路線図・バス"}">` +
        ds.access.map(a => {
          const v = `access:${a.id}`;
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(a.place)}</option>`;
        }).join("") + `</optgroup>`;
    }
    return html;
  };

  // Older saves could assign a whole regional catalogue entry as the venue.
  // Saved IDs can also be intentional. Offer a correction only on the affected plan.
  function reviewDestination(slot,links,en) {
    if (!["guide","food","access"].includes(slot.linkType) || !slot.locTo || slot.mapUrl ||
        slot.placeName!==links.linkedEntityName || slot.locTo===slot.placeName) return "";
    const place=window.escapeHtml(slot.locTo);
    return `<div class="venue-review"><span>${en?"This link differs from the scheduled destination.":"予定の目的地とリンク先が異なります。"}</span>
      <button type="button" class="text-btn" data-action="use-destination">${en?"Unlink and use "+place:place+" に戻してリンクを解除"}</button></div>`;
  }
  window.registerDelegatedClick("use-destination",()=>{
    const {dayIdx,slotId}=_modalState;
    const paired=[state.dataEn,state.dataJa].map(data=>{
      const day=data.days[dayIdx];
      const slot=day?.timeSlots?.find(s=>String(s.id)===slotId);
      if (!slot?.locTo || slot.mapUrl) return null;
      const links=window.resolveSlotLinks(slot,day,data,data===state.dataEn);
      if (!reviewDestination(slot,links,true)) return null;
      return {slot,links,data};
    }).filter(Boolean);
    if (!paired.length) return;
    window.pushUndoSnapshot("Use plan destination");
    for (const {slot,links,data} of paired) {
      slot.placeName=slot.locTo;
      delete slot.linkId;
      delete slot.linkType;
      // Keep explicitly entered URLs, including independent notes and references.
      const entries=links.linkedEntityType==="guide" ? data.guides : links.linkedEntityType==="access" ? data.access : [];
      const reference=entries?.find(x=>String(x.id)===links.linkedEntityId);
      if (slot.refUrl && slot.refUrl===reference?.url) delete slot.refUrl;
      if (slot.tabelogUrl && slot.tabelogUrl===links.tabelogUrl && links.linkedEntityType==="food") {
        const food=data.food?.find(x=>String(x.id)===links.linkedEntityId);
        if (food?.tabelogUrl===slot.tabelogUrl) delete slot.tabelogUrl;
      }
    }
    window.saveState();
    window.refreshAfterEdit("slots");
    renderPlanModalBody();
  });

  function renderPlanModalBody() {
    const contentEl = typeof document !== "undefined" ? document.getElementById("planDetailModalContent") : null;
    if (!contentEl) return;
    const en = window.isEn();
    const ds = window.curData() || {};
    const day = (ds.days || [])[_modalState.dayIdx];
    const slot = day && Array.isArray(day.timeSlots) ? day.timeSlots.find(s => String(s.id) === String(_modalState.slotId)) : null;
    if (!day || !slot) return;

    const catMeta = (window.SLOT_CATEGORIES || []).find(c => c.key === (slot.category || "sightseeing")) || { key: "other", icon: "📌", labelEn: "Other", labelJa: "その他" };
    const durMins = typeof window.computeSlotDurationMinutes === "function" ? window.computeSlotDurationMinutes(slot) : null;
    const durStr = durMins && typeof window.formatDurationLabel === "function" ? window.formatDurationLabel(durMins, en) : "";
    const timeLine = `${slot.timeFrom || ""}${slot.timeTo ? ` – ${slot.timeTo}` : ""}${durStr ? ` · ${durStr}` : ""}`;
    const links = typeof window.resolveSlotLinks === "function" ? window.resolveSlotLinks(slot, day, ds, en) : {};

    const titleText = slot.desc || (slot.locTo ? `${slot.locFrom || ""} → ${slot.locTo}` : (en ? "Planned Activity" : "予定"));
    const venueLine = links.venueName || slot.placeName || slot.locTo || day.region || "";

    const ctas = [];
    if (links.googleMapsUrl) {
      ctas.push(`<a class="plan-cta-primary" href="${window.escapeAttr(links.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">📍 ${en ? "Open in Google Maps" : "Googleマップで開く"}</a>`);
    }
    if (links.tabelogUrl) {
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.tabelogUrl)}" target="_blank" rel="noopener noreferrer">🍽️ ${en ? "Open on Tabelog" : "食べログで見る"} ↗</a>`);
    }
    if (links.officialUrl) {
      const lbl = links.linkedEntityType === "hotel"
        ? (en ? "Open Official Hotel Site" : "ホテル公式サイトを開く")
        : (en ? "Open Official Website" : "公式サイトを開く");
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.officialUrl)}" target="_blank" rel="noopener noreferrer">🌐 ${lbl} ↗</a>`);
    }
    if (links.refUrl && links.refUrl !== links.officialUrl && links.refUrl !== links.tabelogUrl) {
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.refUrl)}" target="_blank" rel="noopener noreferrer">📖 ${en ? "Open Reference / Guide" : "参考ガイド・時刻表を開く"} ↗</a>`);
    }

    const crossBtns = [];
    if (links.targetTab === "hotels") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" data-tab="hotels" data-eid="${window.escapeAttr(links.linkedEntityId || "")}" onclick="jumpToLinkedEntity(this.dataset.tab, { entityId: this.dataset.eid })">🏨 ${en ? "View in Hotels" : "ホテル台帳を見る"}</button>`);
    } else if (links.targetTab === "gourmet") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" data-tab="gourmet" data-eid="${window.escapeAttr(links.linkedEntityId || "")}" onclick="jumpToLinkedEntity(this.dataset.tab, { entityId: this.dataset.eid })">🍜 ${en ? "View in Gourmet" : "グルメガイドを見る"}</button>`);
    } else if (links.targetTab === "guides") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" data-tab="guides" data-eid="${window.escapeAttr(links.linkedEntityId || "")}" onclick="jumpToLinkedEntity(this.dataset.tab, { entityId: this.dataset.eid })">📖 ${en ? "View in Guides" : "観光ガイドを見る"}</button>`);
    } else if (links.targetTab === "access") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" data-tab="access" data-eid="${window.escapeAttr(links.linkedEntityId || "")}" onclick="jumpToLinkedEntity(this.dataset.tab, { entityId: this.dataset.eid })">🚌 ${en ? "Metro & Bus" : "路線図・バス"}</button>`);
    } else if (links.targetTab === "rail") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" onclick="jumpToLinkedEntity('rail', {})">🚄 ${en ? "Rail Pass" : "鉄道パス"}</button>`);
    } else if (links.targetTab === "shopping") {
      crossBtns.push(`<button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" onclick="jumpToLinkedEntity('shopping', {})">🛍️ ${en ? "Shopping List" : "買い物リスト"}</button>`);
    }
    const estimate = window.fmtJpy(window.dayEstimate(day,window.computeBudgetSummary()).total);
    crossBtns.push(`<button type="button" class="btn" data-action="jump-budget-day" data-day-num="${Number(day.day) || 1}">💴 Day ${day.day} ${en ? "Budget" : "予算"} (${estimate})</button>`);
    const stop=window.plannerRoute.stopForDay(day,slot);
    crossBtns.push(stop
      ? `<button type="button" class="btn" data-day-index="${_modalState.dayIdx}" data-slot-id="${window.escapeAttr(slot.id)}" onclick="focusDayOnOverviewMap(+this.dataset.dayIndex,this.dataset.slotId)">${window.tripIcon("pin")} ${en?"Show on Map":"地図で表示"}</button>`
      : `<button type="button" class="btn" data-action="add-pin">${window.tripIcon("pin")} ${en?"Add map pin":"地図にピンを追加"}</button>`);

    const editFormHtml = _modalState.editOpen ? `
      <div class="plan-edit-form" id="planModalEditForm">
          <div class="plan-endpoints">
            <label>${en?"From":"出発地"}<input id="pmFrom" class="search-input" value="${window.escapeAttr(slot.locFrom||"")}"></label>
            <label>${en?"To or place":"目的地・場所"}<input id="pmTo" class="search-input" value="${window.escapeAttr(slot.locTo||"")}"></label>
          </div>
          <p class="entry-error" id="pmError" role="alert"></p>

        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
          <div>
            <label class="slot-field-lbl" for="pmTimeFrom">${en ? "Start" : "開始"}</label>
            <input type="time" id="pmTimeFrom" class="slot-time-input" style="width:100%;" value="${window.escapeAttr(slot.timeFrom || "09:00")}">
          </div>
          <div>
            <label class="slot-field-lbl" for="pmTimeTo">${en ? "End" : "終了"}</label>
            <input type="time" id="pmTimeTo" class="slot-time-input" style="width:100%;" value="${window.escapeAttr(slot.timeTo || "10:30")}">
          </div>
          <div>
            <label class="slot-field-lbl" for="pmCategory">${en ? "Category" : "カテゴリ"}</label>
            <select id="pmCategory" class="search-input" style="width:100%;min-width:0;padding:5px;">
              ${(window.SLOT_CATEGORIES || []).map(c => `<option value="${c.key}" ${c.key === catMeta.key ? "selected" : ""}>${c.icon} ${en ? c.labelEn : c.labelJa}</option>`).join("")}
            </select>
          </div>
        </div>
        <div>
          <label class="slot-field-lbl" for="pmDesc">${en ? "Title / Activity" : "予定タイトル"}</label>
          <input type="text" id="pmDesc" class="search-input" style="width:100%;" value="${window.escapeAttr(slot.desc || "")}">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div>
            <label class="slot-field-lbl" for="pmPlaceName">${en ? "Place / Venue Name" : "施設・店舗名"}</label>
            <input type="text" id="pmPlaceName" class="search-input" style="width:100%;min-width:0;" value="${window.escapeAttr(slot.placeName || links.venueName || "")}">
          </div>
          <div>
            <label class="slot-field-lbl" for="pmLinkEntity">${en ? "Link to App Item" : "アプリ内データと連動"}</label>
            <select id="pmLinkEntity" class="search-input" style="width:100%;min-width:0;padding:5px;">
              ${window.planLinkOptions(ds, slot.linkType || "", slot.linkId || "", en)}
            </select>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div>
            <label class="slot-field-lbl" for="pmMapUrl">${en ? "Map URL or latitude, longitude" : "地図URL または 緯度,経度"}</label>
            <input type="text" id="pmMapUrl" class="search-input" style="width:100%;min-width:0;" placeholder="32.701, 131.301" value="${window.escapeAttr(slot.mapUrl || "")}">
          </div>
          <div>
            <label class="slot-field-lbl" for="pmRefUrl">${en ? "Tabelog / Reference URL" : "食べログ / 参考URL（任意）"}</label>
            <input type="url" id="pmRefUrl" class="search-input" style="width:100%;min-width:0;" placeholder="https://..." value="${window.escapeAttr(slot.tabelogUrl || slot.refUrl || "")}">
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px;">
          <button type="button" class="btn btn-danger" style="font-size:12px;" data-slot-id="${window.escapeAttr(slot.id)}" data-day-idx="${Number(_modalState.dayIdx)}" onclick="deletePlanFromModal(+this.dataset.dayIdx, this.dataset.slotId)">🗑️ ${en ? "Delete" : "削除"}</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn" style="font-size:12px;" onclick="togglePlanModalEdit(false)">${en ? "Cancel" : "キャンセル"}</button>
            <button type="button" class="btn btn-primary" style="font-size:12px;" data-slot-id="${window.escapeAttr(slot.id)}" data-day-idx="${Number(_modalState.dayIdx)}" onclick="savePlanModalEdit(+this.dataset.dayIdx, this.dataset.slotId)">💾 ${en ? "Save Changes" : "保存"}</button>
          </div>
        </div>
      </div>
    ` : "";

    contentEl.innerHTML = `
      <div class="plan-modal-header">
        <span class="plan-modal-cat">
          <span class="plan-modal-cat-circle">${catMeta.icon}</span>
          <span>${window.escapeHtml(en ? catMeta.labelEn : catMeta.labelJa)}</span>
        </span>
        <button type="button" class="plan-modal-close" onclick="closeAllModals()" aria-label="${en?"Close":"閉じる"}">×</button>
      </div>
      <h2 class="plan-modal-title" id="planDetailModalTitle">${window.escapeHtml(titleText)}</h2>
      <div class="plan-modal-time">${window.escapeHtml(timeLine)}</div>
      ${venueLine ? `<div class="plan-modal-venue"><span>📍</span><span>${window.escapeHtml(venueLine)}</span></div>` : ""}
      ${slot.locFrom && slot.locTo && slot.locFrom !== slot.locTo ? `<div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:12px;">${window.escapeHtml(slot.locFrom)} → ${window.escapeHtml(slot.locTo)}</div>` : ""}
      ${reviewDestination(slot,links,en)}
      <div class="plan-modal-ctas">${ctas.join("")}</div>
      <div class="plan-cross-tab-row">${crossBtns.join("")}</div>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn" style="font-size:11.5px;padding:4px 10px;" onclick="togglePlanModalEdit()">${_modalState.editOpen ? (en ? "▲ Hide Editor" : "▲ 編集を閉じる") : (en ? "✏️ Edit Plan & Links" : "✏️ 予定・リンクを編集")}</button>
      </div>
      ${editFormHtml}
    `;
  }

  window.openPlanDetailModal = function(dayIdx, slotId) {
    _modalState = { dayIdx: Number(dayIdx), slotId: String(slotId), editOpen: false };
    renderPlanModalBody();
    const backdrop = typeof document !== "undefined" ? document.getElementById("planDetailModalBackdrop") : null;
    window.showPlannerDialog(backdrop);
  };

  window.togglePlanModalEdit = function(forceOpen) {
    _modalState.editOpen = typeof forceOpen === "boolean" ? forceOpen : !_modalState.editOpen;
    renderPlanModalBody();
    const focus = _modalState.editOpen ? document.getElementById("pmDesc") : document.querySelector?.(".plan-modal-close");
    focus?.focus?.();
  };

  window.savePlanModalEdit = function(dayIdx, slotId) {
    window.ensureAllDaysHaveTimeSlots();
    const activeDays = window.curData().days || [];
    const otherDays = (window.isEn() ? state.dataJa.days : state.dataEn.days) || [];
    const day = activeDays[dayIdx];
    if (!day || !Array.isArray(day.timeSlots)) return;
    const slot = day.timeSlots.find(s => String(s.id) === String(slotId));
    if (!slot) return;

    const timeFrom = (document.getElementById("pmTimeFrom")?.value || slot.timeFrom || "09:00").trim();
    const timeTo = (document.getElementById("pmTimeTo")?.value || slot.timeTo || "10:30").trim();
    const category = (document.getElementById("pmCategory")?.value || slot.category || "sightseeing").trim();
    const desc = (document.getElementById("pmDesc")?.value || "").trim();
    const placeName = (document.getElementById("pmPlaceName")?.value || "").trim();
    const mapUrl = window.routeGeometry.mapsUrl(document.getElementById("pmMapUrl")?.value);
    const rawRef = (document.getElementById("pmRefUrl")?.value || "").trim();
    const linkVal = (document.getElementById("pmLinkEntity")?.value || "").trim();

    const from = document.getElementById("pmFrom")?.value?.trim() ?? slot.locFrom;
    const to = document.getElementById("pmTo")?.value?.trim() ?? slot.locTo;
    if (!window.tripDraft.validRange(timeFrom, timeTo) || (mapUrl && !window.safeUrl(mapUrl)) || (rawRef && !window.safeUrl(rawRef))) {
      const msg = !window.tripDraft.validRange(timeFrom,timeTo)
        ? window.tripTools.t("End must be after start on the same day.","終了は開始時刻より後にしてください。")
        : window.tripTools.t("Use valid http or https links.","http または https のURLを入力してください。");
      document.getElementById("pmError").textContent = msg;
      return;
    }

    let linkType = "";
    let linkId = "";
    if (linkVal && linkVal.includes(":")) {
      const idxColon = linkVal.indexOf(":");
      linkType = linkVal.slice(0, idxColon);
      linkId = linkVal.slice(idxColon + 1);
    }

    const isTabelog = /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i.test(rawRef);
    const tabelogUrl = isTabelog ? rawRef : "";
    const refUrl = isTabelog ? "" : rawRef;

    window.pushUndoSnapshot("Edit plan details");
    const old = { ...slot };
    const oldLink = old.linkType && old.linkId != null && old.linkId !== "" ? old.linkType + ":" + old.linkId : "";
    const changedLink = oldLink !== linkVal || category !== old.category;
    if (category !== old.category && oldLink === linkVal) linkType = linkId = "";
    const selectedHotel = linkType === "hotel" && window.getDerivedHotelStays(window.curData())[Number(linkId)];
    const apply = (target, translated) => {
      Object.assign(target, { timeTo, category });
      for (const [field, value] of Object.entries({ desc, locFrom:from, locTo:to, placeName:to!==old.locTo && placeName===old.locTo && !linkId ? to : placeName, mapUrl })) {
        if (value === (old[field] || "")) continue;
        if (!translated || !target[field] || target[field] === old[field]) target[field] = value;
      }
      if (rawRef !== (old.tabelogUrl || old.refUrl || "")) {
        Object.assign(target, { tabelogUrl, refUrl });
      }
      if (changedLink) {
        delete target.manualHotel;
        Object.assign(target, { linkType, linkId });
        if (selectedHotel) {
          const ds = translated ? (window.isEn() ? state.dataJa : state.dataEn) : window.curData();
          const stays = window.getDerivedHotelStays(ds);
          const index = stays.findIndex(h => h.dayNums.includes(selectedHotel.dayNums[0]));
          const h = stays[index];
          if (h) {
            target.manualHotel = h.hotelKey;
            target.linkId = String(index);
            if (placeName === old.placeName) target.placeName = h.name;
          }
        }
      }
    };
    apply(slot, false);
    window.moveSlotStart(day.timeSlots,slot,timeFrom);
    const otherDay = otherDays[dayIdx];
    const otherSlot = otherDay?.timeSlots?.find(s=>String(s.id)===String(slotId));
    if (otherSlot) {
      apply(otherSlot,true);
      window.moveSlotStart(otherDay.timeSlots,otherSlot,timeFrom);
    }

    window.saveState();
    window.closeAllModals();
    window.refreshAfterEdit("slots");
    window.showToast(window.isEn() ? "✅ Updated plan & links" : "✅ 予定とリンクを更新しました");
  };

  window.deletePlanFromModal = function(dayIdx, slotId) {
    if (typeof window.closeAllModals === "function") window.closeAllModals();
    if (typeof window.deleteDayTimeSlot === "function") window.deleteDayTimeSlot(dayIdx, slotId);
  };
})();
