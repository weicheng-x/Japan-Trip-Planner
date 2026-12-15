// Smooth Google Maps Pan/Wheel Zoom Interaction & Map-to-Schedule "+ Add Stop" Action

(function() {
  const _viewport = typeof window.attachSvgPanZoom === "function"
    ? window.attachSvgPanZoom({
      svgSelector: "#dynamicJapanMapSvg",
      wheelRootId: "overviewMapCard",
      fallbackVb: { vx: 26, vy: 28, vw: 895, vh: 922 },
      minW: 18, maxW: 1050, minX: -80, maxX: 940, minY: -60, maxY: 960,
      onBeforeApply: (vb) => { window._liveMapViewBox = vb; },
      onAfterApply: (svgEl) => {
        if (typeof window.updateDynamicCityLayerForViewBox === "function") {
          window.updateDynamicCityLayerForViewBox(svgEl);
        }
      }
    })
    : { applyViewBox: () => {} };

  window.zoomInteractiveMap = function(factor) {
    const svg = document.getElementById("dynamicJapanMapSvg");
    if (!svg) return;
    const cur = window.parseSvgViewBox(svg, { vx: 26, vy: 28, vw: 895, vh: 922 });
    const nextVb = window.zoomSvgViewBoxCentered(cur, factor, { minW: 12, maxW: 1050, minX: -60, maxX: 920, minY: -40, maxY: 960 });
    _viewport.applyViewBox(svg, nextVb);
  };

  window.resetInteractiveMapView = function() {
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.selectedMapStopId = null;
    state.focusedPrefId = null;
    state.manualMapZoom = null;
    state.mapScopeMode = "schedule";
    window.saveState({ debounce: true });
    if (typeof window.renderOverviewMapOnly === "function") window.renderOverviewMapOnly();
    else window.renderActiveViews();
  };

  window.addCustomMapLocation = function() {
    const en = window.isEn();
    const inp = document.getElementById("mapLocationInput");
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    inp.value = "";

    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;

    const disambig = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(val, !en) : null;
    const matchedStops = (disambig && disambig.stop)
      ? [disambig.stop]
      : (typeof window.resolveLocationInputStops === "function"
        ? window.resolveLocationInputStops(val)
        : (typeof window.findMatchingGazetteerStops === "function" ? window.findMatchingGazetteerStops(val) : []));
    const primaryStop = matchedStops[0] || null;

    if (typeof window.appendDayFromMapStop === "function") {
      const addedInfo = window.appendDayFromMapStop(val);
      if (!addedInfo) return;
      state.mapScopeMode = "schedule";
      state.customMapLocations = [];
      state.manualMapZoom = null;
      const isPrefOnly = !!(primaryStop && primaryStop.isPrefFallback && primaryStop.prefId);
      state.focusedPrefId = isPrefOnly ? primaryStop.prefId : null;
      state.selectedMapStopId = (!isPrefOnly && primaryStop) ? primaryStop.id : null;
      window.saveState();
      window.renderActiveViews();
      const hName = addedInfo && addedInfo.hotelName ? ` • 🏨 ${addedInfo.hotelName}` : "";
      if (addedInfo && addedInfo.corrected) {
        const regDisp = en ? addedInfo.regionEn : addedInfo.regionJa;
        window.showToast(en
          ? `📍 Auto-set to "${regDisp}" as Day ${addedInfo.day} (change brackets to switch pref)${hName}`
          : `📍 Day ${addedInfo.day}に「${regDisp}」を自動設定しました（括弧内で県切替可）${hName}`);
      } else {
        window.showToast(primaryStop
          ? (en ? `📍 Added "${val}" as Day ${addedInfo.day}${hName}` : `📍 Day ${addedInfo.day}に「${val}」を追加しました${hName}`)
          : (en ? `❗ Added Day ${addedInfo.day} ("${val}" unrecognised in Japan — defaulted to Tokyo on map)` : `❗ Day ${addedInfo.day}に「${val}」を追加（未認識のため地図は東京に設定）`));
      }
      return;
    }

    if (!Array.isArray(state.customMapLocations)) state.customMapLocations = [];
    state.customMapLocations.push(disambig && disambig.corrected ? disambig.text : val);
    state.manualMapZoom = null;
    state.focusedPrefId = null;
    state.selectedMapStopId = primaryStop ? primaryStop.id : null;
    window.saveState();
    window.renderActiveViews();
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

  window.setMapQuickScope = function(scope) {
    const en = window.isEn();
    window._preserveLiveViewBox = false;
    window._liveMapViewBox = null;
    state.mapPopupDismissed = false;
    state.focusedPrefId = null;
    state.selectedMapStopId = null;
    if (scope === "tokyoOnly") {
      state.mapScopeMode = "customOnly";
      state.customMapLocations = ["Haneda", "Tokyo", "Shinjuku", "Asakusa", "Narita"];
      state.manualMapZoom = "tokyoOnly";
      window.showToast(en ? "🗼 Map zoomed to Greater Tokyo Only" : "🗼 東京・首都圏エリアにズームしました");
    } else if (scope === "tokyoOkinawa") {
      state.mapScopeMode = "customOnly";
      state.customMapLocations = ["Tokyo", "Naha", "Onna-son", "Ishigaki"];
      state.manualMapZoom = "tokyoOkinawa";
      window.showToast(en ? "✈️ Map expanded to span Tokyo ↔ Okinawa" : "✈️ 東京〜沖縄の広域レンジに切り替えました");
    } else if (scope === "goldenRoute") {
      state.mapScopeMode = "customOnly";
      state.customMapLocations = ["Tokyo", "Hakone", "Mt. Fuji", "Kyoto", "Nara", "Osaka"];
      state.manualMapZoom = null;
      window.showToast(en ? "🚄 Map framed to Golden Route" : "🚄 ゴールデンルートに合わせました");
    } else if (scope === "allJapan") {
      state.mapScopeMode = "schedule";
      state.manualMapZoom = "allJapan";
      window.showToast(en ? "🗾 Showing Full Japan Map" : "🗾 日本全国マップを表示しています");
    } else {
      state.mapScopeMode = "schedule";
      state.customMapLocations = [];
      state.manualMapZoom = null;
      window.showToast(en ? "🔄 Synced map with Daily Schedule" : "🔄 日別スケジュールと地図を連動しました");
    }
    window.saveState();
    window.renderActiveViews();
  };
})();
