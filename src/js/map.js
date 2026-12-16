// Interactive Japan Route Map UI, Selection Actions & Place Card

(function() {
  function stopsOnDay(day) {
    const matches = new Map();
    for (const plan of day.timeSlots || []) {
      // Linked guide titles can mention an entirely different part of Japan.
      const names = [plan.locFrom, plan.locTo].filter(Boolean);
      if (!names.length && !plan.linkType && plan.placeName) names.push(plan.placeName);
      for (const name of names) {
        for (const stop of window.findMatchingGazetteerStops(name)) matches.set(stop.id,stop);
      }
    }
    for (const stop of window._mapGeo.getStopsForDayStrict(day)) {
      if (!Array.from(matches.values()).some(m => m.prefId === stop.prefId)) matches.set(stop.id, stop);
    }
    return Array.from(matches.values());
  }

  // Move the one live SVG, including its zoom listeners, between two views.
  window.parkPlannerMap = function() {
    if (!window.routeMapDay) return;
    document.getElementById("mapHome").appendChild(document.getElementById("overviewMapCard"));
    window.routeMapDay = null;
    state.focusedPrefId = state.selectedMapStopId = state.manualMapZoom = null;
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    window._dirtyTabs.add("overview");
  };

  window.mountPlannerMap = function() {
    const host = document.getElementById("dayMapHost");
    const day = state.activeTab === "itinerary" && state.scheduleViewMode === "day" &&
      window.curData()?.days?.[state.selectedScheduleDay-1];
    if (!day || !host?.appendChild) {
      const wasDayMap = !!window.routeMapDay;
      window.parkPlannerMap();
      if (wasDayMap && state.activeTab === "overview") window.renderOverviewMapOnly();
      return;
    }
    if (window.routeMapDay === day) return;
    window._liveMapViewBox = null;
    window.routeMapDay = day;
    state.focusedPrefId = state.selectedMapStopId = state.manualMapZoom = null;
    window._preserveLiveViewBox = false;
    host.appendChild(document.getElementById("overviewMapCard"));
    window.renderOverviewMapOnly();
  };

  function findDaysMatchingStop(stop) {
    const days = (window.curData && window.curData().days) || [];
    if (!stop) return [];
    if (String(stop.id || "").startsWith("unrec_day_")) {
      const n = parseInt(String(stop.id).replace("unrec_day_", ""), 10);
      return days.filter(d => d.day === n);
    }
    return days.filter(d => window._mapGeo.getStopsForDayStrict(d).some(m => m.id === stop.id));
  }

  window.renderOverviewMapOnly = function() {
    if (typeof document === "undefined") return;
    const mapCard = document.getElementById("overviewMapCard");
    if (mapCard && typeof window.buildInteractiveJapanMapHtml === "function") {
      mapCard.innerHTML = window.buildInteractiveJapanMapHtml();
    } else if (typeof window.renderActiveViews === "function") {
      window.renderActiveViews();
    }
  };

  window.focusMapPrefecture = function(prefId) {
    const en = window.isEn();
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.focusedPrefId = prefId || null;
    state.selectedMapStopId = null;
    state.manualMapZoom = null;
    if (prefId && window.getPrefectureById) {
      const pref = window.getPrefectureById(prefId);
      if (pref) window.showToast(en ? `🗾 Zoomed to ${pref.nameEn} Prefecture` : `🗾 ${pref.nameJa}を拡大表示しました`);
    }
    window.saveState({ skipRevBump: true, debounce: true });
    window.renderOverviewMapOnly();
  };

  window.selectMapLocationPin = function(locId, regionKey) {
    if (state.selectedMapStopId === locId && !state.mapPopupDismissed) {
      window.jumpToLocationFilter(locId, regionKey);
      return;
    }
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.selectedMapStopId = locId;
    state.focusedPrefId = null;
    state.manualMapZoom = null;
    window.saveState({ skipRevBump: true, debounce: true });
    window.renderOverviewMapOnly();
  };

  window.selectMapCityGeo = function(geoId) {
    if (!geoId) return;
    // Keep user's current zoomed viewBox if we're already zoomed closely onto this prefecture
    const svg = typeof document !== "undefined" ? document.getElementById("dynamicJapanMapSvg") : null;
    const rawVb = svg && svg.getAttribute("viewBox");
    if (rawVb) {
      const parts = rawVb.trim().split(/\s+/).map(Number);
      if (parts.length === 4 && parts[2] < 240) {
        window._liveMapViewBox = { vx: parts[0], vy: parts[1], vw: parts[2], vh: parts[3] };
        window._preserveLiveViewBox = true;
      } else {
        window._preserveLiveViewBox = false;
        window._liveMapViewBox = null;
      }
    }
    state.mapPopupDismissed = false;
    state.focusedPrefId = null;
    state.selectedMapStopId = geoId;
    window.saveState({ skipRevBump: true, debounce: true });
    window.renderOverviewMapOnly();
  };

  window.dismissMapPlaceCard = function() {
    state.mapPopupDismissed = true;
    const card = typeof document !== "undefined" ? document.getElementById("gmapsPlaceCard") : null;
    if (card && card.parentNode) card.parentNode.removeChild(card);
    window.saveState({ skipRevBump: true, debounce: true });
  };

  window.clearMapBoundarySelection = function() {
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.selectedMapStopId = null;
    state.focusedPrefId = null;
    window.saveState({ skipRevBump: true, debounce: true });
    window.renderOverviewMapOnly();
  };

  window.quickAddPlaceFromMap = function(placeLabel) {
    const label = String(placeLabel || "").trim();
    if (!label || typeof window.appendDayFromMapStop !== "function") return;
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    const added = window.appendDayFromMapStop(label);
    if (!added) return;
    state.mapScopeMode = "schedule";
    state.customMapLocations = [];
    state.manualMapZoom = null;
    if (added && added.stop && !added.stop.isPrefFallback) {
      state.focusedPrefId = null;
      state.selectedMapStopId = added.stop.id;
    } else if (added && added.stop && added.stop.prefId) {
      state.focusedPrefId = added.stop.prefId;
      state.selectedMapStopId = null;
    }
    window.saveState();
    window.renderActiveViews();
    const en = window.isEn();
    window.showToast(en
      ? `📍 Added "${added ? added.regionEn : label}" as Day ${added ? added.day : "?"} • 🏨 ${added ? added.hotelName : ""}`
      : `📍 Day ${added ? added.day : "?"}に「${added ? added.regionJa : label}」を追加しました • 🏨 ${added ? added.hotelName : ""}`);
  };

  function buildBoundaryHighlightSvg(activePrefId, selectedStop, scale) {
    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const cityPaths = window.JAPAN_CITY_PATHS || {};
    const strokeW = Math.max(0.35, Math.min(2.6, 1.85 * scale)).toFixed(2);
    const prefStrokeW = Math.max(0.45, Math.min(2.8, 2.0 * scale)).toFixed(2);

    if (activePrefId && prefPaths[activePrefId]) {
      return `<path class="gmaps-highlight-boundary" data-highlight-scope="prefecture" data-pref-id="${window.escapeAttr(activePrefId)}" d="${prefPaths[activePrefId].d}" fill="rgba(234,67,53,0.14)" stroke="#EA4335" stroke-width="${prefStrokeW}" stroke-linejoin="round"/>`;
    }
    if (selectedStop && !selectedStop.unrecognized) {
      const gId = selectedStop.geoId || selectedStop.id;
      const cityGeo = !selectedStop.isPrefFallback && cityPaths[gId];
      if (cityGeo && cityGeo.d) {
        return `<path class="gmaps-highlight-boundary" data-highlight-scope="city" data-city-id="${window.escapeAttr(gId)}" d="${cityGeo.d}" fill="rgba(234,67,53,0.22)" stroke="#EA4335" stroke-width="${strokeW}" stroke-linejoin="round"/>`;
      }
      const fallbackPref = selectedStop.prefId && prefPaths[selectedStop.prefId];
      if (fallbackPref && fallbackPref.d) {
        return `<path class="gmaps-highlight-boundary" data-highlight-scope="prefecture" data-pref-id="${window.escapeAttr(selectedStop.prefId)}" d="${fallbackPref.d}" fill="rgba(234,67,53,0.16)" stroke="#EA4335" stroke-width="${prefStrokeW}" stroke-linejoin="round"/>`;
      }
    }
    return "";
  }

  function buildFloatingPlaceCardHtml(activePrefId, selectedStop, stops, en) {
    if (state.mapPopupDismissed || (!activePrefId && !selectedStop)) return "";
    const getIcon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon : () => "📍";

    if (activePrefId) {
      const pref = window.getPrefectureById ? window.getPrefectureById(activePrefId) : null;
      if (!pref) return "";
      const prefStops = stops.filter(s => !s.unrecognized && s.prefId === activePrefId);
      const defH = typeof window.resolveDefaultHotelForLocation === "function"
        ? window.resolveDefaultHotelForLocation(pref.nameEn)
        : null;
      const pIcon = getIcon(activePrefId);
      const hasPlanned = prefStops.length > 0;
      const cityCount = (((window.JAPAN_MUNIS_BY_PREF && window.JAPAN_MUNIS_BY_PREF[activePrefId]) || (window.JAPAN_CITIES_BY_PREF && window.JAPAN_CITIES_BY_PREF[activePrefId])) || []).length;

      return `
        <div class="gmaps-place-card" id="gmapsPlaceCard">
          <div class="gmaps-place-card-top">
            <div>
              <div class="gmaps-place-scope">${pIcon} ${hasPlanned
                ? (en ? "Prefecture Highlight (Google Maps Style)" : "都道府県エリア選択")
                : (en ? "Prefecture Highlight (Unplanned — Explore)" : "未訪問の都道府県ハイライト")}</div>
              <h4 class="gmaps-place-title">${pIcon} ${window.escapeHtml(en ? `${pref.nameEn} Prefecture` : pref.nameJa)}</h4>
            </div>
            <button type="button" class="gmaps-card-close" onclick="dismissMapPlaceCard()" aria-label="Close">×</button>
          </div>
          <div class="gmaps-place-meta">${hasPlanned
            ? `${en ? `${prefStops.length} planned stop(s): ` : `予定スポット（${prefStops.length}件）：`}${window.escapeHtml(prefStops.map(s => en ? s.nameEn : s.nameJa).join(" • "))}`
            : (en
              ? `No stops planned yet (${cityCount} cities, towns & villages inside — click or zoom to pick)`
              : `まだ日程にありません（${cityCount}市区町村をズームで表示・選択可能）`)}</div>
          ${defH ? `<div class="gmaps-place-hotel">🏨 ${en ? "3–4★ Default:" : "標準3〜4★ホテル:"} ${window.escapeHtml(en ? defH.nameEn : defH.nameJa)}</div>` : ""}
          <div class="gmaps-place-actions">
            ${hasPlanned
              ? `<button type="button" class="btn btn-primary" style="font-size:11px;padding:4px 9px;" data-pref-key="PREF:${window.escapeAttr(activePrefId)}" onclick="jumpToRegionSchedule(this.dataset.prefKey)">📅 ${en ? "Filter Prefecture in Schedule" : "日程表で絞込"} →</button>`
              : `<button type="button" class="btn btn-primary" style="font-size:11px;padding:4px 9px;" data-place="${window.escapeAttr(en ? pref.nameEn : pref.nameJa)}" onclick="quickAddPlaceFromMap(this.dataset.place)">${en ? `+ Add ${window.escapeHtml(pref.nameEn)} Day` : `+ ${window.escapeHtml(pref.nameJa)}を追加`}</button>`}
            ${typeof window.buildGoogleMapsSearchUrl === "function" ? `<a href="${window.escapeAttr(window.buildGoogleMapsSearchUrl(pref.nameEn + " Prefecture", ""))}" target="_blank" rel="noopener" class="btn" style="font-size:11px;padding:4px 8px;">📍 ${en ? "Google Maps" : "Googleマップ"}</a>` : ""}
          </div>
        </div>
      `;
    }

    const gId = selectedStop.geoId || selectedStop.id;
    const isCityScope = !selectedStop.unrecognized && !selectedStop.isPrefFallback && !!(window.JAPAN_CITY_PATHS && window.JAPAN_CITY_PATHS[gId]);
    const pref = selectedStop.prefId && window.getPrefectureById ? window.getPrefectureById(selectedStop.prefId) : null;
    const matchedDays = findDaysMatchingStop(selectedStop);
    const hasDays = matchedDays.length > 0;
    const dayStr = hasDays
      ? matchedDays.map(d => `D${d.day}`).join(", ")
      : (en ? "Not yet in schedule" : "日程未追加（マップ選択）");
    const defH = typeof window.resolveDefaultHotelForLocation === "function"
      ? window.resolveDefaultHotelForLocation(selectedStop.nameEn)
      : null;
    const dayHotel = (matchedDays[0] && matchedDays[0].hotel) || (defH ? (en ? defH.nameEn : defH.nameJa) : "");
    const stopIcon = getIcon(selectedStop);

    const altStops = typeof window.getAmbiguousAlternativesForStop === "function"
      ? window.getAmbiguousAlternativesForStop(selectedStop)
      : [];
    const altHtml = altStops.length > 0 ? `
      <div style="font-size:10.5px;color:var(--ink-muted);margin-bottom:6px;display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
        <span>${en ? "Other pref:" : "同名都市:"}</span>
        ${altStops.map(alt => `<button type="button" class="btn" style="padding:1px 6px;font-size:10px;" data-geo-id="${window.escapeAttr(alt.id)}" onclick="selectMapCityGeo(this.dataset.geoId)">${window.escapeHtml(en ? alt.nameEn : alt.nameJa)}</button>`).join("")}
      </div>
    ` : "";

    const cityGeoMeta = isCityScope ? window.JAPAN_CITY_PATHS[gId] : null;
    const mType = selectedStop.muniType || (cityGeoMeta && cityGeoMeta.muniType) || ((selectedStop.isShi || (cityGeoMeta && cityGeoMeta.isShi)) ? "city" : "area");
    const typeLabelEn = mType === "city" ? "City Boundary Highlight"
      : (mType === "ward" ? "Special Ward Highlight"
      : (mType === "town" ? "Town Boundary Highlight"
      : (mType === "village" ? "Village Boundary Highlight" : "Area Boundary Highlight")));
    const typeLabelJa = mType === "city" ? "市域ハイライト"
      : (mType === "ward" ? "特別区ハイライト"
      : (mType === "town" ? "町域ハイライト"
      : (mType === "village" ? "村域ハイライト" : "観光エリア境界ハイライト")));
    const scopeLabel = selectedStop.unrecognized
      ? (en ? "❗ Unrecognised Location (Defaulted to Tokyo)" : "❗ 未認識地名（東京に設定）")
      : (isCityScope
        ? (en ? `📍 ${typeLabelEn} (${pref ? pref.nameEn : ""})` : `📍 ${typeLabelJa}（${pref ? pref.nameJa : ""}）`)
        : (en ? `🗾 Prefecture Fallback Highlight (${pref ? pref.nameEn : ""})` : `🗾 都道府県全体ハイライト（${pref ? pref.nameJa : ""}）`));

    return `
      <div class="gmaps-place-card" id="gmapsPlaceCard">
        <div class="gmaps-place-card-top">
          <div>
            <div class="gmaps-place-scope">${window.escapeHtml(scopeLabel)}</div>
            <h4 class="gmaps-place-title">${stopIcon} ${window.escapeHtml(en ? selectedStop.nameEn : selectedStop.nameJa)}</h4>
          </div>
          <button type="button" class="gmaps-card-close" onclick="dismissMapPlaceCard()" aria-label="Close">×</button>
        </div>
        <div class="gmaps-place-meta">${en ? `Scheduled: ${dayStr}` : `該当予定：${dayStr}`}</div>
        ${dayHotel ? `<div class="gmaps-place-hotel">🏨 ${window.escapeHtml(dayHotel)}</div>` : ""}
        ${altHtml}
        <div class="gmaps-place-actions">
          ${hasDays
            ? `<button type="button" class="btn btn-primary" style="font-size:11px;padding:4px 9px;" onclick="openScheduleDayDetail(${matchedDays[0].day})">🕒 ${en ? `Day ${matchedDays[0].day} Timeline` : `Day ${matchedDays[0].day} タイムライン`} →</button>`
            : `<button type="button" class="btn btn-primary" style="font-size:11px;padding:4px 9px;" data-place="${window.escapeAttr(en ? selectedStop.nameEn : selectedStop.nameJa)}" onclick="quickAddPlaceFromMap(this.dataset.place)">${en ? `+ Add as Day ${(window.curData().days || []).length + 1}` : `+ 日程に追加`}</button>`}
          ${!selectedStop.unrecognized && typeof window.buildGoogleMapsSearchUrl === "function" ? `<a href="${window.escapeAttr(window.buildGoogleMapsSearchUrl(selectedStop.nameEn, pref ? pref.nameEn : ""))}" target="_blank" rel="noopener" class="btn" style="font-size:11px;padding:4px 8px;">📍 ${en ? "Google Maps" : "Googleマップ"}</a>` : ""}
        </div>
      </div>
    `;
  }

  window.buildInteractiveJapanMapHtml = function() {
    const en = window.isEn();
    const day = window.routeMapDay;
    const rawStops = day ? stopsOnDay(day) : window.getMatchedJapanLocations();
    const stops = rawStops.map((s, i) => Object.assign({}, s, { _routeIdx: i }));

    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const prefGroups = new Map();
    stops.forEach(s => {
      if (s.unrecognized || !s.prefId) return;
      if (!prefGroups.has(s.prefId)) prefGroups.set(s.prefId, []);
      prefGroups.get(s.prefId).push(s);
    });

    // Support clicking ANY of the 47 prefectures (planned or unplanned!)
    const activePrefId = (state.focusedPrefId && prefPaths[state.focusedPrefId]) ? state.focusedPrefId : null;
    if (state.focusedPrefId && !activePrefId) state.focusedPrefId = null;

    let selectedStop = null;
    if (!activePrefId && state.selectedMapStopId) {
      selectedStop = stops.find(s => s.id === state.selectedMapStopId)
        || (typeof window.getCityStopByGeoId === "function" ? window.getCityStopByGeoId(state.selectedMapStopId) : null);
      if (!selectedStop) state.selectedMapStopId = null;
    }

    const focusedStops = activePrefId ? (prefGroups.get(activePrefId) || []) : stops;
    const box = window._mapGeo.computeDynamicViewBox(focusedStops, activePrefId, selectedStop);
    window._preserveLiveViewBox = false;
    const unrecStops = stops.filter(s => s.unrecognized);

    const scale = Math.max(0.05, box.vw / 440, box.vh / 310);
    const pinScale = Math.max(0.35, Math.min(3.8, 2.35 * scale));
    const rHub = Math.max(1.0, Math.min(8.5, 6.2 * scale));
    const fontSz = Math.max(1.5, Math.min(36, 10.6 * scale));
    const lineW = Math.max(0.45, Math.min(3.2, 2.3 * scale));
    const borderW = Math.max(0.18, Math.min(1.1, 0.55 * scale)).toFixed(2);

    const prefPathsSvg = Object.keys(prefPaths).map(pId => {
      const geo = prefPaths[pId];
      const hasStop = prefGroups.has(pId);
      const cls = `gmaps-pref${hasStop ? " has-stop" : ""}${activePrefId === pId ? " is-focused" : ""}`;
      return `<path class="${cls}" data-pref-id="${window.escapeAttr(pId)}" d="${geo.d}" stroke-width="${borderW}" stroke-linejoin="round" onclick="focusMapPrefecture(this.dataset.prefId)"/>`;
    }).join("");

    // Dynamic progressive City (市) LOD layer (rendered right above prefectures when zoomed in!)
    const muniLod = window.buildDynamicCityLayerContent(box, en, activePrefId);
    window._mapGeo.setLastDynamicMuniSig(muniLod.sig);

    const highlightSvg = buildBoundaryHighlightSvg(activePrefId, selectedStop, scale);

    let prefLabelsSvg = "";
    if (!activePrefId && !selectedStop) {
      prefGroups.forEach((pStops, pId) => {
        if (pStops.length < 2) return;
        const pref = window.getPrefectureById ? window.getPrefectureById(pId) : null;
        const pGeo = prefPaths[pId];
        if (!pref || !pGeo) return;
        const lblFs = Math.max(2.0, fontSz * 0.84).toFixed(2);
        prefLabelsSvg += `<text class="gmaps-pref-label" x="${pGeo.cx}" y="${pGeo.cy}" text-anchor="middle" font-size="${lblFs}" font-weight="800" data-pref-id="${window.escapeAttr(pId)}" onclick="focusMapPrefecture(this.dataset.prefId)" style="stroke-width:${(Number(lblFs) * 0.34).toFixed(2)}px;">${window.escapeHtml(en ? pref.nameEn : pref.nameJa)} (${pStops.length})</text>`;
      });
    }

    let pathsSvg = "";
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const isFocusedEdge = !activePrefId || (a.prefId === activePrefId && b.prefId === activePrefId);
      const edgeOpacity = isFocusedEdge ? "0.95" : "0.22";
      const casingW = (lineW * 1.85).toFixed(2);
      const innerW = lineW.toFixed(2);
      if (dist > 110 || a.regionKey === "Okinawa" || b.regionKey === "Okinawa" || a.regionKey === "Hokkaido" || b.regionKey === "Hokkaido") {
        const mx = (a.x + b.x) / 2 - (b.y - a.y) * 0.14;
        const my = (a.y + b.y) / 2 + (b.x - a.x) * 0.10;
        const dArc = `M${a.x},${a.y} Q${mx.toFixed(1)},${my.toFixed(1)} ${b.x},${b.y}`;
        pathsSvg += `<path class="gmaps-route-casing" d="${dArc}" stroke-width="${casingW}" stroke-dasharray="${(lineW * 2.1).toFixed(1)},${(lineW * 1.4).toFixed(1)}" fill="none" opacity="${edgeOpacity}"/>`;
        pathsSvg += `<path class="gmaps-route-air" d="${dArc}" stroke-width="${innerW}" stroke-dasharray="${(lineW * 2.1).toFixed(1)},${(lineW * 1.4).toFixed(1)}" fill="none" opacity="${edgeOpacity}"/>`;
      } else {
        pathsSvg += `<line class="gmaps-route-casing" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-width="${casingW}" stroke-linecap="round" opacity="${edgeOpacity}"/>`;
        pathsSvg += `<line class="gmaps-route-line" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-width="${innerW}" stroke-linecap="round" opacity="${edgeOpacity}"/>`;
      }
    }

    const labelTargetStops = activePrefId ? focusedStops : stops;
    const width = Math.max(box.vw, box.vh * (window.innerWidth < 700 ? 0.96 : 1.45));
    const labelBox = { ...box, vx: box.vx - (width - box.vw)/2, vw:width };
    const labelPositions = window._mapGeo.layoutMapLabels(labelTargetStops, labelBox, rHub, fontSz, en);
    const labelPosByStopId = new Map();
    labelTargetStops.forEach((s, i) => labelPosByStopId.set(s.id, labelPositions[i]));

    const pinsSvg = stops.map(s => {
      const label = window.escapeHtml(en ? s.nameEn : s.nameJa);
      const pos = labelPosByStopId.get(s.id);
      const isDimmed = !!(activePrefId && s.prefId !== activePrefId);
      const isSel = selectedStop && selectedStop.id === s.id;
      const isEnd = s._routeIdx === 0 || s._routeIdx === stops.length - 1;
      const pinColor = s.unrecognized ? "#D93025" : (isSel || isEnd ? "#EA4335" : (s.isAir ? "#F9AB00" : "#1A73E8"));
      const curScale = (isSel ? pinScale * 1.28 : (isEnd ? pinScale * 1.12 : pinScale)).toFixed(2);
      const safeId = window.escapeAttr(s.id);
      const safeReg = window.escapeAttr(s.prefId ? `PREF:${s.prefId}` : (s.regionKey || "ALL"));
      const routeNum = (typeof s._routeIdx === "number" ? s._routeIdx : 0) + 1;
      return `
        <g class="map-node" style="${isDimmed ? "opacity:0.25;" : ""}" data-loc-id="${safeId}" data-region="${safeReg}" onclick="selectMapLocationPin(this.dataset.locId, this.dataset.region)">
          <g transform="translate(${s.x},${s.y}) scale(${curScale})">
            <path d="M0,-2.6 C-1.4,-2.6 -2.5,-1.5 -2.5,-0.15 C-2.5,1.45 0,3.2 0,3.2 C0,3.2 2.5,1.45 2.5,-0.15 C2.5,-1.5 1.4,-2.6 0,-2.6 Z" fill="${pinColor}" stroke="#FFFFFF" stroke-width="0.45"/>
            <circle cx="0" cy="-0.25" r="0.85" fill="#FFFFFF"/>
          </g>
          ${pos && (!pos.crowded || isSel) ? `<text class="gmaps-pin-label${isSel ? " is-selected" : ""}" x="${pos.tx.toFixed(1)}" y="${pos.ty.toFixed(1)}" text-anchor="${pos.anchor}" font-size="${fontSz.toFixed(2)}" font-weight="800" ${s.unrecognized ? 'fill="#D93025"' : ""} style="stroke-width:${(fontSz * 0.30).toFixed(2)}px;stroke-linejoin:round;">
            ${routeNum}. ${label}
          </text>` : ""}
        </g>
      `;
    }).join("");

    const prefEntries = Array.from(prefGroups.entries()).sort((a, b) => {
      const diff = (b[1].length > 1 ? 1 : 0) - (a[1].length > 1 ? 1 : 0);
      return diff !== 0 ? diff : b[1].length - a[1].length;
    });

    const mapPrefBarHtml = (prefEntries.length > 0 || activePrefId || selectedStop) ? `
      <div class="map-pref-zoom-bar" id="mapPrefZoomBar">
        <span class="map-pref-bar-label">${en ? "Prefecture Zoom:" : "都道府県ズーム:"}</span>
        ${(activePrefId || selectedStop) ? `<button type="button" class="btn map-pref-chip map-pref-back" onclick="clearMapBoundarySelection()">← ${en ? "Back to Full Route" : "全体ルートへ戻る"}</button>` : ""}
        ${prefEntries.map(([pId, pStops]) => {
          const pref = window.getPrefectureById ? window.getPrefectureById(pId) : null;
          if (!pref) return "";
          const isActive = activePrefId === pId;
          const cnt = pStops.length;
          return `<button type="button" class="pill map-pref-chip ${isActive ? "active" : ""}" data-pref-id="${window.escapeAttr(pId)}" onclick="focusMapPrefecture(this.dataset.prefId)" title="${window.escapeAttr(en ? `Highlight & zoom to ${pref.nameEn}` : `${pref.nameJa}の境界を拡大表示`)}">📍 ${window.escapeHtml(en ? pref.nameEn : pref.nameJa)} (${cnt})${cnt >= 2 ? " 🔍" : ""}</button>`;
        }).join("")}
      </div>
    ` : "";

    const customTagsHtml = (state.customMapLocations || []).map((loc, idx) => {
      const q = String(loc || "").trim();
      const isKnown = (typeof window.resolveLocationInputStops === "function" ? window.resolveLocationInputStops(q) : window.findMatchingGazetteerStops(q)).length > 0;
      const safeLoc = window.escapeHtml(loc);
      return `
        <span class="map-tag-chip" style="${!isKnown ? "border-color:#EF4444;background:#FEF2F2;color:#B91C1C;" : ""}">
          ${isKnown ? `📍 ${safeLoc}` : (en ? `❗ ${safeLoc} (Not recognised → Tokyo)` : `❗ ${safeLoc}（未認識 → 東京）`)}
          <button type="button" onclick="removeCustomMapLocation(${idx})" title="Remove">×</button>
        </span>
      `;
    }).join("");

    const unrecBannerHtml = unrecStops.length > 0 ? `
      <div id="mapUnrecognizedBanner" style="background:#FEF2F2;border:1px solid #FCA5A5;color:#B91C1C;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:700;margin-bottom:10px;">
        ❗ ${en
          ? `Unrecognised location(s): ${unrecStops.map(u => `"${window.escapeHtml(u.rawInput)}"`).join(", ")} — place not recognised in Japan, defaulted to Tokyo.`
          : `未認識の地名：${unrecStops.map(u => `「${window.escapeHtml(u.rawInput)}」`).join("、")} は日本国内の地名として認識されないため、東京に設定されました。`}
      </div>
    ` : "";

    const placeCardHtml = buildFloatingPlaceCardHtml(activePrefId, selectedStop, stops, en);

    return `
      <div class="map-top"><h2>${day ? (en ? "Day map" : "日程の地図") : (en ? "Route map" : "ルート地図")}</h2>
        <button class="btn" type="button" aria-expanded="false" onclick="toggleMapTools(this)" ${day ? "hidden" : ""}>${window.tripIcon("filter")} ${en ? "Stops & layers" : "地点・表示"}</button>
      </div>
      ${!stops.length ? `<p class="map-note">${en ? "Add a city or a plan with a location to see it here." : "エリアまたは場所のある予定を追加すると地図に表示されます。"}</p>`
        : day ? `<p class="map-note">${en ? "Matched areas only. Open a plan for its exact Maps search." : "認識されたエリアを表示。各予定から地図検索ができます。"}</p>` : ""}
      <div class="map-tools" hidden>
      <p class="lead">${window.escapeHtml(en ? box.modeLabelEn : box.modeLabelJa)}</p>
      <div class="map-control-bar">
        <input type="text" id="mapLocationInput" class="search-input" style="min-width:180px;flex:1;padding:6px 10px;font-size:12px;"
          placeholder="${window.escapeAttr(en ? "Add any city, town, village or pref (e.g. Akiu, Mogami, Achi Village, Fuchu)..." : "日程に市区町村・県を追加（例：秋保、最上町、阿智村、府中、島根）...")}"
          onkeydown="if(event.key==='Enter'){addCustomMapLocation();}">
        <button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:11.5px;" onclick="addCustomMapLocation()">
          ${en ? "+ Add Stop & Day" : "+ 地点＆日程追加"}
        </button>
        <button type="button" class="btn" style="padding:5px 8px;font-size:11px;" onclick="setMapQuickScope('tokyoOnly')">🗼 ${en ? "Tokyo" : "東京のみ"}</button>
        <button type="button" class="btn" style="padding:5px 8px;font-size:11px;" onclick="setMapQuickScope('tokyoOkinawa')">✈️ ${en ? "Tokyo↔Okinawa" : "東京↔沖縄"}</button>
        <button type="button" class="btn" style="padding:5px 8px;font-size:11px;" onclick="setMapQuickScope('goldenRoute')">🚄 ${en ? "Golden Route" : "ゴールデン"}</button>
        <button type="button" class="btn" style="padding:5px 8px;font-size:11px;" onclick="setMapQuickScope('allJapan')">🗾 ${en ? "All Japan" : "日本全域"}</button>
        <button type="button" class="btn" style="padding:5px 8px;font-size:11px;" onclick="setMapQuickScope('schedule')">🔄 ${en ? "Sync" : "連動"}</button>
      </div>

      ${mapPrefBarHtml}
      </div>
      ${unrecBannerHtml}
      ${!day && customTagsHtml ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${customTagsHtml}</div>` : ""}

      <div class="route-svg-wrap gmaps-stage" id="gmapsStage">
        ${placeCardHtml}
        <svg id="dynamicJapanMapSvg" class="gmaps-svg" viewBox="${box.vx} ${box.vy} ${box.vw} ${box.vh}" data-init-viewbox="${box.vx} ${box.vy} ${box.vw} ${box.vh}" width="100%" height="460" preserveAspectRatio="xMidYMid meet" aria-label="Google Maps Style Japan Map">
          <g class="gmaps-pref-layer">${prefPathsSvg}</g>
          <g id="gmapsDynamicMuniLayer" class="gmaps-muni-layer">${muniLod.html}</g>
          <g class="gmaps-highlight-layer">${highlightSvg}</g>
          <g class="gmaps-pref-labels">${prefLabelsSvg}</g>
          <g class="gmaps-route-layer">${pathsSvg}</g>
          <g class="gmaps-pins-layer">${pinsSvg}</g>
        </svg>
        <div class="gmaps-zoom-controls" aria-label="Map Zoom Controls">
          <button type="button" class="gmaps-ctrl-btn" onclick="zoomInteractiveMap(0.68)" title="${en ? "Zoom in (reveals cities)" : "拡大（市区町村を表示）"}">+</button>
          <button type="button" class="gmaps-ctrl-btn" onclick="zoomInteractiveMap(1.42)" title="${en ? "Zoom out" : "縮小"}">−</button>
          <button type="button" class="gmaps-ctrl-btn" onclick="resetInteractiveMapView()" title="${en ? "Fit Route" : "全体表示に戻す"}">⌖</button>
        </div>
      </div>
    `;
  };

  window.toggleMapTools = function(button) {
    const tools = button.parentElement.nextElementSibling;
    tools.hidden = !tools.hidden;
    button.setAttribute("aria-expanded", String(!tools.hidden));
  };

  window.jumpToLocationFilter = function(locId, regionKey) {
    window.switchTab("itinerary", null);
    const days = (window.curData().days) || [];
    const searchEl = document.getElementById("itinerarySearch");
    if (searchEl) searchEl.value = "";

    const g = (window.JAPAN_GAZETTEER || []).find(x => x.id === locId)
      || (typeof window.getCityStopByGeoId === "function" ? window.getCityStopByGeoId(locId) : null);
    let targetDayNum = null;
    state.activeRegionKey = "ALL";

    if (String(locId || "").startsWith("unrec_day_")) {
      const parsedDay = parseInt(String(locId).replace("unrec_day_", ""), 10);
      if (parsedDay > 0) targetDayNum = parsedDay;
    } else if (g) {
      const matchedDay = days.find(d => window._mapGeo.getStopsForDayStrict(d).some(m => m.id === g.id));
      if (matchedDay) {
        targetDayNum = matchedDay.day;
        if (g.prefId) state.activeRegionKey = `PREF:${g.prefId}`;
      }
    } else if (regionKey && regionKey !== "ALL" && String(regionKey).startsWith("PREF:")) {
      state.activeRegionKey = regionKey;
    }

    if (targetDayNum) return window.openScheduleDayDetail(targetDayNum);
    state.scheduleViewMode = "timeline";
    window.renderItineraryCards();
    window.scrollTo({ top: 180, behavior: "smooth" });
  };
})();

