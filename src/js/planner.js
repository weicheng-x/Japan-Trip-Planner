// Presentation shared by the online, desktop and single-file planner.
(function() {
  const byId = id => document.getElementById(id);
  const esc = window.escapeHtml;
  const icons = {
    "copy":"M8 8h12v13H8zM16 8V3H4v13h4",
    "refresh":"M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6",
    "moon":"M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z",
    "sun":"M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
    "play":"M6 4v16l13-8Z",
    "pause":"M8 4v16m8-16v16",
    "sheet":"M3 4h18v16H3ZM3 9h18M3 14h18M10 9v11",
    "print":"M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm11-3h1",
    "undo":"M9 4 3 10l6 6M3 10h10q8 0 8 9",
    "book": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14",
    "note": "M5 3h14v12l-6 6H5ZM13 21v-6h6M9 8h6m-6 4h3",
    "bag": "M4 7h16l1 14H3L4 7Zm5 2V6a3 3 0 0 1 6 0v3",
    "bus": "M5 18h14V5Q12 2 5 5v13Zm0-11h14M5 13h14M8 15h.2m7.6 0h.2M6 18v3m12-3v3",
    "check": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-13 0 3 3 5-6",
    "trash": "M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7",
    "down": "M6 9l6 6 6-6",
    "right": "M9 6l6 6-6 6",
    "left": "M15 6l-6 6 6 6",
    "upRight": "M5 19 18 6m-11 0h11v11",
    "share": "M12 15V3m-5 5 5-5 5 5M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7",
    "train": "M9 3h6a4 4 0 0 1 4 4v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a4 4 0 0 1 4-4Zm-4 8h14M5 6h14m-7 0v5M8 14.5h.5m7 0h.5M9 18l-3 3m9-3 3 3",
    "view": "M2 19l7-13 5 9 3-5 5 9H2Zm5-9 2 1 2-1m3-4a2 2 0 1 1 4 0 2 2 0 1 1-4 0z",
    "meal": "M2 12h20c-.5 4-3 6-7 7.5V21H9v-1.5C5 18 2.5 16 2 12Zm4 0V9c0-1 1-2 2-2l13-4M9 12V9.5L21 7",
    "plus": "M12 4v16M4 12h16",
    "bed": "M3 19V5m0 11h18v3m0-3v-5a3 3 0 0 0-3-3h-6v8M3 13h9m-2-4a2 2 0 1 1-4 0 2 2 0 1 1 4 0z",
    "pin": "M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
    "clock": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3 2",
    "expand":"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
    "edit": "m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1 1-5Zm10-10 4 4",
    "wallet": "M19 9V5l-1-1H6a3 3 0 0 0 0 6h14v10H6a3 3 0 0 1-3-3V7m17 6h-4a2 2 0 1 0 0 4h4",
    "filter": "M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"
  };
  window.tripIcon = name => `<svg class="trip-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name] || icons.pin}"/></svg>`;
  const icon = window.tripIcon;

  window.openTripSettings = function(presets = false, fx = false) {
    window.closeAllModals();
    window.showPlannerDialog(byId("tripSettingsBackdrop"));
    window.autoResizeHeroTitle(null, true);
    byId(fx ? "fxRateInput" : presets ? "tripPresetSelect" : "heroTitleInput").focus();
  };
  window.showScenery = function() {
    const box = byId("scenePreview");
    box.querySelector("img").src = byId("heroSceneImg").src;
    window.showPlannerDialog(box);
  };

  let dateIndexKey;
  window.renderTripShell = function(title, season) {
    const en = window.isEn();
    const days = window.curData().days;
    const pick = (a,b) => en ? a : b;
    document.querySelectorAll("[data-copy]").forEach(el => {
      el.textContent = el.dataset.copy.split("|")[en ? 0 : 1];
    });
    const settings = byId("openSettings");
    settings.title = pick("Trip settings & appearance", "旅の設定と外観");
    settings.setAttribute("aria-label", settings.title);
    settings.innerHTML = icon("filter");
    byId("settingsMode").value = state.budgetMode;
    byId("settingsRoom").checked = state.shareHotelRoom;
    byId("roomOption").hidden = state.budgetMode !== "per_person";
    if (document.activeElement !== byId("settingsCap")) byId("settingsCap").value = state.budgetTargetJpy || 0;
    byId("btnNavMoreActions").innerHTML = pick("More", "その他") + icon("down");
    byId("btnHeroShareExport").innerHTML = icon("share") + `<span>${pick("Share / Export","共有・書出")}</span>`;
    byId("btnHeroShareExport").setAttribute("aria-label",pick("Share / Export","共有・書出"));
    byId("btnNewBlankTrip").innerHTML = icon("plus") + pick("New","新規");
    const date = ymd => {
      const dt = window.parseDateLocal(ymd);
      return dt ? dt.toLocaleDateString(en ? "en-GB" : "ja-JP", {day:"numeric",month:"short",year:"numeric"}) : "";
    };
    const range = state.startDate ? [date(state.startDate),date(state.endDate)].filter(Boolean).join(" – ") : pick("Dates open","日程未定");
    byId("currentTrip").innerHTML = `<span>${esc(title)}</span>${icon("down")}<small>${esc(range)}</small>`;
    const party = en ? `${state.paxCount} traveller${state.paxCount === 1 ? "" : "s"}` : `${state.paxCount}名`;
    const sample = window.PRESET_CATALOG_META.some(p=>p.id===state.activePreset);
    const lead = sample ? pick("Sample trip","サンプル旅程") : pick(season.titlePrefixEn,season.titlePrefixJa);
    byId("tripIntro").innerHTML = `<div class="eyebrow">${esc(lead)} · ${days.length}${pick(" days","日間")}</div>
      <h1>${esc(title)}</h1><p>${esc(range)} · ${party}</p>`;
    const action=byId("coverAction");
    action.innerHTML=sample ? icon("plus")+pick("Plan my trip","旅を作成") : icon("edit")+pick("Trip settings","旅の設定");
    action.onclick=sample ? window.openNewTripModal : ()=>window.openTripSettings();

    const indexKey=JSON.stringify([state.lang,state.startDate,days.map(d=>[d.day,d.date,d.dow,d.region,d.routeJp])]);
    if (indexKey !== dateIndexKey) {
      renderDateIndex(days,en,pick);
      dateIndexKey=indexKey;
    }
    window.updatePlannerView();
  };

  function renderDateIndex(days,en,pick) {
    const prev = byId("dateIndex").scrollTop;
    byId("dateIndex").setAttribute("aria-label",pick("Select day","日付を選択"));
    let lastMonth;
    byId("dateIndex").innerHTML = days.map(d => {
      const dt = state.startDate && window.parseDateLocal(d.date);
      const month = dt ? dt.toLocaleDateString(en ? "en-GB" : "ja-JP", {month:"long"}) : pick("Days","日程");
      const divider = month !== lastMonth ? `<div class="index-month">${esc(month)}</div>` : "";
      lastMonth = month;
      const label = window.formatRegionLabel(d.region || "", en) || d.routeJp || pick("Open day","未定");
      return divider + `<button class="index-day" data-action="open-day-detail" data-day-num="${Number(d.day)}" aria-label="${window.escapeAttr(pick(`Day ${d.day}`,`${d.day}日目`)+` · ${dt ? d.date+" · " : ""}${label}`)}" title="${window.escapeAttr(d.routeJp || label)}">
        <small>${dt ? esc(d.dow) : "D"}</small><b>${dt ? dt.getDate() : d.day}</b><span>${esc(label)}</span><em class="day-count"></em></button>`;
    }).join("");
    byId("dateIndex").scrollTop = prev;
  }

  // The same date list becomes a horizontal strip on smaller screens.
  function revealDate(btn) {
    if (!btn) return;
    const list=byId("dateIndex");
    if (list.scrollWidth>list.clientWidth) {
      list.scrollLeft=btn.offsetLeft-(list.clientWidth-btn.offsetWidth)/2;
    } else if (btn.offsetTop<list.scrollTop || btn.offsetTop+btn.offsetHeight>list.scrollTop+list.clientHeight) {
      list.scrollTop=btn.offsetTop-list.clientHeight/2;
    }
  }
  window.addEventListener?.("resize",()=>revealDate(document.querySelector(".index-day.selected")));

  window.updatePlannerView = function() {
    const detail = state.activeTab === "itinerary" && state.scheduleViewMode === "day";
    const days=window.curData().days;
    let selected;
    if (document.body.dataset.tab!==state.activeTab) document.body.dataset.tab = state.activeTab;
    document.body.classList.toggle("view-day", detail);
    document.querySelectorAll(".index-day").forEach(btn => {
      const n=Number(btn.dataset.dayNum);
      const count=days[n-1]?.timeSlots?.length || 0;
      const badge=btn.querySelector(".day-count");
      const value=count ? String(count) : "+";
      if (badge && badge.textContent!==value) {
        badge.textContent=value;
        badge.title=window.isEn() ? (count ? count+" plans" : "Plan this day") : (count ? count+"件" : "予定を追加");
      }
      const current = detail && n === state.selectedScheduleDay;
      btn.classList.toggle("selected", current);
      if (current) {
        selected=btn;
        if (!btn.hasAttribute("aria-current")) btn.setAttribute("aria-current","date");
      } else if (btn.hasAttribute("aria-current")) btn.removeAttribute("aria-current");
    });
    revealDate(selected);
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.setAttribute("aria-selected", String(btn.dataset.tab === state.activeTab));
    });
    window.updateMoreIndicator();
  };

  window.costBreakdown = function(day, b = window.computeBudgetSummary()) {
    const en = window.isEn();
    const estimate = day && window.dayEstimate(day,b);
    const values = day
      ? [estimate.stay, estimate.travel, estimate.fun]
      : [b.stayGroup, b.travelGroup + b.railPassGroup + b.unmergedTransitGroup, b.funGroup, b.shoppingNet];
    const amounts = values.map(x => Math.round(x || 0));
    const total = amounts.reduce((sum,n) => sum+n,0);
    const labels = en ? ["Accommodation","Transport","Food & activities","Shopping"] : ["宿泊","交通","食事・観光","買い物"];
    const title = day ? (en ? "Day estimate" : "この日の予算") : (en ? "Trip estimate" : "旅費の見積り");
    const fares = day ? estimate.extra : b.unmergedTransitGroup;
    const rows = amounts.map((n,i) => i === 3 && !n ? "" :
      `<div><dt><i class="cost-${i}"></i>${labels[i]}</dt><dd>${window.fmtJpy(n)}</dd></div>`).join("");
    return `<section class="cost-panel">
      <button class="context-title" ${day ? `data-action="jump-budget-day" data-day-num="${Number(day.day)}"` : 'data-action="switch-tab" data-tab="budget"'}>${title} ${icon("upRight")}</button>
      <div class="cost-total">${window.fmtJpy(total)} <small>${window.fmtSgd(total)}</small></div>
      ${total ? `<div class="cost-strip">${amounts.map((n,i) => n ? `<i class="cost-${i}" style="flex:${n}"></i>` : "").join("")}</div><dl>${rows}</dl>`
      : `<p>${en ? "Costs appear as you add them." : "費用を入力すると内訳が表示されます。"}</p>`}
      ${fares ? `<p class="fare-note">${en ? "Includes local fares outside the ledger" : "台帳外の現地交通費を含む"} · ${window.fmtJpy(fares)}</p>` : ""}
    </section>`;
  };

  window.stayPreview = function(day) {
    const en = window.isEn();
    const stays = window.getDerivedHotelStays(window.curData());
    const stay = stays.find(s => s.dayNums.includes(day.day));
    if (!stay) return "";
    return `<section class="cost-panel stay-preview">
      <button class="context-title" data-action="view-stay" data-index="${stay.stayIndex}">${icon("bed")}${en ? "Tonight’s stay" : "今夜の宿"}${icon("upRight")}</button>
      <strong>${esc(stay.name)}</strong><p>${esc(stay.access)}</p>
      <p class="fare-note">${en ? "Night" : "宿泊"} ${stay.dayNums.indexOf(day.day)+1} / ${stay.nights} ${stay.checkOut ? " · " + (en ? "Check out " : "出発 ") + esc(stay.checkOut) : ""}</p>
    </section>`;
  };
  window.registerDelegatedClick("view-stay", el => {
    window.jumpToLinkedEntity("hotels",{entityId:el.dataset.index});
  });
})();
