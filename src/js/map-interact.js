// Viewport controls for the offline map.

(function() {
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
