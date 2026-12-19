// Viewport controls for the offline map.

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

  window.registerDelegatedEvents("map", {click:{
    "map-dismiss": () => window.dismissMapPlaceCard(),
    "map-city": el => window.selectMapCityGeo(el.dataset.geoId),
    "map-add-place": el => window.quickAddPlaceFromMap(el.dataset.place),
    "map-region": el => window.jumpToRegionSchedule(el.dataset.prefKey),
    "map-pref": el => window.focusMapPrefecture(el.dataset.prefId),
    "map-clear": () => window.clearMapBoundarySelection(),
    "map-remove": el => window.removeCustomMapLocation(+el.dataset.index),
    "map-tools": el => window.toggleMapTools(el),
    "map-scope": el => window.setMapQuickScope(el.dataset.view),
    "map-zoom-in": () => window.zoomInteractiveMap(0.68),
    "map-zoom-out": () => window.zoomInteractiveMap(1.42),
    "map-fit": () => window.resetInteractiveMapView()
  }});
  document.addEventListener("submit", event => {
    if (event.target.matches?.(".map-control-bar")) {
      event.preventDefault();
      window.addCustomMapLocation();
    }
  });

  const _viewport = typeof window.attachSvgPanZoom === "function"
    ? window.attachSvgPanZoom({
      svgSelector: "#dynamicJapanMapSvg",
      wheelRootId: "overviewMapCard",
      fallbackVb: { vx: 26, vy: 28, vw: 895, vh: 922 },
      minW: 2, maxW: 1050, minX: -80, maxX: 940, minY: -60, maxY: 960,
      onBeforeApply: (vb) => { window._liveMapViewBox = vb; },
      onAfterApply: (svgEl) => {
        if (typeof window.updateDynamicCityLayerForViewBox === "function") {
          window.updateDynamicCityLayerForViewBox(svgEl);
        }
      }
    })
    : { applyViewBox: () => {} };

  window.zoomToMapBox = vb => _viewport.applyViewBox(document.getElementById("dynamicJapanMapSvg"),vb);

  window.zoomInteractiveMap = function(factor) {
    const svg = document.getElementById("dynamicJapanMapSvg");
    if (!svg) return;
    const cur = window.parseSvgViewBox(svg, { vx: 26, vy: 28, vw: 895, vh: 922 });
    const nextVb = window.zoomSvgViewBoxCentered(cur, factor, { minW: 2, maxW: 1050, minX: -60, maxX: 920, minY: -40, maxY: 960 });
    _viewport.applyViewBox(svg, nextVb);
  };

  window.resetInteractiveMapView = () => window.setMapQuickScope("schedule");

  window.setMapQuickScope = function(scope) {
    // A viewport shortcut must never add destinations to the trip or replace saved places.
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.selectedMapStopId = null;
    state.focusedPrefId = null;
    state.manualMapZoom = scope==="schedule" ? null : scope;
    state.mapScopeMode = "schedule";
    window.saveState({ skipRevBump:true, debounce:true });
    window.renderOverviewMapOnly();
  };

  window.addCustomMapLocation = function() {
    const input=document.getElementById("mapLocationInput");
    if (input?.value.trim()) window.quickAddPlaceFromMap(input.value);
  };

  window.removeCustomMapLocation = function(idx) {
    if (!Array.isArray(state.customMapLocations)) return;
    state.customMapLocations.splice(idx, 1);
    state.manualMapZoom = null;
    state.focusedPrefId = null;
    state.selectedMapStopId = null;
    state.mapPopupDismissed = false;
    window.saveState();
    window.renderActiveViews();
  };

})();
