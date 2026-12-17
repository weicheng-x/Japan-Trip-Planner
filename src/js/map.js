// Interactive Japan Route Map UI, Selection Actions & Place Card

(function() {
  // Move the one live SVG, including its zoom listeners, between two views.
  window.parkPlannerMap = function() {
    closeViewer();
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

  function missingPins(unplaced,en) {
    if (!unplaced?.length) return "";
    const n=unplaced.length;
    return `<details class="map-visits missing-pins"><summary>${en?`${n} ${n===1?"plan":"plans"} without a pin`:`ピンのない予定 ${n}件`}</summary>
      <p>${en?"Choose a plan to add a place or coordinates.":"予定を選んで場所または緯度・経度を追加できます。"}</p>
      ${unplaced.map(({day,slot})=>`<button data-action="add-pin" data-day="${day}" data-slot-id="${window.escapeAttr(slot.id)}">
        <strong>D${day}　${window.escapeHtml(slot.timeFrom)}</strong><span>${window.escapeHtml(slot.locTo || slot.placeName || slot.desc)}</span>
      </button>`).join("")}</details>`;
  }

  window.registerDelegatedClick("add-pin",el=>{
    closeViewer();
    if (el.dataset.slotId) window.openPlanDetailModal(+el.dataset.day-1,el.dataset.slotId);
    window.togglePlanModalEdit(true);
    document.getElementById("pmMapUrl")?.focus();
  });

  function visitLinks(stop,en) {
    const plans=stop.plans || [];
    if (!plans.length) return "";
    const title=en?`${plans.length} ${plans.length===1?"plan":"plans"} at this stop`:`この地点の予定 ${plans.length}件`;
    return `<details class="map-visits" ${plans.length<=3?"open":""}><summary>${title}</summary>
      ${plans.map(({day,slot})=>`<button data-action="map-plan" data-day="${day}" data-slot-id="${window.escapeAttr(slot.id)}">
        <strong>D${day}　${window.escapeHtml(slot.timeFrom)}</strong><span>${window.escapeHtml(slot.desc || slot.placeName || slot.locTo)}</span>
      </button>`).join("")}</details>`;
  }

  window.registerDelegatedClick("map-plan",el=>{
    closeViewer();
    window.openPlanDetailModal(+el.dataset.day-1,el.dataset.slotId);
  });

  function findDaysMatchingStop(stop) {
    const days = (window.curData && window.curData().days) || [];
    if (!stop) return [];
    if (String(stop.id || "").startsWith("unrec_day_")) {
      const n = parseInt(String(stop.id).replace("unrec_day_", ""), 10);
      return days.filter(d => d.day === n);
    }
    if (stop.days?.length) return days.filter(d=>stop.days.includes(d.day));
    return days.filter(d => window._mapGeo.getStopsForDayStrict(d).some(m => m.id === stop.id));
  }

  window.renderOverviewMapOnly = function() {
    if (typeof document === "undefined") return;
    const mapCard = document.getElementById("overviewMapCard");
    if (mapCard && typeof window.buildInteractiveJapanMapHtml === "function") {
      const route = window.plannerRoute.build(window.routeMapDay);
      mapCard.innerHTML = window.buildInteractiveJapanMapHtml(route);
      window.routeLayer.mount(route);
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
    document.getElementById("gmapsPlaceCard")?.scrollIntoView?.({block:"nearest"});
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
    const label=String(placeLabel || "").trim();
    if (!label) return;
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    const added = window.appendDayFromMapStop(label);
    if (!added) return;
    state.mapScopeMode = "schedule";
    state.manualMapZoom = null;
    state.focusedPrefId = added.stop?.isPrefFallback ? added.stop.prefId : null;
    state.selectedMapStopId = state.focusedPrefId ? null : added.stop?.id || null;
    window.saveState();
    window.renderActiveViews();
    const en=window.isEn();
    const detail=added.stop ? added.hotelName : (en?"No match on the offline map":"オフライン地図に該当なし");
    const text=en ? `Day ${added.day} · ${added.regionEn}` : `${added.day}日目 · ${added.regionJa}`;
    window.showToast(detail ? text+" · "+detail : text);
  };

  function buildBoundaryHighlightSvg(activePrefId, selectedStop, scale) {
    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const cityPaths = window.JAPAN_CITY_PATHS || {};
    const strokeW = Math.max(0.35, Math.min(2.6, 1.85 * scale)).toFixed(2);
    const prefStrokeW = Math.max(0.45, Math.min(2.8, 2.0 * scale)).toFixed(2);

    if (activePrefId && prefPaths[activePrefId]) {
      return `<path class="gmaps-highlight-boundary" data-highlight-scope="prefecture" data-pref-id="${window.escapeAttr(activePrefId)}" d="${prefPaths[activePrefId].d}" fill="rgba(234,67,53,0.14)" stroke="#EA4335" stroke-width="${prefStrokeW}" stroke-linejoin="round"/>`;
    }
    if (selectedStop && !selectedStop.unrecognized && !selectedStop.landmark && !selectedStop.exact) {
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

  function placeCard(prefId,stop,stops,en) {
    if (state.mapPopupDismissed || (!prefId && !stop)) return "";
    const {t,attr,esc,dayLinks,icon}=window.tripTools;
    const pref=window.getPrefectureById(prefId || stop.prefId);
    const label=p=>en?p.nameEn:p.nameJa;
    const location=prefId ? pref : stop;
    const places=prefId ? stops.filter(s=>s.prefId===prefId) : [];
    const days=prefId ? [...new Set(places.flatMap(s=>s.days || []))].sort((a,b)=>a-b)
      : findDaysMatchingStop(stop).map(d=>d.day);
    const municipal=stop && !stop.isPrefFallback && window.JAPAN_CITY_PATHS[stop.geoId || stop.id];
    const kind=prefId ? "prefecture" : stop.exact ? "point" : stop.landmark ? "landmark" : municipal ? "city" : "area";
    const scope={
      point:t("Plan coordinates","予定の座標"),
      landmark:t("Landmark","ランドマーク"),
      city:t("Municipality","市区町村"),
      area:t("Approximate area","およそのエリア"),
      prefecture:t("Prefecture","都道府県")
    }[kind];
    const title=prefId && en ? pref.nameEn+" Prefecture" : label(location);
    const url=window.safeUrl(location.mapUrl) || window.buildGoogleMapsSearchUrl(prefId?title:location.nameEn,prefId?"":pref?.nameEn);
    const alternatives=stop ? window.getAmbiguousAlternativesForStop(stop) : [];
    const hotel=prefId && !places.length ? window.resolveDefaultHotelForLocation(pref.nameEn) : null;
    return `<section class="gmaps-place-card" id="gmapsPlaceCard" data-place-kind="${kind}">
      <div class="gmaps-place-card-top">
        <div>
          <div class="gmaps-place-scope">${scope}${pref && !prefId ? " · "+esc(label(pref)) : ""}</div>
          <h4 class="gmaps-place-title">${esc(title)}</h4>
        </div>
        <button class="gmaps-card-close" onclick="dismissMapPlaceCard()" aria-label="${t("Close","閉じる")}">×</button>
      </div>
      ${places.length ? `<div class="map-related">${places.map(p=>`<button class="text-btn" data-action="map-stop" data-loc-id="${attr(p.id)}">${esc(label(p))}</button>`).join("")}</div>` : ""}
      ${hotel ? `<p class="gmaps-place-meta">${t("Suggested stay","宿泊候補")} · ${esc(label(hotel))}</p>` : ""}
      ${alternatives.length ? `<div class="map-related">${t("Also in","同名の場所")}
        ${alternatives.map(alt=>`<button class="text-btn" data-geo-id="${attr(alt.id)}" onclick="selectMapCityGeo(this.dataset.geoId)">${esc(label(alt))}</button>`).join("")}</div>` : ""}
      ${stop ? visitLinks(stop,en) : ""}
      <div class="gmaps-place-actions">
        ${days.length ? dayLinks(days) : `<button type="button" class="btn btn-primary" data-place="${attr(label(location))}" onclick="quickAddPlaceFromMap(this.dataset.place)">
          ${icon("plus")} ${t("Add a day here","ここで日程追加")}</button>`}
        ${prefId && days.length ? `<button class="btn" data-pref-key="PREF:${attr(prefId)}" onclick="jumpToRegionSchedule(this.dataset.prefKey)">${t("Filter itinerary","日程を絞り込む")}</button>` : ""}
        <a href="${attr(url)}" target="_blank" rel="noopener noreferrer" class="btn">${t("Google Maps","Googleマップ")} ${icon("upRight")}</a>
      </div>
    </section>`;
  }

  window.buildInteractiveJapanMapHtml = function(route=window.plannerRoute.build(window.routeMapDay)) {
    const en = window.isEn();
    const day = window.routeMapDay;
    const {stops,unmatched:unrecStops} = route;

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

    const scale = Math.max(0.05, box.vw / 440, box.vh / 310);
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

    const prefEntries = Array.from(prefGroups.entries()).sort((a, b) => {
      const diff = (b[1].length > 1 ? 1 : 0) - (a[1].length > 1 ? 1 : 0);
      return diff !== 0 ? diff : b[1].length - a[1].length;
    });

    const mapPrefBarHtml = (prefEntries.length > 0 || activePrefId || selectedStop) ? `
      <div class="map-pref-zoom-bar" id="mapPrefZoomBar">
        <span class="map-pref-bar-label">${en ? "On your route" : "旅程の都道府県"}</span>
        ${(activePrefId || selectedStop) ? `<button type="button" class="btn map-pref-chip map-pref-back" onclick="clearMapBoundarySelection()">← ${en ? "Back to Full Route" : "全体ルートへ戻る"}</button>` : ""}
        ${prefEntries.map(([pId, pStops]) => {
          const pref = window.getPrefectureById ? window.getPrefectureById(pId) : null;
          if (!pref) return "";
          const isActive = activePrefId === pId;
          const cnt = pStops.length;
          return `<button type="button" class="pill gmaps-pref-label map-pref-chip ${isActive ? "active" : ""}" data-pref-id="${window.escapeAttr(pId)}" onclick="focusMapPrefecture(this.dataset.prefId)" title="${window.escapeAttr(en ? `Highlight & zoom to ${pref.nameEn}` : `${pref.nameJa}の境界を拡大表示`)}">${window.escapeHtml(en ? pref.nameEn : pref.nameJa)} · ${cnt}</button>`;
        }).join("")}
      </div>
    ` : "";

    const customTagsHtml = (state.customMapLocations || []).map((loc, idx) => {
      const q = String(loc || "").trim();
      const isKnown = (typeof window.resolveLocationInputStops === "function" ? window.resolveLocationInputStops(q) : window.findMatchingGazetteerStops(q)).length > 0;
      const safeLoc = window.escapeHtml(loc);
      return `
        <span class="map-tag-chip" style="${!isKnown ? "border-color:#EF4444;background:#FEF2F2;color:#B91C1C;" : ""}">
          ${isKnown ? `📍 ${safeLoc}` : (en ? `❗ ${safeLoc} (Not mapped)` : `❗ ${safeLoc}（地図に未表示）`)}
          <button type="button" data-index="${idx}" onclick="removeCustomMapLocation(+this.dataset.index)" title="Remove">×</button>
        </span>
      `;
    }).join("");

    const unrecBannerHtml = unrecStops.length ? `<div class="map-unmatched">${en ? "Not on the map" : "地図に未表示"} ·
      ${unrecStops.map(u=>`<button class="text-btn" data-action="fix-map-place" data-loc-id="${window.escapeAttr(u.id)}">${window.escapeHtml(u.rawInput)}</button>`).join(", ")}</div>` : "";

    const placeCardHtml = placeCard(activePrefId, selectedStop, stops, en);
    const mapLabel=window.escapeHtml(en ? box.modeLabelEn : box.modeLabelJa);

    return `
      <div class="map-top"><h2>${day ? (en ? "Day map" : "日程の地図") : (en ? "Route map" : "ルート地図")}</h2>
        <button class="btn map-layers" type="button" aria-controls="mapToolsPanel" aria-expanded="false" onclick="toggleMapTools(this)" ${day ? "hidden" : ""}>${window.tripIcon("filter")} ${en ? "Stops & layers" : "地点・表示"}</button>
        <button class="btn expand-map" type="button" data-action="expand-map" aria-label="${en?"Toggle large map":"地図の拡大切替"}" title="${en?"Toggle large map":"地図の拡大切替"}">
          <span>${window.tripIcon("expand")}</span><b>×</b>
        </button>
      </div>
      ${!stops.length ? `<p class="map-note">${en ? "Add a city or a plan with a location to see it here." : "エリアまたは場所のある予定を追加すると地図に表示されます。"}</p>`
        : day ? `<p class="map-note">${en ? "Areas are approximate. Add coordinates to a plan for an exact pin." : "エリアは概略です。予定に緯度・経度を追加するとピンを表示します。"}</p>` : ""}
      <div class="map-tools" id="mapToolsPanel" hidden>
        <p class="lead">${mapLabel}</p>
        <form class="map-control-bar" onsubmit="event.preventDefault();addCustomMapLocation()">
          <label>${en ? "Add a day at the end of the trip" : "旅程の最後に日程を追加"}
            <input type="text" id="mapLocationInput" class="search-input" required placeholder="${en ? "City or prefecture" : "市区町村・都道府県"}">
          </label>
          <button class="btn btn-primary">${window.tripIcon("plus")}${en ? "Add day" : "日程追加"}</button>
        </form>
        <div class="map-pref-zoom-bar">
          <span class="map-pref-bar-label">${en ? "Zoom to" : "表示範囲"}</span>
          ${[["tokyoOnly","Tokyo","東京"],["tokyoOkinawa","Tokyo & Okinawa","東京・沖縄"],["goldenRoute","Golden Route","ゴールデンルート"],["allJapan","All Japan","日本全域"]].map(([value,english,ja])=>`
            <button class="btn" data-view="${value}" onclick="setMapQuickScope(this.dataset.view)">${en?english:ja}</button>`).join("")}
        </div>
        ${mapPrefBarHtml}
      </div>
      ${unrecBannerHtml}
      ${!day && customTagsHtml ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${customTagsHtml}</div>` : ""}

      <div class="route-svg-wrap gmaps-stage" id="gmapsStage">
        <svg id="dynamicJapanMapSvg" class="gmaps-svg" viewBox="${box.vx} ${box.vy} ${box.vw} ${box.vh}" width="100%" height="460" preserveAspectRatio="xMidYMid meet" aria-label="${en?"Japan itinerary map":"日本の旅程地図"} · ${mapLabel}">
          <g class="gmaps-pref-layer">${prefPathsSvg}</g>
          <g id="gmapsDynamicMuniLayer" class="gmaps-muni-layer">${muniLod.html}</g>
          <g class="gmaps-highlight-layer">${highlightSvg}</g>
          <g class="gmaps-route-layer">${window.routeLayer.lines(route.path)}</g>
          <g id="mapRouteMarks"></g>
        </svg>
      </div>
      <div class="route-controls">
        ${window.routeLayer.list(stops)}
        <div class="gmaps-zoom-controls">
          <button class="gmaps-ctrl-btn" onclick="zoomInteractiveMap(0.68)" aria-label="${en?"Zoom in":"拡大"}">+</button>
          <button class="gmaps-ctrl-btn" onclick="zoomInteractiveMap(1.42)" aria-label="${en?"Zoom out":"縮小"}">−</button>
          <button class="gmaps-ctrl-btn" onclick="resetInteractiveMapView()">${en?"Fit route":"全体表示"}</button>
        </div>
      </div>
      ${placeCardHtml}
      ${missingPins(route.unplaced,en)}
      <div class="route-credit">${en?"Approximate route":"概略ルート"} · <a href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-v3_0.html" rel="noopener noreferrer" target="_blank">${en?"Boundaries adapted from MLIT Japan":"国土数値情報（行政区域）国土交通省を加工して作成"}</a></div>
    `;
  };

  window.registerDelegatedClick("fix-map-place",el=>window.jumpToLocationFilter(el.dataset.locId,"ALL"));

  // The same map moves into a native dialog, so routes, zoom and listeners stay in sync.
  window.closeMapViewer = closeViewer;
  function closeViewer() {
    const viewer = document.getElementById("mapViewer");
    if (!viewer?.open) return;
    const card = document.getElementById("overviewMapCard");
    viewer.close();
    const host = (window.routeMapDay && document.getElementById("dayMapHost")) || document.getElementById("mapHome");
    host.appendChild(card);
    card.querySelector(".expand-map")?.focus({preventScroll:true});
  }
  window.registerDelegatedClick("expand-map",el=>{
    const viewer = document.getElementById("mapViewer");
    if (viewer.open) return closeViewer();
    viewer.oncancel = event=>{event.preventDefault();closeViewer();};
    viewer.appendChild(document.getElementById("overviewMapCard"));
    viewer.showModal();
    el.focus();
  });
  document.addEventListener("click",event=>{
    if (event.target.closest?.("#mapViewer .gmaps-place-actions button,#mapViewer .map-unmatched button")) closeViewer();
  },true);

  window.toggleMapTools = function(button) {
    const tools = document.getElementById("mapToolsPanel");
    tools.hidden = !tools.hidden;
    button.setAttribute("aria-expanded", String(!tools.hidden));
    if (!tools.hidden) tools.querySelector("input")?.focus({preventScroll:true});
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

