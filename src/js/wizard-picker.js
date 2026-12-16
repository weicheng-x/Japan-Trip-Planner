// New Trip Wizard Destination Picker: Popular Chips, All-Japan Search, Drag-Reorder & Submission

(function() {
  let _wizardMode = "popular";
  let _wizardSelected = [];
  let _wizardLastPopularKeys = [];
  let _wizardSearchQuery = "";
  let _wizardDragIdx = null;

  window._wizardGetSelected = function() { return _wizardSelected; };

  function makeSelectionItem(key, icon, regEn, regJa, prefId) {
    return { key, icon: icon || "📍", regEn: regEn || key, regJa: regJa || key, prefId: prefId || null };
  }

  function resolveKeyToItem(rawKey) {
    const k = String(rawKey || "").trim();
    const wiz = (window.WIZARD_CITIES || []).find(c => c.key.toLowerCase() === k.toLowerCase() || c.regEn.toLowerCase() === k.toLowerCase());
    if (wiz) {
      return makeSelectionItem(wiz.key, wiz.icon || window.getJapanPlaceIcon(wiz.key.toLowerCase()), wiz.regEn, wiz.regJa, wiz.key.toLowerCase());
    }
    const stops = typeof window.resolveLocationInputStops === "function" ? window.resolveLocationInputStops(k) : [];
    const s = stops[0];
    if (s) {
      const icon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon(s) : "📍";
      return makeSelectionItem(s.nameEn, icon, s.nameEn, s.nameJa, s.prefId);
    }
    return makeSelectionItem(k, "📍", k, k, null);
  }

  function renderSelectedBar() {
    const bar = document.getElementById("wizardSelectedBar");
    if (!bar) return;
    const en = window.isEn();
    const daysEl = document.getElementById("newTripDaysInput");
    const daysCount = Math.max(1, Math.min(60, parseInt(daysEl ? daysEl.value : "7", 10) || 7));
    const nights = Math.max(0, daysCount - 1);
    const active = _wizardSelected;
    const perStop = active.length > 0 ? (nights / active.length).toFixed(1).replace(/\.0$/, "") : "0";
    const canDrag = _wizardSelected.length > 1;

    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px;">
        <span style="font-size:11px;font-weight:800;color:var(--ink-muted);">
          ${en
            ? `Selected Route Order (${active.length} ${active.length === 1 ? "stop" : "stops"} • ~${perStop}N/stop across ${daysCount}d${canDrag ? " • drag chips to reorder" : ""}):`
            : `選択順ルート（${active.length}地点 • 全${daysCount}日 / 各約${perStop}泊${canDrag ? " • ドラッグで順番入替可" : ""}）:`}
        </span>
        ${active.length ? `<button type="button" class="btn" style="padding:2px 7px;font-size:10.5px;" onclick="clearWizardSelection()">${en ? "Clear" : "クリア"}</button>` : ""}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${_wizardSelected.length === 0
          ? `<span style="font-size:11.5px;color:var(--ink-muted);font-weight:700;">${en ? "No stops selected" : "訪問地の選択なし"}</span>`
          : _wizardSelected.map((it, i) => `
            <span class="map-tag-chip wizard-route-chip"
              draggable="true"
              data-wiz-idx="${i}"
              ondragstart="handleWizardChipDragStart(${i}, event)"
              ondragover="handleWizardChipDragOver(${i}, event)"
              ondragleave="handleWizardChipDragLeave(event)"
              ondrop="handleWizardChipDrop(${i}, event)"
              ondragend="handleWizardChipDragEnd()"
              title="${window.escapeAttr(en ? "Drag to reorder stop in trip route" : "ドラッグして訪問順序を並べ替え")}">
              <span class="wiz-drag-grip" aria-hidden="true">⋮⋮</span>
              <span>${i + 1}. ${it.icon} ${window.escapeHtml(en ? it.regEn : it.regJa)}</span>
              <button type="button" data-idx="${i}" onclick="event.stopPropagation();removeWizardSelectionAt(Number(this.dataset.idx))" title="${en ? "Remove" : "削除"}">×</button>
            </span>
          `).join("")}
      </div>
    `;
  }

  function syncPopularChipsVisual() {
    const wrap = document.getElementById("newTripCityChips");
    if (!wrap || !Array.isArray(window.WIZARD_CITIES)) return;
    const en = window.isEn();
    const selKeys = new Set(_wizardSelected.map(x => x.key.toLowerCase()));
    _wizardLastPopularKeys = _wizardSelected
      .filter(x => window.WIZARD_CITIES.some(w => w.key.toLowerCase() === x.key.toLowerCase()))
      .map(x => x.key);

    wrap.innerHTML = window.WIZARD_CITIES.map(c => {
      const isActive = selKeys.has(c.key.toLowerCase());
      return `<button type="button" class="pill wizard-city-chip ${isActive ? "active" : ""}" data-city="${window.escapeAttr(c.key)}" onclick="toggleWizardCityChip(this)">${window.escapeHtml(en ? c.labelEn : c.labelJa)}</button>`;
    }).join("");
  }

  function renderSearchPanel() {
    const pane = document.getElementById("wizardSearchPane");
    if (!pane) return;
    const en = window.isEn();
    const inp = document.getElementById("wizardPlaceSearchInput");
    if (inp) {
      inp.placeholder = en
        ? "Search all 1,747 municipalities & 47 prefs (e.g. Mogami, Achi Village, Fuchu, Date)..."
        : "全1,747市区町村・47都道府県を検索（例：最上町、阿智村、府中、伊達、札幌）...";
    }
    const resEl = document.getElementById("wizardSearchResults");
    if (!resEl) return;

    const results = typeof window.searchAllJapanPlaces === "function"
      ? window.searchAllJapanPlaces(_wizardSearchQuery, 35)
      : [];
    const selSet = new Set(_wizardSelected.map(x => x.key.toLowerCase()));

    if (results.length === 0) {
      resEl.innerHTML = `<div style="padding:12px;text-align:center;font-size:12px;color:var(--ink-muted);font-weight:700;">${en ? "No matching Japanese city, town, village or prefecture found." : "一致する市区町村・都道府県が見つかりません。"}</div>`;
      return;
    }

    resEl.innerHTML = results.map(r => {
      const addKey = r.isPrefFallback ? (r.prefNameEn || r.nameEn) : r.nameEn;
      const isSel = selSet.has(addKey.toLowerCase()) || selSet.has(String(r.id).toLowerCase());
      const subPref = r.isPrefFallback
        ? ""
        : (en ? (r.prefNameEn || "") : (r.prefNameJa || ""));
      const dispName = en ? r.nameEn : r.nameJa;
      const showSub = !r.isPrefFallback && subPref && !String(dispName || "").includes("(") && !String(dispName || "").includes("（");
      return `
        <button type="button" class="wizard-search-item ${isSel ? "active" : ""}" data-place-id="${window.escapeAttr(r.id)}" onclick="wizardTogglePlaceId(this.dataset.placeId)">
          <span>${r.icon || "📍"} <strong>${window.escapeHtml(dispName)}</strong>${showSub ? ` <small style="color:var(--ink-muted);">(${window.escapeHtml(subPref)})</small>` : ""}</span>
          <span style="font-size:11px;font-weight:800;">${isSel ? (en ? "✓ Added" : "✓ 追加済") : (en ? "+ Add" : "+ 追加")}</span>
        </button>
      `;
    }).join("");
  }

  function renderWizardBody() {
    const popularWrap = document.getElementById("newTripCityChips");
    const searchPane = document.getElementById("wizardSearchPane");
    const mapPane = document.getElementById("wizardMapPane");
    if (popularWrap) popularWrap.style.display = _wizardMode === "popular" ? "flex" : "none";
    if (searchPane) searchPane.style.display = _wizardMode === "search" ? "block" : "none";
    if (mapPane) mapPane.style.display = _wizardMode === "map" ? "block" : "none";

    const backdrop = document.getElementById("newTripModalBackdrop");
    const modalCard = backdrop && backdrop.querySelector ? backdrop.querySelector(".modal-card") : null;
    if (modalCard && modalCard.classList) {
      modalCard.classList.toggle("wizard-map-expanded", _wizardMode === "map");
    }

    ["popular", "search", "map"].forEach(m => {
      const btn = document.getElementById(`btnWizMode_${m}`);
      if (btn && btn.classList) btn.classList.toggle("active", _wizardMode === m);
    });

    syncPopularChipsVisual();
    renderSelectedBar();
    if (_wizardMode === "search") renderSearchPanel();
    if (_wizardMode === "map" && window._wizardMap) window._wizardMap.renderMapPickerPanel();
  }

  window.setWizardPickerMode = function(mode) {
    _wizardMode = (mode === "search" || mode === "map") ? mode : "popular";
    renderWizardBody();
    if (_wizardMode === "search") {
      const inp = document.getElementById("wizardPlaceSearchInput");
      if (inp && typeof inp.focus === "function") inp.focus();
    }
  };

  window.wizardOnDaysInput = function() {
    renderSelectedBar();
  };

  window.wizardClampDaysInput = function(el) {
    if (!el) return;
    const parsed = parseInt(el.value, 10);
    const clamped = isNaN(parsed) ? 7 : Math.max(1, Math.min(60, parsed));
    el.value = String(clamped);
    renderSelectedBar();
  };

  const _debouncedRenderSearchPanel = typeof window.debounce === "function"
    ? window.debounce(() => renderSearchPanel(), 100)
    : () => renderSearchPanel();

  window.wizardOnSearchInput = function(val) {
    _wizardSearchQuery = String(val || "");
    _debouncedRenderSearchPanel();
  };

  window.wizardSearchQuickAdd = function() {
    const q = String(_wizardSearchQuery || "").trim();
    if (!q) return;
    const en = window.isEn();
    const dis = typeof window.disambiguateLocationInput === "function" ? window.disambiguateLocationInput(q, !en) : null;
    if (dis && dis.stop) {
      window.wizardTogglePlaceId(dis.stop.id, true);
      if (dis.corrected) {
        window.showToast(en
          ? `📍 Auto-selected "${dis.text}" (use Search results to pick other prefectures)`
          : `📍 「${dis.text}」を追加しました（同名自治体は候補一覧から選択可）`);
      }
      return;
    }
    const hits = typeof window.searchAllJapanPlaces === "function" ? window.searchAllJapanPlaces(q, 1) : [];
    if (hits[0]) window.wizardTogglePlaceId(hits[0].id, true);
  };

  window.wizardTogglePlaceId = function(placeId, forceAddOnly) {
    if (!placeId) return;
    if (window._wizardMap) window._wizardMap.syncViewBoxFromSvg();
    const id = String(placeId);
    let item = null;
    if (id.startsWith("pref_")) {
      const prefId = id.slice(5);
      const p = window.getPrefectureById ? window.getPrefectureById(prefId) : null;
      if (p) {
        const icon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon(prefId) : "📍";
        item = makeSelectionItem(p.nameEn, icon, p.nameEn, p.nameJa, prefId);
      }
    } else if (typeof window.getCityStopByGeoId === "function") {
      const s = window.getCityStopByGeoId(id);
      if (s) {
        const icon = typeof window.getJapanPlaceIcon === "function" ? window.getJapanPlaceIcon(s) : "📍";
        item = makeSelectionItem(s.nameEn, icon, s.nameEn, s.nameJa, s.prefId);
      }
    }
    if (!item) item = resolveKeyToItem(id);

    const existingIdx = _wizardSelected.findIndex(x => x.key.toLowerCase() === item.key.toLowerCase());
    if (existingIdx >= 0) {
      if (!forceAddOnly) _wizardSelected.splice(existingIdx, 1);
    } else {
      _wizardSelected.push(item);
    }
    renderWizardBody();
  };

  window.reorderWizardSelection = function(fromIdx, toIdx) {
    const f = Number(fromIdx);
    const t = Number(toIdx);
    if (!Number.isInteger(f) || !Number.isInteger(t)) return false;
    if (f < 0 || f >= _wizardSelected.length || t < 0 || t >= _wizardSelected.length || f === t) return false;
    const [moved] = _wizardSelected.splice(f, 1);
    _wizardSelected.splice(t, 0, moved);
    renderWizardBody();
    return true;
  };

  window.handleWizardChipDragStart = function(idx, evt) {
    _wizardDragIdx = idx;
    if (evt && evt.dataTransfer) {
      evt.dataTransfer.effectAllowed = "move";
      try {
        evt.dataTransfer.setData("text/plain", String(idx));
      } catch (err) {
        console.warn("[JP Trip Planner] Drag dataTransfer error:", err);
      }
    }
    if (evt && evt.currentTarget && evt.currentTarget.classList) {
      evt.currentTarget.classList.add("is-dragging");
    }
  };

  window.handleWizardChipDragOver = function(idx, evt) {
    if (evt) {
      evt.preventDefault();
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
      if (evt.currentTarget && evt.currentTarget.classList && _wizardDragIdx !== idx) {
        evt.currentTarget.classList.add("drag-over-wiz");
      }
    }
  };

  window.handleWizardChipDragLeave = function(evt) {
    if (evt && evt.currentTarget && evt.currentTarget.classList) {
      evt.currentTarget.classList.remove("drag-over-wiz");
    }
  };

  window.handleWizardChipDrop = function(targetIdx, evt) {
    if (evt) {
      evt.preventDefault();
      evt.stopPropagation();
      if (evt.currentTarget && evt.currentTarget.classList) {
        evt.currentTarget.classList.remove("drag-over-wiz");
      }
    }
    let fromIdx = _wizardDragIdx;
    if ((fromIdx === null || fromIdx === undefined) && evt && evt.dataTransfer) {
      const raw = evt.dataTransfer.getData("text/plain");
      if (raw !== "" && !isNaN(Number(raw))) fromIdx = Number(raw);
    }
    _wizardDragIdx = null;
    if (fromIdx !== null && fromIdx !== undefined && fromIdx !== targetIdx) {
      window.reorderWizardSelection(fromIdx, targetIdx);
    }
  };

  window.handleWizardChipDragEnd = function() {
    _wizardDragIdx = null;
    if (typeof document !== "undefined" && document.querySelectorAll) {
      document.querySelectorAll(".wizard-route-chip.is-dragging, .wizard-route-chip.drag-over-wiz").forEach(el => {
        el.classList.remove("is-dragging", "drag-over-wiz");
      });
    }
  };

  window.removeWizardSelectionAt = function(idx) {
    if (idx >= 0 && idx < _wizardSelected.length) {
      _wizardSelected.splice(idx, 1);
      renderWizardBody();
    }
  };

  window.clearWizardSelection = function() {
    _wizardSelected = [];
    renderWizardBody();
  };

  window.renderNewTripWizardChips = function(defaultCities) {
    const list = Array.isArray(defaultCities) ? defaultCities : [];
    _wizardSelected = list.map(resolveKeyToItem);
    renderWizardBody();
  };

  window.toggleWizardCityChip = function(btn) {
    if (!btn || !btn.classList) return;
    const cityKey = btn.dataset && btn.dataset.city;
    if (cityKey) {
      const idx = _wizardSelected.findIndex(x => x.key.toLowerCase() === cityKey.toLowerCase());
      if (idx >= 0) {
        _wizardSelected.splice(idx, 1);
      } else {
        _wizardSelected.push(resolveKeyToItem(cityKey));
      }
      renderWizardBody();
    } else {
      btn.classList.toggle("active");
    }
  };

  window.openNewTripModal = function() {
    const nameEl = document.getElementById("newTripTitleInput");
    const startEl = document.getElementById("newTripStartInput");
    const daysEl = document.getElementById("newTripDaysInput");
    const costSel = document.getElementById("newTripCostMode");
    const emptyChk = document.getElementById("newTripEmptySlots");
    const searchEl = document.getElementById("wizardPlaceSearchInput");

    if (nameEl) nameEl.value = "";
    if (startEl) startEl.value = "";
    document.getElementById("wizardExtras").open = false;
    document.getElementById("newTripParty").value = state.paxCount || 1;
    const currency = document.getElementById("newTripCurrency");
    currency.innerHTML = document.getElementById("currencyCodeSelect").innerHTML;
    currency.value = state.currencyCode;
    if (daysEl) daysEl.value = "7";
    if (costSel) costSel.value = "blank";
    if (emptyChk) emptyChk.checked = true;
    if (searchEl) searchEl.value = "";

    _wizardMode = "popular";
    _wizardSearchQuery = "";
    if (window._wizardMap) window._wizardMap.resetMapState();
    window.renderNewTripWizardChips([]);

    const modal = document.getElementById("newTripModalBackdrop");
    if (modal && modal.classList) modal.classList.add("open");
  };

  window.submitNewBlankTrip = function() {
    const en = window.isEn();
    const nameEl = document.getElementById("newTripTitleInput");
    const startEl = document.getElementById("newTripStartInput");
    const daysEl = document.getElementById("newTripDaysInput");
    const costSel = document.getElementById("newTripCostMode");
    const emptyChk = document.getElementById("newTripEmptySlots");
    const chipWrap = document.getElementById("newTripCityChips");

    const cleanDesc = window.sanitizeTripDescriptor(nameEl ? nameEl.value : "") || (en ? "Custom Japan Itinerary" : "カスタム日本旅行プラン");
    const startDate = startEl ? startEl.value : "";
    const daysCount = Math.max(1, Math.min(60, parseInt(daysEl ? daysEl.value : "7", 10) || 7));
    const costMode = costSel ? costSel.value : "blank";
    const emptySlots = emptyChk ? !!emptyChk.checked : true;

    let domPopularCities = [];
    if (chipWrap && typeof chipWrap.querySelectorAll === "function") {
      chipWrap.querySelectorAll(".wizard-city-chip.active").forEach(b => {
        if (b && b.dataset && b.dataset.city) domPopularCities.push(b.dataset.city);
      });
    }

    // Compare sorted sets so dragging selected route chips into a custom order is never overwritten by DOM chip order
    const domSetKey = domPopularCities.slice().sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())).join("\x01").toLowerCase();
    const lastSetKey = _wizardLastPopularKeys.slice().sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())).join("\x01").toLowerCase();
    const domChanged = domSetKey !== lastSetKey;

    let cities = [];
    if (domChanged && domPopularCities.length > 0) {
      cities = domPopularCities.slice();
    } else if (_wizardSelected.length > 0) {
      cities = _wizardSelected.map(x => x.key);
    } else if (domPopularCities.length > 0) {
      cities = domPopularCities.slice();
    }
    if (!cities.length && (costMode === "estimate" || !emptySlots)) cities = ["Tokyo"];

    if (cities.length > daysCount) {
      window.showToast(en ? "Choose at least one day per stop or remove a stop." : "立ち寄り先の数以上の日数を指定してください。");
      return;
    }
    _wizardSelected = [];
    _wizardLastPopularKeys = [];

    window.pushUndoSnapshot("Create new blank trip");
    const payload = window.buildBlankTripPayload({
      titleEn: cleanDesc,
      titleJa: cleanDesc,
      startDate,
      daysCount,
      cities,
      costMode,
      emptySlots
    });

    state.activePreset = "__draft__";
    window.resetTransientViewState(state);
    window.clearItinerarySearch();
    state.cleanBlank = costMode !== "estimate";
    state.emptySlots = emptySlots;
    state.startDate = payload.startDate;
    state.endDate = payload.endDate;
    state.customTitleEn = payload.titleEn;
    state.customTitleJa = payload.titleJa;
    state.customSubtitleEn = payload.subtitleEn;
    state.customSubtitleJa = payload.subtitleJa;
    state.selectedPassId = "none";
    state.passStartDay = 1;
    state.dataEn = payload.dataEn;
    state.dataJa = payload.dataJa;
    state.shoppingList = [];
    state.paxCount = Math.min(99, Math.max(1, parseInt(document.getElementById("newTripParty").value, 10) || state.paxCount || 1));
    const currency = document.getElementById("newTripCurrency").value;
    if (currency !== state.currencyCode && Object.hasOwn(window.CURRENCY_META, currency)) window.updateCurrencyCode(currency);
    state.scheduleViewMode = "day";
    state.selectedScheduleDay = 1;

    if (!emptySlots && typeof window.ensureAllDaysHaveTimeSlots === "function") {
      window.ensureAllDaysHaveTimeSlots();
    }
    window.closeAllModals();
    window.applySeasonThemeFromStartDate();
    window.switchTab("itinerary", null, { skipSave: true });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? `Created ${daysCount}-day trip${cities.length ? " · " + cities.join(" → ") : ""}`
      : `➕ 新規${daysCount}日間プランを作成しました（各カード編集後に保存できます）`);
  };
})();
