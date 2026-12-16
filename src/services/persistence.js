let _desktopSaveTimer = null;
let _localSaveTimer = null;
let _pendingLocalSave = false;
let _pendingPresetsSync = false;
let _presetsStoredCount = -1;

window.bumpStateRev = function() {
  state._rev = (Number(state._rev) || 1) + 1;
  return state._rev;
};

function notifyStorageQuotaWarning(e) {
  const isQuota = e && (e.name === "QuotaExceededError" || e.code === 22 || e.code === 1014 || /quota/i.test(String(e.message || "")));
  if (isQuota && typeof window.showToast === "function" && !window._quotaWarned) {
    window._quotaWarned = true;
    window.showToast(window.isEn()
      ? "⚠️ Browser storage limit reached — export a backup or delete old saved presets."
      : "⚠️ ブラウザ保存容量の上限に達しました。バックアップを保存するか不要なプリセットを削除してください。");
  }
}

function writeStorageNow(syncPresets) {
  let presetsOk = false;
  const presetsArr = Array.isArray(state.savedCustomPresets) ? state.savedCustomPresets : [];
  const mustWritePresets = !!syncPresets || _presetsStoredCount !== presetsArr.length;

  if (mustWritePresets) {
    try {
      localStorage.setItem(window.PRESETS_STORAGE_KEY, JSON.stringify(presetsArr));
      _presetsStoredCount = presetsArr.length;
      presetsOk = true;
    } catch (e) {
      console.warn("[JP Trip Planner] Failed to save presets to localStorage:", e);
      notifyStorageQuotaWarning(e);
      _presetsStoredCount = -1;
      presetsOk = false;
    }
  } else {
    presetsOk = true;
  }

  try {
    if (presetsOk) {
      const primaryPayload = Object.assign({}, state);
      delete primaryPayload.savedCustomPresets;
      localStorage.setItem(window.STORAGE_KEY, JSON.stringify(primaryPayload));
    } else {
      localStorage.setItem(window.STORAGE_KEY, JSON.stringify(state));
    }
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to save state to localStorage:", e);
    notifyStorageQuotaWarning(e);
  }
}

function desktopError(error) {
  console.warn("[JP Trip Planner] Desktop save failed:", error);
  window.showToast(window.isEn() ? "Desktop save failed. Export a backup." : "保存に失敗しました。バックアップを作成してください。");
}

function writeDesktop(sync) {
  const api = window.jpDesktopAPI;
  if (!api) return;
  try {
    const check = result => { if (result?.ok === false) desktopError(result.error); };
    if (sync && api.saveStateSync) check(api.saveStateSync(state));
    else Promise.resolve(api.saveState(state)).then(check).catch(desktopError);
  } catch (error) { desktopError(error); }
}

window.flushPendingSave = function(localOnly = false) {
  if (!localOnly && _desktopSaveTimer !== null) {
    clearTimeout(_desktopSaveTimer);
    _desktopSaveTimer = null;
    writeDesktop(true);
  }
  if (_localSaveTimer !== null) {
    clearTimeout(_localSaveTimer);
    _localSaveTimer = null;
  }
  if (!_pendingLocalSave) return false;
  const syncPresets = _pendingPresetsSync;
  _pendingLocalSave = false;
  _pendingPresetsSync = false;
  writeStorageNow(syncPresets);
  return true;
};

window.saveState = function(opts) {
  const o = opts || {};
  if (!o.skipRevBump) {
    window.bumpStateRev();
    window.renderEditControls?.();
  }
  const needPresets = !!o.syncPresets || _presetsStoredCount !== (Array.isArray(state.savedCustomPresets) ? state.savedCustomPresets.length : 0);

  if (o.debounce && !o.immediate) {
    _pendingLocalSave = true;
    _pendingPresetsSync = _pendingPresetsSync || needPresets;
    if (_localSaveTimer !== null) clearTimeout(_localSaveTimer);
    _localSaveTimer = setTimeout(() => {
      _localSaveTimer = null;
      window.flushPendingSave(true);
    }, 150);
  } else {
    if (_localSaveTimer !== null) {
      clearTimeout(_localSaveTimer);
      _localSaveTimer = null;
    }
    const syncPresets = _pendingPresetsSync || needPresets;
    _pendingLocalSave = false;
    _pendingPresetsSync = false;
    writeStorageNow(syncPresets);
  }

  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.saveState === "function") {
    clearTimeout(_desktopSaveTimer);
    _desktopSaveTimer = setTimeout(() => {
      _desktopSaveTimer = null;
      writeDesktop(false);
    }, 250);
  }
};

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("pagehide", () => window.flushPendingSave());
  window.addEventListener("beforeunload", () => window.flushPendingSave());
}
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") window.flushPendingSave();
  });
}
// The December itinerary shipped under the same preset ID. Only refresh exact
// copies of its two datasets. Never reset an edited trip or a deleted preset.
function refreshOriginalKyushuTrip() {
  const saved = state.savedCustomPresets.find(p => p.id === "userpreset_kyushu_unique_feb2027_v2");
  if (!saved?.dataEn?.access?.some(a => a.id === "acc_skymark")) return false;

  // FNV-1a of the normalized EN/JA data in 248fdfe, before and after slot
  // hydration. Compare both languages, including all hotel and booking fields.
  function fingerprint(dataset) {
    const text = JSON.stringify(dataset);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    return text.length + ":" + (hash >>> 0).toString(16);
  }
  function original(trip) {
    const pair = fingerprint(trip.dataEn) + "/" + fingerprint(trip.dataJa);
    return pair === "54444:f574c42c/40116:8b5162ac" || pair === "54549:b6f495fd/40252:647736d5";
  }
  if (!original(saved)) return false;
  const fresh = window.buildUserKyushuFeb2027Preset();
  function update(trip) {
    trip.dataEn = window.normalizeTripDataset(fresh.dataEn);
    trip.dataJa = window.normalizeTripDataset(fresh.dataJa);
    trip.prepDone = { prep_nh273: true, ...trip.prepDone };
  }
  if (state.activePreset === saved.id && original(state)) {
    update(state);
    window.ensureAllDaysHaveTimeSlots();
  }
  update(saved);
  return true;
}

window.ensureSeededUserPresets = function() {
  if (!Array.isArray(state.savedCustomPresets)) state.savedCustomPresets = [];
  if (!Array.isArray(state._seededPresetIds)) state._seededPresetIds = [];
  let migrated = false;

  if (!state._seededPresetIds.includes("userpreset_feb2027_16d") && typeof window.buildUserFeb2027Preset === "function") {
    if (!state.savedCustomPresets.some(p => p.id === "userpreset_feb2027_16d")) {
      const feb = window.buildUserFeb2027Preset();
      if (typeof window.normalizeTripDataset === "function") {
        feb.dataEn = window.normalizeTripDataset(feb.dataEn);
        feb.dataJa = window.normalizeTripDataset(feb.dataJa);
      }
      state.savedCustomPresets.unshift(feb);
    }
    state._seededPresetIds.push("userpreset_feb2027_16d");
    migrated = true;
  }

  if (!state._seededPresetIds.includes("userpreset_kyushu_unique_feb2027_v2") && typeof window.buildUserKyushuFeb2027Preset === "function") {
    const freshKyushu = window.buildUserKyushuFeb2027Preset();
    if (typeof window.normalizeTripDataset === "function") {
      freshKyushu.dataEn = window.normalizeTripDataset(freshKyushu.dataEn);
      freshKyushu.dataJa = window.normalizeTripDataset(freshKyushu.dataJa);
    }
    const existingIdx = state.savedCustomPresets.findIndex(p => p.id === "userpreset_kyushu_unique_feb2027_v2");
    if (existingIdx < 0) state.savedCustomPresets.unshift(freshKyushu);
    state._seededPresetIds.push("userpreset_kyushu_unique_feb2027_v2");
    migrated = true;
  }
  if (typeof window.buildUserKyushuFeb2027Preset === "function" && refreshOriginalKyushuTrip()) migrated = true;
  return migrated;
};

window.applyStateFromParsed = function(parsed) {
  const clean = window.normalizeAppState(parsed, window.CURRENCY_META);
  if (!clean) return false;
  clean._rev = Math.max(state._rev, clean._rev);
  Object.assign(state, clean);
  window.bumpStateRev();
  const migrated = window.ensureSeededUserPresets();
  if (migrated && typeof window.saveState === "function") {
    window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
  }
  document.documentElement.lang = state.lang === "ja" ? "ja" : "en";
  document.body.classList.toggle("dark-mode", !!state.darkMode);
  document.body.classList.toggle("hero-peek", !!state.heroPeek);
  return true;
};

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch (error) {
    console.warn("[JP Trip Planner] Failed to read", key, error.message);
    return null;
  }
}

window.loadStateSync = function(diskState) {
  const local = readLocal(window.STORAGE_KEY);
  const presets = readLocal(window.PRESETS_STORAGE_KEY);
  const embedded = Array.isArray(local?.savedCustomPresets);
  if (local && typeof local === "object" && !embedded) {
    local.savedCustomPresets = Array.isArray(presets) ? presets : diskState?.savedCustomPresets;
  }
  const preferLocal = Number(local?._rev || 0) > Number(diskState?._rev || 0);
  for (const candidate of preferLocal ? [local, diskState] : [diskState, local]) {
    if (!candidate || !window.applyStateFromParsed(candidate)) continue;
    if (candidate === diskState || embedded || !Array.isArray(presets) || (diskState && preferLocal)) {
      window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
    } else _presetsStoredCount = state.savedCustomPresets.length;
    return true;
  }
  state.savedCustomPresets = window.normalizeSavedPresets(presets, window.CURRENCY_META);
  window.ensureSeededUserPresets();
  window.loadTripPreset("tohoku22", { silent: true, skipUndo: true });
  return false;
};

window.restoreVisibleTrip = function() {
  document.documentElement.lang = state.lang;
  document.body.classList.toggle("dark-mode", !!state.darkMode);
  document.body.classList.toggle("hero-peek", !!state.heroPeek);
  window.clearItinerarySearch();
  window.ensureAllDaysHaveTimeSlots();
  window.applySeasonThemeFromStartDate();
  window.switchTab(state.activeTab, null, { skipSave: true });
  window.refreshActiveViews();
};
