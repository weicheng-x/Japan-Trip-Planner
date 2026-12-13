// Preset Management, New Trip Wizard Submit, Overwrite/New Guards, Share/Export (.jptrip.json) & PDF Print

window.closeAllModals = function() {
  ["confirmModalBackdrop", "savePresetModalBackdrop", "newTripModalBackdrop", "shareExportModalBackdrop", "planDetailModalBackdrop"].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.classList) el.classList.remove("open");
  });
};

if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") window.closeAllModals();
  });
}

window.populatePresetSelectDropdown = function() {
  const sel = document.getElementById("tripPresetSelect");
  if (!sel) return;
  const en = window.isEn();
  const curVal = state.activePreset || "tohoku22";
  let html = "";

  if (curVal === "__draft__") {
    html += `<option value="__draft__">${window.escapeHtml(en ? "📝 Unsaved Custom Draft (Click Save)" : "📝 未保存の新規プラン（保存してください）")}</option>`;
  }

  html += window.PRESET_CATALOG_META.map(p =>
    `<option value="${window.escapeAttr(p.id)}">${window.escapeHtml(en ? p.labelEn : p.labelJa)}</option>`
  ).join("");

  if (Array.isArray(state.savedCustomPresets) && state.savedCustomPresets.length > 0) {
    html += `<optgroup label="${window.escapeAttr(en ? "★ Saved User Presets" : "★ 保存済みカスタムプリセット")}">` +
      state.savedCustomPresets.map(cp => {
        const actualDays = (cp.dataEn && Array.isArray(cp.dataEn.days) && cp.dataEn.days.length) || 1;
        const rawName = en
          ? (String(cp.customTitleEn || "").trim() || window.sanitizeTripDescriptor(cp.labelEn || ""))
          : (String(cp.customTitleJa || "").trim() || window.sanitizeTripDescriptor(cp.labelJa || ""));
        const dispLabel = typeof window.formatPresetLabel === "function"
          ? window.formatPresetLabel(rawName, cp.startDate || "", actualDays, !en)
          : (en ? cp.labelEn : cp.labelJa);
        return `<option value="${window.escapeAttr(cp.id)}">${window.escapeHtml(dispLabel)}</option>`;
      }).join("") +
      `</optgroup>`;
  }
  const delBtn = document.getElementById("btnDeleteCustomPreset");
  const delVis = String(curVal).startsWith("userpreset_") ? "inline-flex" : "none";
  if (sel._lastHtml !== html) {
    sel.innerHTML = html;
    sel._lastHtml = html;
  }
  if (sel.value !== curVal) sel.value = curVal;

  if (delBtn && delBtn.style.display !== delVis) {
    delBtn.style.display = delVis;
  }
};

function buildSnapshotFromActiveState(descEn, descJa, existingId) {
  const en = window.isEn();
  const daysLen = (state.dataEn && state.dataEn.days ? state.dataEn.days.length : 1) || 1;
  const cleanEn = String(descEn || state.customTitleEn || "Custom Japan Route").trim() || "Custom Japan Route";
  const cleanJa = String(descJa || state.customTitleJa || cleanEn || "マイカスタム旅程").trim() || "マイカスタム旅程";
  const labelEn = window.formatPresetLabel(cleanEn, state.startDate || "", daysLen, false);
  const labelJa = window.formatPresetLabel(cleanJa, state.startDate || "", daysLen, true);
  return {
    id: existingId || (typeof window.makeUid === "function" ? window.makeUid("userpreset") : ("userpreset_" + Date.now() + "_" + Math.floor(Math.random() * 1000))),
    labelEn,
    labelJa,
    startDate: state.startDate || "",
    endDate: state.endDate || "",
    customTitleEn: cleanEn,
    customTitleJa: cleanJa,
    customSubtitleEn: state.customSubtitleEn || "",
    customSubtitleJa: state.customSubtitleJa || "",
    currencyCode: state.currencyCode || "SGD",
    fxRate: state.fxRate !== undefined ? Number(state.fxRate) : 122,
    paxCount: parseInt(state.paxCount, 10) || 1,
    budgetMode: state.budgetMode || "group",
    shareHotelRoom: typeof state.shareHotelRoom === "boolean" ? state.shareHotelRoom : true,
    budgetTargetJpy: Number(state.budgetTargetJpy) || 0,
    taxFreeEnabled: !!state.taxFreeEnabled,
    selectedPassId: state.selectedPassId || "none",
    passStartDay: state.passStartDay || 1,
    customPassPrice: state.customPassPrice != null ? state.customPassPrice : null,
    syncedLocalTransit: !!state.syncedLocalTransit,
    syncedRailPassCost: Number(state.syncedRailPassCost) || 0,
    syncedRailPassNameEn: state.syncedRailPassNameEn || null,
    syncedRailPassNameJa: state.syncedRailPassNameJa || null,
    customMapLocations: Array.isArray(state.customMapLocations) ? state.customMapLocations.slice() : [],
    mapScopeMode: state.mapScopeMode || "schedule",
    prepDone: window.deepCloneData(state.prepDone || {}),
    dataEn: window.deepCloneData(state.dataEn),
    dataJa: window.deepCloneData(state.dataJa),
    shoppingList: window.deepCloneData(state.shoppingList || []),
    updatedAt: new Date().toISOString(),
    _activeLangHint: en ? "en" : "ja"
  };
}

const _savedFingerprintCache = typeof WeakMap === "function" ? new WeakMap() : null;
let _dirtyCheckCache = null;
let _activeFpCache = { rev: -1, fp: "" };

function buildRawPresetFingerprint(obj) {
  return JSON.stringify({
    startDate: obj.startDate || "",
    endDate: obj.endDate || "",
    currencyCode: obj.currencyCode || "SGD",
    fxRate: Number(obj.fxRate) || 122,
    paxCount: parseInt(obj.paxCount, 10) || 1,
    budgetMode: obj.budgetMode || "group",
    shareHotelRoom: !!obj.shareHotelRoom,
    budgetTargetJpy: Number(obj.budgetTargetJpy) || 0,
    taxFreeEnabled: !!obj.taxFreeEnabled,
    selectedPassId: obj.selectedPassId || "none",
    passStartDay: parseInt(obj.passStartDay, 10) || 1,
    customPassPrice: obj.customPassPrice != null ? Number(obj.customPassPrice) : null,
    syncedLocalTransit: !!obj.syncedLocalTransit,
    syncedRailPassCost: Number(obj.syncedRailPassCost) || 0,
    customSubtitleEn: obj.customSubtitleEn || "",
    customSubtitleJa: obj.customSubtitleJa || "",
    dataEn: obj.dataEn,
    dataJa: obj.dataJa,
    shoppingList: obj.shoppingList || []
  });
}

function computePresetFingerprint(obj) {
  if (!obj) return "";
  const isSavedObj = _savedFingerprintCache && obj.id && String(obj.id).startsWith("userpreset_") && typeof obj.updatedAt === "string";
  if (isSavedObj) {
    const cached = _savedFingerprintCache.get(obj);
    if (cached && cached.updatedAt === obj.updatedAt) return cached.fp;
    const fp = buildRawPresetFingerprint(obj);
    _savedFingerprintCache.set(obj, { updatedAt: obj.updatedAt, fp });
    return fp;
  }
  if (obj === window.state) {
    const rev = Number(obj._rev) || 0;
    if (_activeFpCache.rev === rev && _activeFpCache.fp) return _activeFpCache.fp;
    const fp = buildRawPresetFingerprint(obj);
    _activeFpCache = { rev, fp };
    return fp;
  }
  return buildRawPresetFingerprint(obj);
}

window.isActiveTripDirty = function() {
  if (!state || !state.dataEn) return false;
  const activeId = String(state.activePreset || "");
  if (activeId === "__draft__") return true;
  if (!activeId.startsWith("userpreset_")) return false;
  const saved = (state.savedCustomPresets || []).find(p => p.id === activeId);
  if (!saved) return true;

  const daysLen = Array.isArray(state.dataEn.days) ? state.dataEn.days.length : 0;
  const cacheKey = `${state._rev || 0}|${activeId}|${saved.updatedAt || ""}|${state.customTitleEn || ""}|${state.customTitleJa || ""}|${daysLen}`;
  if (_dirtyCheckCache && _dirtyCheckCache.key === cacheKey) {
    return _dirtyCheckCache.dirty;
  }

  let dirty = false;
  if (computePresetFingerprint(saved) !== computePresetFingerprint(state)) {
    dirty = true;
  } else {
    const curEn = String(state.customTitleEn || "").trim();
    const curJa = String(state.customTitleJa || "").trim();
    const savEn = String(saved.customTitleEn || window.sanitizeTripDescriptor(saved.labelEn || "")).trim();
    const savJa = String(saved.customTitleJa || window.sanitizeTripDescriptor(saved.labelJa || "")).trim();
    dirty = (curEn !== savEn) || (curJa !== savJa);
  }
  _dirtyCheckCache = { key: cacheKey, dirty };
  return dirty;
};

window.resolveSavePresetContext = function(rawInput) {
  const en = window.isEn();
  const list = Array.isArray(state.savedCustomPresets) ? state.savedCustomPresets : [];
  const typedClean = String(
    rawInput !== undefined ? rawInput : (en ? state.customTitleEn : state.customTitleJa) || ""
  ).trim();
  const daysLen = (state.dataEn && state.dataEn.days ? state.dataEn.days.length : 1) || 1;
  const effectiveClean = typedClean || (en ? "Custom Japan Route" : "マイカスタム旅程");
  const formattedPreview = window.formatPresetLabel(effectiveClean, state.startDate || "", daysLen, !en);

  const activeSaved = String(state.activePreset || "").startsWith("userpreset_")
    ? list.find(p => p.id === state.activePreset) || null
    : null;

  const matchingByName = list.find(p => {
    const descEn = String(p.customTitleEn || window.sanitizeTripDescriptor(p.labelEn || "")).trim();
    const descJa = String(p.customTitleJa || window.sanitizeTripDescriptor(p.labelJa || "")).trim();
    return (descEn && descEn.toLowerCase() === effectiveClean.toLowerCase()) ||
           (descJa && descJa.toLowerCase() === effectiveClean.toLowerCase());
  }) || null;

  const overwriteTarget = activeSaved || matchingByName;
  const unchanged = !!(overwriteTarget && computePresetFingerprint(overwriteTarget) === computePresetFingerprint(state));

  return { effectiveClean, formattedPreview, activeSaved, matchingByName, overwriteTarget, unchanged };
};

window.updateSavePresetModalPreview = function(noticeErrorText) {
  const en = window.isEn();
  const inp = document.getElementById("savePresetNameInput");
  const prevEl = document.getElementById("savePresetPreviewVal");
  const noticeEl = document.getElementById("savePresetStatusNotice");
  const btnOver = document.getElementById("btnModalOverwritePreset");
  const btnNew = document.getElementById("btnModalSaveAsNewPreset");

  const ctx = window.resolveSavePresetContext(inp ? inp.value : undefined);
  if (prevEl) prevEl.textContent = ctx.formattedPreview;

  const spDesc = document.getElementById("savePresetModalDesc");
  if (spDesc) {
    spDesc.textContent = ctx.overwriteTarget
      ? (en
        ? "Choose whether to overwrite your existing saved preset or create a separate new preset (Season & Day count tags are added automatically)."
        : "既存の保存済みプリセットを上書き更新するか、別名の新規プリセットとして保存するかを選択できます（季節と日数は自動付与されます）。")
      : (en
        ? "Save this itinerary as a reusable custom preset (Season & Day count tags are added automatically)."
        : "現在の旅程をカスタムプリセットとして保存します（季節と日数は自動付与されます）。");
  }

  if (btnOver && btnNew) {
    if (ctx.overwriteTarget) {
      const targetName = en ? ctx.overwriteTarget.labelEn : ctx.overwriteTarget.labelJa;
      const shortTarget = targetName.length > 42 ? (targetName.slice(0, 40) + "…") : targetName;
      btnOver.style.display = "inline-flex";
      btnOver.textContent = en ? `Overwrite "${shortTarget}"` : `「${shortTarget}」を上書き保存`;
      btnOver.className = "btn btn-primary";
      btnNew.className = "btn";
    } else {
      btnOver.style.display = "none";
      btnNew.className = "btn btn-primary";
    }
  }

  if (noticeEl) {
    if (noticeErrorText) {
      noticeEl.className = "preset-notice-box error";
      noticeEl.textContent = noticeErrorText;
      noticeEl.style.display = "block";
    } else if (ctx.unchanged) {
      noticeEl.className = "preset-notice-box";
      noticeEl.textContent = en
        ? "ℹ️ No edits since your last save. Choose Overwrite to update in place (no duplicate), or change the description and click Save as New."
        : "ℹ️ 前回保存時から内容の変更はありません。重複を作らない場合は「上書き保存」、別案を作る場合は名前を変えて「新規保存」を選んでください。";
      noticeEl.style.display = "block";
    } else if (ctx.overwriteTarget && !ctx.activeSaved) {
      noticeEl.className = "preset-notice-box";
      noticeEl.textContent = en
        ? "ℹ️ A saved preset with this name already exists. Overwrite it cleanly or edit the name for a new copy."
        : "ℹ️ 同じ名前の保存済みプリセットが存在します。上書き保存するか、別名を入力して新規保存してください。";
      noticeEl.style.display = "block";
    } else {
      noticeEl.style.display = "none";
    }
  }
  return ctx;
};

window.openSavePresetModal = function() {
  const en = window.isEn();
  const inp = document.getElementById("savePresetNameInput");
  const curDesc = String((en ? state.customTitleEn : state.customTitleJa) || "").trim();
  if (inp) inp.value = curDesc;
  window.updateSavePresetModalPreview();
  const modal = document.getElementById("savePresetModalBackdrop");
  if (modal && modal.classList) modal.classList.add("open");
};

window.confirmOverwritePreset = function() {
  const en = window.isEn();
  const inp = document.getElementById("savePresetNameInput");
  const ctx = window.resolveSavePresetContext(inp ? inp.value : undefined);
  const target = ctx.overwriteTarget;
  if (!target) {
    return window.confirmSaveAsNewPreset();
  }

  const nextEn = en ? ctx.effectiveClean : (String(target.customTitleEn || "").trim() || ctx.effectiveClean);
  const nextJa = !en ? ctx.effectiveClean : (String(target.customTitleJa || "").trim() || ctx.effectiveClean);
  const updated = buildSnapshotFromActiveState(nextEn, nextJa, target.id);
  const idx = state.savedCustomPresets.findIndex(p => p.id === target.id);
  if (idx >= 0) state.savedCustomPresets[idx] = updated;
  else state.savedCustomPresets.push(updated);

  state.activePreset = target.id;
  state.customTitleEn = updated.customTitleEn;
  state.customTitleJa = updated.customTitleJa;
  window.closeAllModals();
  window.saveState({ immediate: true, syncPresets: true });
  window.refreshActiveViews();
  window.showToast(en ? `💾 Updated preset "${updated.labelEn}" (no duplicate created)` : `💾 プリセット「${updated.labelJa}」を上書き保存しました`);
  return updated;
};

window.confirmSaveAsNewPreset = function() {
  const en = window.isEn();
  const inp = document.getElementById("savePresetNameInput");
  const ctx = window.resolveSavePresetContext(inp ? inp.value : undefined);

  if (ctx.matchingByName) {
    const err = en
      ? "⚠️ A saved preset with that exact description already exists. Enter a different name for a new copy, or click Overwrite."
      : "⚠️ 同じ名前のプリセットがすでに存在します。新規保存するには別の名前を入力するか、「上書き保存」を選んでください。";
    window.updateSavePresetModalPreview(err);
    if (inp && typeof inp.focus === "function") inp.focus();
    return null;
  }

  if (!Array.isArray(state.savedCustomPresets)) state.savedCustomPresets = [];
  const nextEn = ctx.effectiveClean;
  const nextJa = !en ? ctx.effectiveClean : (ctx.effectiveClean === String(state.customTitleEn || "").trim() ? (String(state.customTitleJa || "").trim() || ctx.effectiveClean) : ctx.effectiveClean);
  const created = buildSnapshotFromActiveState(nextEn, nextJa, null);
  state.savedCustomPresets.push(created);

  state.activePreset = created.id;
  state.customTitleEn = created.customTitleEn;
  state.customTitleJa = created.customTitleJa;
  window.closeAllModals();
  window.saveState({ immediate: true, syncPresets: true });
  window.refreshActiveViews();
  window.showToast(en ? `💾 Saved new preset: "${created.labelEn}"!` : `💾 新規プリセット「${created.labelJa}」を保存しました！`);
  return created;
};

window.openShareExportModal = function() {
  const modal = document.getElementById("shareExportModalBackdrop");
  if (modal && modal.classList) modal.classList.add("open");
};

window.confirmDeleteCustomPreset = function() {
  const id = state.activePreset;
  if (!String(id).startsWith("userpreset_")) return;
  const en = window.isEn();
  const cp = (state.savedCustomPresets || []).find(p => p.id === id);
  const name = cp ? (en ? cp.labelEn : cp.labelJa) : id;
  window.showConfirmModal(
    en ? "Delete Custom Preset?" : "カスタムプリセットを削除しますか？",
    en ? `Remove saved preset "${name}" permanently?` : `保存済みプリセット「${name}」を削除しますか？`,
    function() {
      state.savedCustomPresets = (state.savedCustomPresets || []).filter(p => p.id !== id);
      window.loadTripPreset("tohoku22", { silent: true, force: true });
      window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
      window.showToast(en ? "🗑️ Deleted custom preset" : "🗑️ カスタムプリセットを削除しました");
    },
    en ? "Delete" : "削除"
  );
};

window.loadTripPreset = function(presetKey, opts) {
  if (presetKey === "__draft__") return;
  const options = opts || {};

  if (state.activePreset === "__draft__" && presetKey !== "__draft__" && !options.force && !options.silent && typeof document !== "undefined") {
    const sel = document.getElementById("tripPresetSelect");
    if (sel) sel.value = "__draft__";
    const en = window.isEn();
    window.showConfirmModal(
      en ? "Leave Unsaved Draft?" : "未保存の新規プランを切り替えますか？",
      en
        ? "Switching presets replaces your current unsaved draft (you can Save first or Undo afterward)."
        : "プリセットを切り替えると現在の未保存プランが置き換わります（先に保存するか、後から元に戻すことも可能です）。",
      function() {
        window.loadTripPreset(presetKey, Object.assign({}, options, { force: true }));
      },
      en ? "Switch Preset" : "切り替える"
    );
    return;
  }

  if (!options.skipUndo && state.dataEn) {
    window.pushUndoSnapshot("Switch preset");
  }

  state.activePreset = presetKey;
  window.resetTransientViewState(state);

  if (presetKey && presetKey.startsWith("userpreset_") && Array.isArray(state.savedCustomPresets)) {
    const found = state.savedCustomPresets.find(p => p.id === presetKey);
    if (found) {
      state.startDate = found.startDate;
      state.endDate = found.endDate;
      state.customTitleEn = window.sanitizeTripDescriptor(found.customTitleEn || found.labelEn);
      state.customTitleJa = window.sanitizeTripDescriptor(found.customTitleJa || found.labelJa);
      state.customSubtitleEn = found.customSubtitleEn;
      state.customSubtitleJa = found.customSubtitleJa;
      if (found.currencyCode) state.currencyCode = found.currencyCode;
      if (found.fxRate !== undefined) state.fxRate = found.fxRate;
      if (found.paxCount !== undefined) state.paxCount = found.paxCount;
      if (found.budgetMode) state.budgetMode = found.budgetMode;
      if (typeof found.shareHotelRoom === "boolean") state.shareHotelRoom = found.shareHotelRoom;
      if (found.budgetTargetJpy !== undefined) state.budgetTargetJpy = found.budgetTargetJpy;
      if (typeof found.taxFreeEnabled === "boolean") state.taxFreeEnabled = found.taxFreeEnabled;
      state.selectedPassId = found.selectedPassId || "none";
      state.passStartDay = found.passStartDay || 1;
      state.customPassPrice = found.customPassPrice != null ? found.customPassPrice : null;
      state.syncedLocalTransit = !!found.syncedLocalTransit;
      state.syncedRailPassCost = Math.max(0, Math.round(Number(found.syncedRailPassCost) || 0));
      state.syncedRailPassNameEn = found.syncedRailPassNameEn || null;
      state.syncedRailPassNameJa = found.syncedRailPassNameJa || null;
      if (Array.isArray(found.customMapLocations)) state.customMapLocations = found.customMapLocations.slice();
      if (found.mapScopeMode === "customOnly" || found.mapScopeMode === "schedule") state.mapScopeMode = found.mapScopeMode;
      state.prepDone = found.prepDone ? JSON.parse(JSON.stringify(found.prepDone)) : {};
      state.dataEn = typeof window.normalizeTripDataset === "function" ? window.normalizeTripDataset(found.dataEn) : JSON.parse(JSON.stringify(found.dataEn));
      state.dataJa = typeof window.normalizeTripDataset === "function" ? window.normalizeTripDataset(found.dataJa) : JSON.parse(JSON.stringify(found.dataJa));
      state.shoppingList = JSON.parse(JSON.stringify(found.shoppingList || []));
      if (typeof window.ensureAllDaysHaveTimeSlots === "function") {
        window.ensureAllDaysHaveTimeSlots();
      }
      window.applySeasonThemeFromStartDate();
      window.saveState();
      if (!options.silent) {
        window.refreshActiveViews();
        window.showToast(window.isEn() ? `🗾 Loaded saved preset: ${found.labelEn}` : `🗾 プリセット「${found.labelJa}」を読み込みました`);
      }
      return;
    }
  }

  const payload = window.getPresetPayload(presetKey);
  state.startDate = payload.startDate;
  state.endDate = payload.endDate;
  state.customTitleEn = window.sanitizeTripDescriptor(payload.titleEn);
  state.customTitleJa = window.sanitizeTripDescriptor(payload.titleJa);
  state.customSubtitleEn = payload.subtitleEn;
  state.customSubtitleJa = payload.subtitleJa;
  state.selectedPassId = payload.selectedPassId || "none";
  state.passStartDay = payload.passStartDay || 1;
  state.dataEn = typeof window.normalizeTripDataset === "function" ? window.normalizeTripDataset(payload.dataEn) : payload.dataEn;
  state.dataJa = typeof window.normalizeTripDataset === "function" ? window.normalizeTripDataset(payload.dataJa) : payload.dataJa;

  if (typeof window.ensureAllDaysHaveTimeSlots === "function") {
    window.ensureAllDaysHaveTimeSlots();
  }
  window.applySeasonThemeFromStartDate();
  window.saveState();
  if (!options.silent) {
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗾 Loaded preset & updated Map, Season, Passes & Guides!" : "🗾 プリセットを読み込み、地図・季節背景・パス・ガイドを更新しました！");
  }
};

window.confirmResetDefaultData = function() {
  const en = window.isEn();
  window.showConfirmModal(
    en ? "Reset All Planner Data?" : "初期データにリセットしますか？",
    en
      ? "This resets the active trip, budget edits, shopping list, and currency back to the default Tohoku 22-day plan (saved custom presets are preserved)."
      : "現在の旅程・予算編集・買い物リスト・通貨設定を初期の東北22日間プランに戻します（保存済みカスタムプリセットは保持されます）。",
    function() {
      window.pushUndoSnapshot("Reset");
      state.fxRate = 122;
      state.currencyCode = "SGD";
      state.paxCount = 1;
      state.budgetMode = "group";
      state.shareHotelRoom = true;
      state.budgetTargetJpy = 0;
      state.taxFreeEnabled = false;
      state.shoppingList = [];
      window.ensureSeededUserPresets();
      window.loadTripPreset("tohoku22", { skipUndo: true, force: true });
      window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
      window.showToast(en ? "↺ Reset planner to default values" : "↺ 初期データにリセットしました");
    },
    en ? "Reset" : "リセット"
  );
};

window.buildSnapshotFromActiveState = buildSnapshotFromActiveState;
