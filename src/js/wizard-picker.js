// New Trip Wizard Destination Picker: Popular Chips, All-Japan Search, Drag-Reorder & Submission

(function() {
  let _wizardMode = "popular";
  let _wizardSelected = [];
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

  const wizardDays = () => Math.max(1, Math.min(60, parseInt(document.getElementById("newTripDaysInput").value, 10) || 7));
  function routeDays(total) {
    return window.tripDraft.fitDays(total,_wizardSelected.map(s=>s.days));
  }

  function renderSelectedBar() {
    const en = window.isEn();
    const t = (a,b) => en ? a : b;
    const start = document.getElementById("newTripStartInput").value;
    const total = wizardDays(), stops = _wizardSelected.length;
    const date = n => start ? window.tripTools.date(window.addDaysYmd(start,n-1).ymd, n) : `D${n}`;
    const range = (i,j) => i === j ? date(i) : `${date(i)} – ${date(j)}`;
    const status = document.getElementById("wizardRange");
    status.textContent = `${range(1,total)} · ${total - 1}${t(total === 2 ? " night" : " nights","泊")}`;
    const bar = document.getElementById("wizardSelectedBar");
    bar.hidden = !stops;
    if (!stops) return;
    const allocation = routeDays(total);
    const options = Array.from({length: total - stops + 1}, (_,i) => i+1);
    let cursor = 1;
    const rows = _wizardSelected.map((stop,i) => {
      const count = allocation[i];
      const label = window.escapeHtml(t(stop.regEn,stop.regJa));
      const span = count ? range(cursor, cursor+count-1) : "";
      cursor += count || 0;
      const button = (action,icon,title,disabled=false) =>
        `<button type="button" data-action="route-${action}" data-index="${i}" aria-label="${title} ${window.escapeAttr(t(stop.regEn,stop.regJa))}" title="${title}" ${disabled?"disabled":""}>${icon}</button>`;
      return `<div class="wizard-route-chip" draggable="true" data-wiz-idx="${i}"
        ondragstart="handleWizardChipDragStart(+this.dataset.wizIdx, event)" ondragover="handleWizardChipDragOver(+this.dataset.wizIdx, event)"
        ondragleave="handleWizardChipDragLeave(event)" ondrop="handleWizardChipDrop(+this.dataset.wizIdx, event)" ondragend="handleWizardChipDragEnd()">
        <div><strong>${i+1}. ${label}</strong><small>${span}</small></div>
        ${count ? `<select aria-label="${t("Days in","滞在日数")} ${window.escapeAttr(t(stop.regEn,stop.regJa))}" data-index="${i}" data-change-action="route-days" ${stops===1?"disabled":""}>
          ${options.map(n=>`<option value="${n}" ${n===count?"selected":""}>${n}${t(n===1?" day":" days","日")}</option>`).join("")}</select>` : ""}
        ${button("up","↑",t("Move up","上へ"),!i)}
        ${button("down","↓",t("Move down","下へ"),i===stops-1)}
        ${button("repeat",t("Revisit","再訪"),t("Add return visit to","再訪を追加"),stops>=total)}
        ${button("remove","×",t("Remove","削除"))}
      </div>`;
    }).join("");
    const hint = stops > total ? t("Increase trip length or remove a stop.","日数を増やすか訪問地を減らしてください。")
      : t("Adjust days per stop. The last day is departure.","各都市の日数を調整できます。最終日は出発日です。");
    bar.innerHTML = `<div class="route-allocation"><strong>${t("Your route","旅程")}</strong>
      <button type="button" onclick="clearWizardSelection()">${t("Clear","クリア")}</button></div>
      <p>${hint}</p>${rows}`;
  }

  window.registerDelegatedChange("route-days", el => {
    const days = window.tripDraft.moveDays(routeDays(wizardDays()), +el.dataset.index, +el.value);
    _wizardSelected.forEach((stop,i) => { stop.days = days[i]; });
    renderSelectedBar();
    document.querySelector(`#wizardSelectedBar select[data-index="${el.dataset.index}"]`)?.focus();
  });
  window.registerDelegatedClick("route-repeat", el => {
    _wizardSelected.push({..._wizardSelected[+el.dataset.index], days:undefined});
    renderWizardBody();
  });
  window.registerDelegatedClick("route-remove", el => window.removeWizardSelectionAt(+el.dataset.index));
  for (const [action,offset] of [["route-up",-1],["route-down",1]]) {
    window.registerDelegatedClick(action, el => {
      const i = Number(el.dataset.index);
      window.reorderWizardSelection(i,i+offset);
      document.querySelector(`#wizardSelectedBar select[data-index="${i+offset}"]`)?.focus();
    });
  }

  function syncPopularChipsVisual() {
    const wrap = document.getElementById("newTripCityChips");
    if (!wrap || !Array.isArray(window.WIZARD_CITIES)) return;
    const en = window.isEn();
    const selKeys = new Set(_wizardSelected.map(x => x.key.toLowerCase()));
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
    document.getElementById("newTripMode").value = "group";
    document.getElementById("newTripRoom").checked = true;
    document.getElementById("newTripRoomOption").hidden = true;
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
    window.showPlannerDialog(modal);
    nameEl?.focus?.();
  };

  window.confirmNewTrip = function() {
    if (!window.isActiveTripDirty()) return window.submitNewBlankTrip();
    const {t}=window.tripTools;
    window.showConfirmModal(t("Replace the current draft?","編集中の旅を切り替えますか？"),
      t("This trip will replace the edits on this device. Cancel to save them first, or use Undo after creating the trip.",
        "この端末で編集中の内容は新しい旅程に置き換わります。先に保存するにはキャンセルしてください。作成後は「元に戻す」も使用できます。"),
      window.submitNewBlankTrip,t("Create trip","旅程を作成"));
  };

  window.submitNewBlankTrip = function() {
    const en = window.isEn();
    const nameEl = document.getElementById("newTripTitleInput");
    const startEl = document.getElementById("newTripStartInput");
    const costSel = document.getElementById("newTripCostMode");
    const emptyChk = document.getElementById("newTripEmptySlots");

    const cleanDesc = window.sanitizeTripDescriptor(nameEl ? nameEl.value : "") || (en ? "Custom Japan Itinerary" : "カスタム日本旅行プラン");
    const startDate = startEl ? startEl.value : "";
    const daysCount = wizardDays();
    const costMode = costSel ? costSel.value : "blank";
    const emptySlots = emptyChk ? !!emptyChk.checked : true;

    let cities = _wizardSelected.map(x=>x.key);
    if (!cities.length && (costMode === "estimate" || !emptySlots)) cities = ["Tokyo"];

    if (cities.length > daysCount) {
      window.showToast(en ? "Choose at least one day per stop or remove a stop." : "立ち寄り先の数以上の日数を指定してください。");
      return;
    }
    const stopDays = routeDays(daysCount);
    _wizardSelected = [];

    window.pushUndoSnapshot("Create new blank trip");
    const payload = window.buildBlankTripPayload({
      titleEn: cleanDesc,
      titleJa: cleanDesc,
      startDate,
      daysCount,
      cities,
      stopDays,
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
    state.budgetMode = document.getElementById("newTripMode").value==="per_person" ? "per_person" : "group";
    state.shareHotelRoom = state.budgetMode==="group" || !!document.getElementById("newTripRoom").checked;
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
    window._dirtyTabs.delete("itinerary");
    window.switchTab("itinerary", null, { skipSave: true });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? `Created ${daysCount}-day trip`
      : `${daysCount}日間の旅程を作成しました`);
  };
})();
