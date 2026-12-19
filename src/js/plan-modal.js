// Item Detail & Link Modal (Picture 3), Inline Plan Editor & Two-Way Cross-Tab Navigator

(function() {
  let _modalState = { dayIdx: null, slotId: null, editOpen: false };

  const relatedTabs = new Map([
    ["hotels", ["bed", "View in Stays", "宿泊を見る"]],
    ["gourmet", ["meal", "View in Food", "グルメを見る"]],
    ["guides", ["book", "View in Guides", "観光ガイドを見る"]],
    ["access", ["bus", "Metro & Bus", "路線図・バス"]],
    ["rail", ["train", "Rail Pass", "鉄道パス"]],
    ["shopping", ["bag", "Shopping List", "買い物リスト"]]
  ]);
  window.registerDelegatedEvents("plan-modal", {click:{
    "plan-related": el => window.jumpToLinkedEntity(el.dataset.tab, {entityId: el.dataset.eid}),
    "plan-map": () => window.focusDayOnOverviewMap(_modalState.dayIdx, _modalState.slotId),
    "plan-edit": () => window.togglePlanModalEdit(),
    "plan-cancel": () => window.togglePlanModalEdit(false),
    "plan-delete": () => window.deletePlanFromModal(_modalState.dayIdx, _modalState.slotId),
    "plan-save": () => window.savePlanModalEdit(_modalState.dayIdx, _modalState.slotId),
    "plan-close": () => window.closeAllModals()
  }});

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
      html += `<optgroup label="${en ? "Hotels" : "ホテル"}">` +
        derivedHotels.map((h, i) => {
          const v = `hotel:${i}`;
          const dRange = h.dayNums && h.dayNums.length > 0
            ? (h.dayNums.length === 1 ? `D${h.dayNums[0]}` : `D${h.dayNums[0]}–D${h.dayNums[h.dayNums.length - 1]}`)
            : "";
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(`${h.name}${dRange ? ` (${dRange})` : ""}`)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.food) && ds.food.length > 0) {
      html += `<optgroup label="${en ? "Gourmet" : "グルメ"}">` +
        ds.food.map(f => {
          const v = `food:${f.id}`;
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(`${f.place} — ${f.dish}`)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.guides) && ds.guides.length > 0) {
      html += `<optgroup label="${en ? "Sightseeing Guides" : "観光ガイド"}">` +
        ds.guides.map(g => {
          const v = `guide:${g.id}`;
          return `<option value="${window.escapeAttr(v)}" ${curVal === v ? "selected" : ""}>${window.escapeHtml(g.location)}</option>`;
        }).join("") + `</optgroup>`;
    }
    if (Array.isArray(ds.access) && ds.access.length > 0) {
      html += `<optgroup label="${en ? "Metro PDFs & Bus" : "路線図・バス"}">` +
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
      ctas.push(`<a class="plan-cta-primary" href="${window.escapeAttr(links.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">${window.tripIcon("pin")} ${en ? "Open in Google Maps" : "Googleマップで開く"}</a>`);
    }
    if (links.tabelogUrl) {
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.tabelogUrl)}" target="_blank" rel="noopener noreferrer">${window.tripIcon("meal")} ${en ? "Open on Tabelog" : "食べログで見る"}</a>`);
    }
    if (links.officialUrl) {
      const lbl = links.linkedEntityType === "hotel"
        ? (en ? "Open Official Hotel Site" : "ホテル公式サイトを開く")
        : (en ? "Open Official Website" : "公式サイトを開く");
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.officialUrl)}" target="_blank" rel="noopener noreferrer">${window.tripIcon("upRight")} ${lbl}</a>`);
    }
    if (links.refUrl && links.refUrl !== links.officialUrl && links.refUrl !== links.tabelogUrl) {
      ctas.push(`<a class="plan-cta-secondary" href="${window.escapeAttr(links.refUrl)}" target="_blank" rel="noopener noreferrer">${window.tripIcon("book")} ${en ? "Open Reference / Guide" : "参考ガイド・時刻表を開く"}</a>`);
    }

    const crossBtns = [];
    const related = relatedTabs.get(links.targetTab);
    if (related) {
      const [icon, label, ja] = related;
      crossBtns.push(`<button type="button" class="btn" data-action="plan-related" data-tab="${window.escapeAttr(links.targetTab)}" data-eid="${window.escapeAttr(links.linkedEntityId ?? "")}">${window.tripIcon(icon)} ${en ? label : ja}</button>`);
    }
    const estimate = window.fmtJpy(window.dayEstimate(day,window.computeBudgetSummary()).total);
    crossBtns.push(`<button type="button" class="btn" data-action="jump-budget-day" data-day-num="${Number(day.day) || 1}">${window.tripIcon("wallet")} ${en ? `Day ${day.day} budget` : `${day.day}日目の予算`} (${estimate})</button>`);
    const stop=window.plannerRoute.stopForDay(day,slot);
    crossBtns.push(stop
      ? `<button type="button" class="btn" data-action="plan-map">${window.tripIcon("pin")} ${en?"Show on Map":"地図で表示"}</button>`
      : `<button type="button" class="btn" data-action="add-pin">${window.tripIcon("pin")} ${en?"Add map pin":"地図にピンを追加"}</button>`);

    const editFormHtml = _modalState.editOpen ? `
      <div class="plan-edit-form" id="planModalEditForm">
          <div class="plan-endpoints">
            <label>${en?"From":"出発地"}<input id="pmFrom" class="search-input" value="${window.escapeAttr(slot.locFrom||"")}"></label>
            <label>${en?"To or place":"目的地・場所"}<input id="pmTo" class="search-input" value="${window.escapeAttr(slot.locTo||"")}"></label>
          </div>
          <p class="entry-error" id="pmError" role="alert"></p>

        <div class="plan-times">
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
              ${(window.SLOT_CATEGORIES || []).map(c => `<option value="${c.key}" ${c.key === catMeta.key ? "selected" : ""}>${en ? c.labelEn : c.labelJa}</option>`).join("")}
            </select>
          </div>
        </div>
        <div>
          <label class="slot-field-lbl" for="pmDesc">${en ? "Title / Activity" : "予定タイトル"}</label>
          <input type="text" id="pmDesc" class="search-input" style="width:100%;" value="${window.escapeAttr(slot.desc || "")}">
        </div>
        <div class="plan-endpoints">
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
        <div class="plan-endpoints">
          <div>
            <label class="slot-field-lbl" for="pmMapUrl">${en ? "Map URL or latitude, longitude" : "地図URL または 緯度,経度"}</label>
            <input type="text" id="pmMapUrl" class="search-input" style="width:100%;min-width:0;" placeholder="32.701, 131.301" value="${window.escapeAttr(slot.mapUrl || "")}">
          </div>
          <div>
            <label class="slot-field-lbl" for="pmRefUrl">${en ? "Tabelog / Reference URL" : "食べログ / 参考URL（任意）"}</label>
            <input type="url" id="pmRefUrl" class="search-input" style="width:100%;min-width:0;" placeholder="https://..." value="${window.escapeAttr(slot.tabelogUrl || slot.refUrl || "")}">
          </div>
        </div>
        <div class="plan-form-actions">
          <button type="button" class="btn btn-danger" style="font-size:12px;" data-action="plan-delete">${window.tripIcon("trash")} ${en ? "Delete" : "削除"}</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn" style="font-size:12px;" data-action="plan-cancel">${en ? "Cancel" : "キャンセル"}</button>
            <button type="button" class="btn btn-primary" style="font-size:12px;" data-action="plan-save">${window.tripIcon("check")} ${en ? "Save" : "保存"}</button>
          </div>
        </div>
      </div>
    ` : "";

    contentEl.innerHTML = `
      <div class="plan-modal-header">
        <span class="plan-modal-cat">
          <span class="plan-modal-cat-circle">${window.tripTools.slotIcon(catMeta.key)}</span>
          <span>${window.escapeHtml(en ? catMeta.labelEn : catMeta.labelJa)}</span>
        </span>
        <button type="button" class="plan-modal-close" data-action="plan-close" aria-label="${en?"Close":"閉じる"}">×</button>
      </div>
      <h2 class="plan-modal-title" id="planDetailModalTitle">${window.escapeHtml(titleText)}</h2>
      <div class="plan-modal-time">${window.escapeHtml(timeLine)}</div>
      ${venueLine ? `<div class="plan-modal-venue"><span>${window.tripIcon("pin")}</span><span>${window.escapeHtml(venueLine)}</span></div>` : ""}
      ${slot.locFrom && slot.locTo && slot.locFrom !== slot.locTo ? `<div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:12px;">${window.escapeHtml(slot.locFrom)} → ${window.escapeHtml(slot.locTo)}</div>` : ""}
      ${reviewDestination(slot,links,en)}
      <div class="plan-modal-ctas">${ctas.join("")}</div>
      <div class="plan-cross-tab-row">${crossBtns.join("")}</div>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn" style="font-size:11.5px;padding:4px 10px;" data-action="plan-edit">${_modalState.editOpen ? (en ? "▲ Hide Editor" : "▲ 編集を閉じる") : window.tripIcon("edit") + (en ? "Edit plan & links" : "予定・リンクを編集")}</button>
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
    const active = window.curData();
    const other = window.isEn() ? state.dataJa : state.dataEn;
    const slot = active.days[dayIdx]?.timeSlots?.find(s => String(s.id) === String(slotId));
    if (!slot) return;
    const field = id => document.getElementById("pm" + id)?.value?.trim();
    const timeFrom = field("TimeFrom") || slot.timeFrom || "09:00";
    const timeTo = field("TimeTo") || slot.timeTo || "10:30";
    const mapUrl = window.routeGeometry.mapsUrl(field("MapUrl"));
    const rawRef = field("RefUrl") || "";
    const validTime = window.tripDraft.validRange(timeFrom, timeTo);
    if (!validTime || (mapUrl && !window.safeUrl(mapUrl)) || (rawRef && !window.safeUrl(rawRef))) {
      document.getElementById("pmError").textContent = !validTime
        ? window.tripTools.t("End must be after start on the same day.","終了は開始時刻より後にしてください。")
        : window.tripTools.t("Use valid http or https links.","http または https のURLを入力してください。");
      return;
    }
    window.pushUndoSnapshot("Edit plan details");
    window.applyPlanEdit(active, other, dayIdx, slot, {
      timeFrom, timeTo, mapUrl, rawRef, category: field("Category") || slot.category || "sightseeing",
      desc: field("Desc") || "", placeName: field("PlaceName") || "", linkVal: field("LinkEntity") || "",
      from: field("From") ?? slot.locFrom, to: field("To") ?? slot.locTo
    });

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
