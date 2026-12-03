// Wizard Interactive Map Picker: Bbox, Progressive LOD, Pan/Zoom & Prefecture Filter

(function() {
  const DEFAULT_WIZ_VB = { vx: 32, vy: 38, vw: 882, vh: 896 };
  let _wizardMapPrefId = null;
  let _wizardMapMuniFilter = "";
  let _wizardMapViewBox = Object.assign({}, DEFAULT_WIZ_VB);
  let _wizMapDrag = null;
  let _wizRafPending = false;
  let _wizPendingVb = null;
  let _wizSuppressClick = false;
  let _lastWizMuniSig = "";

  function getSelected() {
    return typeof window._wizardGetSelected === "function" ? window._wizardGetSelected() : [];
  }

  function computePrefBboxViewBox(prefId) {
    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const prefGeo = prefId ? prefPaths[prefId] : null;
    if (prefGeo && prefGeo.bbox) {
      const [x0, y0, x1, y1] = prefGeo.bbox;
      const sx = Math.max(x1 - x0, 56);
      const sy = Math.max(y1 - y0, 56);
      const px = Math.max(sx * 0.22, 10);
      const py = Math.max(sy * 0.22, 10);
      return {
        vx: Math.max(20, Math.round(x0 - px)),
        vy: Math.max(22, Math.round(y0 - py)),
        vw: Math.min(915, Math.round(sx + px * 2)),
        vh: Math.min(950, Math.round(sy + py * 2))
      };
    }
    return Object.assign({}, DEFAULT_WIZ_VB);
  }

  function parseWizViewBox(svgEl) {
    const raw = (svgEl && svgEl.getAttribute("viewBox")) || "";
    const parts = raw.trim().split(/\s+/).map(Number);
    if (parts.length === 4 && parts.every(n => !isNaN(n) && n !== undefined)) {
      return { vx: parts[0], vy: parts[1], vw: parts[2], vh: parts[3] };
    }
    return Object.assign({}, _wizardMapViewBox || DEFAULT_WIZ_VB);
  }

  function buildWizardDynamicMuniContent(box, en) {
    const selSet = new Set(getSelected().map(x => x.key.toLowerCase()));
    const selSig = getSelected().map(x => x.key).join(",");
    return window.renderMunicipalityLodLayer({
      cacheNamespace: "wizard",
      box,
      en,
      focusedPrefId: _wizardMapPrefId,
      maxStroke: 0.55,
      strokeDivisor: 260,
      tier3AreaDivisor: 1350,
      maxLabelsByTier: { 4: 160, 3: 90, 2: 42, 1: 18 },
      sigExtra: selSig,
      buildPathHtml: ({ muni, geo, dispLabel, prefTitle, polyStroke }) => {
        const isSel = selSet.has(String(muni.nameEn).toLowerCase()) ||
          selSet.has(String(muni.id).toLowerCase()) ||
          (muni.rawNameEn && selSet.has(String(muni.rawNameEn).toLowerCase()));
        return `<path class="wiz-map-city${isSel ? " selected" : ""}" data-place-id="${window.escapeAttr(muni.id)}" d="${geo.d}" stroke-width="${polyStroke}" stroke-linejoin="round" onclick="wizardTogglePlaceId(this.dataset.placeId)"><title>${window.escapeHtml(`${dispLabel} (${prefTitle})`)}</title></path>`;
      }
    });
  }

  window.updateWizardDynamicMuniLayer = function(svgEl) {
    if (!svgEl) return;
    const layer = svgEl.querySelector ? svgEl.querySelector("#wizardDynamicMuniLayer") : null;
    if (!layer) return;
    const box = parseWizViewBox(svgEl);
    const en = window.isEn();
    const res = buildWizardDynamicMuniContent(box, en);
    if (res.sig !== _lastWizMuniSig) {
      _lastWizMuniSig = res.sig;
      layer.innerHTML = res.html;
    }
  };

  function applyWizViewBox(svgEl, vb) {
    if (!svgEl || !vb) return;
    _wizPendingVb = vb;
    _wizardMapViewBox = Object.assign({}, vb);
    if (_wizRafPending) return;
    _wizRafPending = true;
    const exec = () => {
      _wizRafPending = false;
      if (_wizPendingVb && svgEl) {
        svgEl.setAttribute(
          "viewBox",
          `${_wizPendingVb.vx.toFixed(1)} ${_wizPendingVb.vy.toFixed(1)} ${_wizPendingVb.vw.toFixed(1)} ${_wizPendingVb.vh.toFixed(1)}`
        );
        window.updateWizardDynamicMuniLayer(svgEl);
      }
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(exec);
    else exec();
  }

  function renderMapPickerPanel() {
    const wrap = document.getElementById("wizardMapPickerWrap");
    if (!wrap) return;
    const en = window.isEn();
    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const pref = _wizardMapPrefId && window.getPrefectureById ? window.getPrefectureById(_wizardMapPrefId) : null;
    const getIcon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon : () => "📍";

    const vb = _wizardMapViewBox || DEFAULT_WIZ_VB;
    const vbStr = `${vb.vx.toFixed(1)} ${vb.vy.toFixed(1)} ${vb.vw.toFixed(1)} ${vb.vh.toFixed(1)}`;
    const prefStroke = Math.max(0.28, Math.min(0.95, vb.vw / 950)).toFixed(2);

    const selPrefSet = new Set(getSelected().map(x => x.prefId).filter(Boolean));
    const prefPathsSvg = Object.keys(prefPaths).map(pId => {
      const g = prefPaths[pId];
      const pObj = window.getPrefectureById ? window.getPrefectureById(pId) : null;
      const isFocused = _wizardMapPrefId === pId;
      const hasSel = selPrefSet.has(pId);
      const pTitle = pObj ? (en ? pObj.nameEn : pObj.nameJa) : pId;
      return `<path class="wiz-map-pref${isFocused ? " focused" : ""}${hasSel ? " selected" : ""}" data-wiz-pref="${window.escapeAttr(pId)}" d="${g.d}" stroke-width="${prefStroke}" onclick="wizardSelectMapPref(this.dataset.wizPref)"><title>${window.escapeHtml(pTitle)}</title></path>`;
    }).join("");

    const muniLod = buildWizardDynamicMuniContent(vb, en);
    _lastWizMuniSig = muniLod.sig;

    const munisList = (_wizardMapPrefId && typeof window.getMunisForPrefecture === "function")
      ? (window.getMunisForPrefecture(_wizardMapPrefId) || [])
      : ((_wizardMapPrefId && typeof window.getCitiesForPrefecture === "function") ? (window.getCitiesForPrefecture(_wizardMapPrefId) || []) : []);

    const selSet = new Set(getSelected().map(x => x.key.toLowerCase()));
    const fQuery = String(_wizardMapMuniFilter || "").trim().toLowerCase();
    const filteredMunis = fQuery
      ? munisList.filter(c =>
        String(c.nameEn || "").toLowerCase().includes(fQuery) ||
        String(c.rawNameEn || "").toLowerCase().includes(fQuery) ||
        String(c.nameJa || "").includes(_wizardMapMuniFilter.trim()) ||
        String(c.kana || "").includes(_wizardMapMuniFilter.trim())
      )
      : munisList;

    const headerBarHtml = pref ? `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn" style="padding:3px 8px;font-size:11px;" onclick="wizardResetMapView()">← ${en ? "All Japan" : "全国へ戻る"}</button>
          <strong style="font-size:12.5px;">${getIcon(_wizardMapPrefId)} ${window.escapeHtml(en ? `${pref.nameEn} (${munisList.length} cities/towns/villages)` : `${pref.nameJa}（${munisList.length}市区町村）`)}</strong>
          <span style="font-size:11px;color:var(--ink-muted);">${en ? "Drag to pan • Scroll to zoom • Click any area" : "ドラッグ移動・ホイール拡大縮小・各町村クリック可"}</span>
        </div>
        <button type="button" class="btn btn-primary" style="padding:3px 9px;font-size:11px;" data-place-id="pref_${window.escapeAttr(_wizardMapPrefId)}" onclick="wizardTogglePlaceId(this.dataset.placeId)">
          ${en ? `+ Add ${window.escapeHtml(pref.nameEn)}` : `+ ${window.escapeHtml(pref.nameJa)}を追加`}
        </button>
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
        <span style="font-size:11.5px;color:var(--ink-muted);font-weight:700;">
          ${en
            ? "Scroll anywhere to zoom in/out freely, drag to pan, or click any prefecture to inspect its cities, towns & villages:"
            : "ホイールで自由拡大縮小・ドラッグ移動・都道府県クリックで全市区町村を表示＆追加:"}
        </span>
        <span style="font-size:11px;font-weight:800;color:var(--indigo);">${en ? (vb.vw < 295 ? "🔍 Municipal View Active" : "🗾 All-Japan View") : (vb.vw < 295 ? "🔍 市区町村表示中" : "🗾 全国表示")}</span>
      </div>
    `;

    const cityChipsBelow = pref ? `
      <div style="margin-top:6px;">
        <input type="text" id="wizardMapMuniFilter" class="search-input" style="width:100%;margin-bottom:5px;padding:4px 9px;font-size:11.5px;"
          value="${window.escapeAttr(_wizardMapMuniFilter)}"
          placeholder="${window.escapeAttr(en ? `Filter all ${munisList.length} places in ${pref.nameEn}...` : `${pref.nameJa}内の全${munisList.length}市区町村を絞り込み...`)}"
          oninput="wizardFilterMapMunis(this.value)">
        <div id="wizardMapCityList" class="wizard-map-city-list">
          ${filteredMunis.map(c => {
            const isSel = selSet.has(String(c.nameEn).toLowerCase()) || selSet.has(String(c.id).toLowerCase());
            const icon = getIcon(c);
            return `<button type="button" class="pill wizard-map-city-btn ${isSel ? "active" : ""}" data-place-id="${window.escapeAttr(c.id)}" onclick="wizardTogglePlaceId(this.dataset.placeId)">${icon} ${window.escapeHtml(en ? c.nameEn : c.nameJa)}</button>`;
          }).join("")}
        </div>
      </div>
    ` : "";

    wrap.innerHTML = `
      ${headerBarHtml}
      <div class="wizard-mini-map-box">
        <svg id="wizardJapanMapSvg" class="gmaps-svg" viewBox="${vbStr}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-label="Wizard Japan Place Picker Map">
          <g class="wiz-pref-layer">${prefPathsSvg}</g>
          <g id="wizardDynamicMuniLayer">${muniLod.html}</g>
        </svg>
        <div class="gmaps-zoom-controls" aria-label="Wizard Map Zoom Controls">
          <button type="button" class="gmaps-ctrl-btn" onclick="wizardZoomMap(0.68)" title="${en ? "Zoom in (reveals towns & villages)" : "拡大（市区町村を表示）"}">+</button>
          <button type="button" class="gmaps-ctrl-btn" onclick="wizardZoomMap(1.42)" title="${en ? "Zoom out" : "縮小"}">−</button>
          <button type="button" class="gmaps-ctrl-btn" onclick="wizardResetMapView()" title="${en ? "Reset to All Japan" : "全国全体に戻す"}">⌖</button>
        </div>
      </div>
      ${cityChipsBelow}
    `;
  }

  window.wizardSelectMapPref = function(prefId) {
    _wizardMapPrefId = prefId || null;
    _wizardMapMuniFilter = "";
    _wizardMapViewBox = _wizardMapPrefId ? computePrefBboxViewBox(_wizardMapPrefId) : Object.assign({}, DEFAULT_WIZ_VB);
    renderMapPickerPanel();
  };

  window.wizardZoomMap = function(factor) {
    const svg = typeof document !== "undefined" ? document.getElementById("wizardJapanMapSvg") : null;
    const cur = svg ? parseWizViewBox(svg) : Object.assign({}, _wizardMapViewBox || DEFAULT_WIZ_VB);
    const nextW = Math.max(14, Math.min(1050, cur.vw * (Number(factor) || 1)));
    const scale = nextW / cur.vw;
    const nextH = cur.vh * scale;
    const cx = cur.vx + cur.vw / 2;
    const cy = cur.vy + cur.vh / 2;
    const nextVb = {
      vx: Math.max(-100, Math.min(960, cx - nextW / 2)),
      vy: Math.max(-80, Math.min(980, cy - nextH / 2)),
      vw: nextW,
      vh: nextH
    };
    if (svg) applyWizViewBox(svg, nextVb);
    else _wizardMapViewBox = nextVb;
  };

  window.wizardResetMapView = function() {
    _wizardMapPrefId = null;
    _wizardMapMuniFilter = "";
    _wizardMapViewBox = Object.assign({}, DEFAULT_WIZ_VB);
    renderMapPickerPanel();
  };

  window.wizardFilterMapMunis = function(val) {
    _wizardMapMuniFilter = String(val || "");
    const listEl = document.getElementById("wizardMapCityList");
    if (!listEl || !_wizardMapPrefId) {
      renderMapPickerPanel();
      return;
    }
    const en = window.isEn();
    const getIcon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon : () => "📍";
    const munisList = typeof window.getMunisForPrefecture === "function"
      ? (window.getMunisForPrefecture(_wizardMapPrefId) || [])
      : [];
    const selSet = new Set(getSelected().map(x => x.key.toLowerCase()));
    const q = _wizardMapMuniFilter.trim().toLowerCase();
    const filtered = q
      ? munisList.filter(c =>
        String(c.nameEn || "").toLowerCase().includes(q) ||
        String(c.rawNameEn || "").toLowerCase().includes(q) ||
        String(c.nameJa || "").includes(_wizardMapMuniFilter.trim()) ||
        String(c.kana || "").includes(_wizardMapMuniFilter.trim())
      )
      : munisList;
    listEl.innerHTML = filtered.map(c => {
      const isSel = selSet.has(String(c.nameEn).toLowerCase()) || selSet.has(String(c.id).toLowerCase());
      const icon = getIcon(c);
      return `<button type="button" class="pill wizard-map-city-btn ${isSel ? "active" : ""}" data-place-id="${window.escapeAttr(c.id)}" onclick="wizardTogglePlaceId(this.dataset.placeId)">${icon} ${window.escapeHtml(en ? c.nameEn : c.nameJa)}</button>`;
    }).join("");
  };

  window._wizardMap = {
    renderMapPickerPanel,
    resetMapState: function() {
      _wizardMapPrefId = null;
      _wizardMapMuniFilter = "";
      _wizardMapViewBox = Object.assign({}, DEFAULT_WIZ_VB);
    },
    syncViewBoxFromSvg: function() {
      const svg = typeof document !== "undefined" ? document.getElementById("wizardJapanMapSvg") : null;
      if (svg) _wizardMapViewBox = parseWizViewBox(svg);
    }
  };

  // Free drag-to-pan & cursor-anchored wheel zoom on the Wizard Interactive Map
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    const onWizPointerMove = evt => {
      if (!_wizMapDrag || !_wizMapDrag.svg) return;
      const dxPx = evt.clientX - _wizMapDrag.startX;
      const dyPx = evt.clientY - _wizMapDrag.startY;
      if (!_wizMapDrag.moved && Math.hypot(dxPx, dyPx) < 4) return;
      _wizMapDrag.moved = true;
      _wizSuppressClick = true;
      const rect = _wizMapDrag.svg.getBoundingClientRect();
      if (!rect || !rect.width || !rect.height) return;
      const vb = _wizMapDrag.startVb;
      const unitsPerPx = Math.max(vb.vw / rect.width, vb.vh / rect.height);
      applyWizViewBox(_wizMapDrag.svg, {
        vx: Math.max(-100, Math.min(960, vb.vx - dxPx * unitsPerPx)),
        vy: Math.max(-80, Math.min(980, vb.vy - dyPx * unitsPerPx)),
        vw: vb.vw,
        vh: vb.vh
      });
    };

    const endWizDrag = () => {
      if (typeof document.removeEventListener === "function") {
        document.removeEventListener("pointermove", onWizPointerMove);
        document.removeEventListener("pointerup", endWizDrag);
        document.removeEventListener("pointercancel", endWizDrag);
      }
      if (_wizMapDrag && _wizMapDrag.moved) {
        setTimeout(() => { _wizSuppressClick = false; }, 60);
      }
      _wizMapDrag = null;
    };

    document.addEventListener("pointerdown", evt => {
      const svg = evt && evt.target && evt.target.closest ? evt.target.closest("#wizardJapanMapSvg") : null;
      if (!svg || evt.button !== 0) return;
      _wizMapDrag = {
        svg,
        startX: evt.clientX,
        startY: evt.clientY,
        moved: false,
        startVb: parseWizViewBox(svg)
      };
      document.addEventListener("pointermove", onWizPointerMove);
      document.addEventListener("pointerup", endWizDrag);
      document.addEventListener("pointercancel", endWizDrag);
    });

    document.addEventListener("click", evt => {
      if (_wizSuppressClick && evt && evt.target && evt.target.closest && evt.target.closest("#wizardJapanMapSvg")) {
        evt.stopPropagation();
        evt.preventDefault();
        _wizSuppressClick = false;
      }
    }, true);

    const onWizWheel = evt => {
      const svg = evt && evt.target && evt.target.closest ? evt.target.closest("#wizardJapanMapSvg") : null;
      if (!svg) return;
      evt.preventDefault();
      const rect = svg.getBoundingClientRect();
      if (!rect || !rect.width || !rect.height) return;
      const cur = parseWizViewBox(svg);
      const factor = evt.deltaY < 0 ? 0.84 : 1.19;
      const nextW = Math.max(14, Math.min(1050, cur.vw * factor));
      const scale = nextW / cur.vw;
      const nextH = cur.vh * scale;

      const relX = Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (evt.clientY - rect.top) / rect.height));
      const anchorX = cur.vx + relX * cur.vw;
      const anchorY = cur.vy + relY * cur.vh;

      applyWizViewBox(svg, {
        vx: Math.max(-100, Math.min(960, anchorX - relX * nextW)),
        vy: Math.max(-80, Math.min(980, anchorY - relY * nextH)),
        vw: nextW,
        vh: nextH
      });
    };
    const wizWheelRoot = (typeof document.getElementById === "function" && document.getElementById("wizardMapPickerWrap")) || document;
    if (typeof wizWheelRoot.addEventListener === "function") {
      wizWheelRoot.addEventListener("wheel", onWizWheel, { passive: false });
    }
  }
})();
