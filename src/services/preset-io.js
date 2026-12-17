// Portable Preset (.jptrip.json) & Full-State Backup Import/Export + Print/PDF

window.buildPresetExportPayload = function() {
  const en = window.isEn();
  const snap = window.buildSnapshotFromActiveState(state.customTitleEn, state.customTitleJa, null);
  const envelope = {
    schema: window.PRESET_SCHEMA_ID || "jp-trip-planner-preset-v3",
    exportedAt: new Date().toISOString(),
    appVersion: window.APP_VERSION,
    preset: snap
  };
  const cleanName = window.sanitizeTripDescriptor(en ? snap.customTitleEn : snap.customTitleJa) || "Japan_Trip_Preset";
  const safeBase = window.sanitizeFilenameBase(cleanName, "Japan_Trip_Preset", 50);
  const daysLen = (snap.dataEn && snap.dataEn.days ? snap.dataEn.days.length : 1) || 1;
  return {
    envelope,
    json: JSON.stringify(envelope, null, 2),
    filename: `${safeBase}_${daysLen}d.jptrip.json`
  };
};

window.exportCurrentPresetFile = async function() {
  const en = window.isEn();
  const { json, filename } = window.buildPresetExportPayload();

  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.exportPreset === "function") {
    const res = await window.jpDesktopAPI.exportPreset(filename, json);
    if (res && res.ok) {
      if (typeof window.flashExportButtonDone === "function") window.flashExportButtonDone("btnShareAppPreset");
      window.showToast(en ? `📤 Shared preset saved: ${res.filePath}` : `📤 共有用プリセットを保存しました: ${res.filePath}`);
    } else if (res && res.error) {
      window.showToast(en ? `⚠️ Preset export failed: ${res.error}` : `⚠️ プリセット書き出し失敗: ${res.error}`);
    }
    return;
  }
  window.triggerBlobDownload(json, "application/json;charset=utf-8;", filename);
  if (typeof window.flashExportButtonDone === "function") window.flashExportButtonDone("btnShareAppPreset");
  window.showToast(en ? `📤 Downloaded shareable preset: ${filename}` : `📤 共有用プリセット ${filename} を保存しました`);
};

window.exportTripJson = async function() {
  const en = window.isEn();
  const payload = JSON.stringify(state, null, 2);
  const cleanTitle = window.sanitizeTripDescriptor(en ? state.customTitleEn : state.customTitleJa) || "Japan_Trip_Backup";
  const safeBase = window.sanitizeFilenameBase(cleanTitle, "Japan_Trip_Backup", 50);
  const filename = `${safeBase}_FullBackup.json`;

  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.exportJson === "function") {
    const res = await window.jpDesktopAPI.exportJson(filename, payload);
    if (res && res.ok) {
      if (typeof window.flashExportButtonDone === "function") window.flashExportButtonDone("btnShareFullBackup");
      window.showToast(en ? `💾 Saved full backup: ${res.filePath}` : `💾 全データバックアップを保存しました: ${res.filePath}`);
    } else if (res && res.error) {
      window.showToast(en ? `⚠️ Backup export failed: ${res.error}` : `⚠️ バックアップ保存失敗: ${res.error}`);
    }
    return;
  }
  window.triggerBlobDownload(payload, "application/json;charset=utf-8;", filename);
  if (typeof window.flashExportButtonDone === "function") window.flashExportButtonDone("btnShareFullBackup");
  window.showToast(en ? `💾 Exported ${filename}` : `💾 ${filename} を保存しました`);
};

window.triggerImportPresetFile = async function() {
  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.importPreset === "function") {
    const res = await window.jpDesktopAPI.importPreset();
    if (res && res.ok && res.content) {
      window.applyImportedPresetText(res.content);
    } else if (res && res.error) {
      window.showToast(window.isEn() ? `⚠️ Import failed: ${res.error}` : `⚠️ 読み込み失敗: ${res.error}`);
    }
    return;
  }
  const inp = document.getElementById("jsonImportFileInput");
  if (inp) {
    inp.value = "";
    inp.click();
  }
};

window.handlePresetImportFile = function(evt) {
  const file = evt.target && evt.target.files && evt.target.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    window.showToast(window.isEn() ? "⚠️ File exceeds 10 MB limit" : "⚠️ ファイルサイズが10MBの上限を超えています");
    return;
  }
  const reader = new FileReader();
  reader.onload = function() {
    window.applyImportedPresetText(reader.result);
  };
  reader.onerror = function() {
    window.showToast(window.isEn() ? "⚠️ Failed to read file" : "⚠️ ファイルの読み込みに失敗しました");
  };
  reader.readAsText(file, "utf-8");
};

window.applyImportedPresetText = function(text, opts) {
  const options = opts || {};
  const en = window.isEn();
  try {
    const parsed = JSON.parse(text);

    // Mode 1: Single portable preset (.jptrip.json, canonical v3)
    const v3Check = typeof window.validatePresetEnvelopeV3 === "function"
      ? window.validatePresetEnvelopeV3(parsed, window.CURRENCY_META)
      : { ok: !!(parsed && parsed.schema === "jp-trip-planner-preset-v3" && parsed.preset && parsed.preset.dataEn), preset: parsed && parsed.preset };
    if (v3Check.ok && v3Check.preset) {
      const p = v3Check.preset;
      if (!Array.isArray(state.savedCustomPresets)) state.savedCustomPresets = [];

      const daysLen = (p.dataEn.days && p.dataEn.days.length) || 1;
      const cleanEn = String(p.customTitleEn || "").trim() || window.sanitizeTripDescriptor(p.labelEn || "Imported Japan Trip");
      const cleanJa = String(p.customTitleJa || "").trim() || window.sanitizeTripDescriptor(p.labelJa || cleanEn);
      const labelEn = window.formatPresetLabel(cleanEn, p.startDate || "", daysLen, false);
      const labelJa = window.formatPresetLabel(cleanJa, p.startDate || "", daysLen, true);

      const importedObj = Object.assign({}, p, {
        customTitleEn: cleanEn,
        customTitleJa: cleanJa,
        labelEn,
        labelJa
      });

      delete importedObj.isExample;
      importedObj.updatedAt = new Date().toISOString();

      const conflictIdx = state.savedCustomPresets.findIndex(existing => {
        const eEn = window.sanitizeTripDescriptor(existing.customTitleEn || existing.labelEn).toLowerCase();
        return (p.id && existing.id === p.id) || (eEn && eEn === cleanEn.toLowerCase());
      });

      const finalizeImport = (overwriteExisting) => {
        window.pushUndoSnapshot("Import Preset", true);
        let targetId;
        if (overwriteExisting && conflictIdx >= 0) {
          targetId = state.savedCustomPresets[conflictIdx].id;
          importedObj.id = targetId;
          state.savedCustomPresets[conflictIdx] = importedObj;
        } else {
          targetId = typeof window.makeUid === "function" ? window.makeUid("userpreset") : ("userpreset_" + Date.now() + "_" + Math.floor(Math.random() * 1000));
          importedObj.id = targetId;
          if (conflictIdx >= 0) {
            importedObj.customTitleEn = cleanEn + " (Imported)";
            importedObj.customTitleJa = cleanJa + " (読込コピー)";
            importedObj.labelEn = window.formatPresetLabel(importedObj.customTitleEn, importedObj.startDate, daysLen, false);
            importedObj.labelJa = window.formatPresetLabel(importedObj.customTitleJa, importedObj.startDate, daysLen, true);
          }
          state.savedCustomPresets.push(importedObj);
        }
        window.loadTripPreset(targetId, { skipUndo: true, force: true });
        window.saveState({ skipRevBump: true, immediate: true, syncPresets: true });
        window.showToast(en ? `📥 Imported shared preset: "${importedObj.labelEn}"!` : `📥 共有プリセット「${importedObj.labelJa}」を読み込みました！`);
        return targetId;
      };

      if (conflictIdx >= 0) {
        if (options.conflictMode === "overwrite") {
          const id = finalizeImport(true);
          return { mode: "preset", overwritten: true, id };
        }
        if (options.conflictMode === "copy") {
          const id = finalizeImport(false);
          return { mode: "preset", addedCopy: true, id };
        }
        window.showConfirmModal(
          en ? "Preset Already Saved" : "同名のプリセットがすでに存在します",
          en
            ? `"${labelEn}" already exists in your saved presets. Click Overwrite to update it in place (your other saved presets remain safe).`
            : `「${labelJa}」はすでに保存済みです。「上書き更新」を押すと既存の同プリセットを更新します（他のプリセットは保持されます）。`,
          function() { finalizeImport(true); },
          en ? "Overwrite" : "上書き更新"
        );
        return { mode: "preset", conflictPrompted: true };
      }

      const newId = finalizeImport(false);
      return { mode: "preset", added: true, id: newId };
    }

    // Mode 2: Legacy Full-State Backup JSON
    if (!parsed || !parsed.dataEn || !parsed.dataJa) {
      window.showToast(en ? "⚠️ Invalid preset or trip JSON file" : "⚠️ 無効なプリセットまたはJSONファイルです");
      return null;
    }
    const backup = window.normalizeAppState(parsed, window.CURRENCY_META);
    if (!backup || (parsed.savedCustomPresets != null && !Array.isArray(parsed.savedCustomPresets)) ||
        (Array.isArray(parsed.savedCustomPresets) && parsed.savedCustomPresets.length !== backup.savedCustomPresets.length)) {
      window.showToast(en ? "Invalid backup. Your trips are unchanged." : "バックアップが無効です。");
      return null;
    }
    const current = state.savedCustomPresets.length;
    const incoming = backup.savedCustomPresets.length;
    window.showConfirmModal(
      en ? "Restore full backup?" : "バックアップを復元しますか？",
      en ? `Replace this trip and all ${current} saved presets with the backup and its ${incoming} presets? You can undo this after restoring.`
         : `現在の旅行と保存済みの${current}件を、バックアップの旅行と${incoming}件に置き換えます。復元後に元に戻せます。`,
      () => {
        window.pushUndoSnapshot("Restore backup", true);
        window.applyStateFromParsed(backup);
        window.restoreVisibleTrip();
        window.saveState({ immediate: true, syncPresets: true });
        window.showToast(en ? "Backup restored." : "復元しました。");
      }, en ? "Restore" : "復元"
    );
    return { mode: "fullBackup", confirmationRequired: true };
  } catch (e) {
    console.warn("[JP Trip Planner] Failed to parse preset/JSON file:", e);
    window.showToast(en ? "⚠️ Could not parse preset / JSON file" : "⚠️ ファイルの読み込みに失敗しました");
    return null;
  }
};

window.printOrPdf = async function() {
  window.preparePrint();
  try { await printCurrentTrip(); }
  finally { window.finishPrint(); }
};

async function printCurrentTrip() {
  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.printToPdf === "function") {
    const res = await window.jpDesktopAPI.printToPdf();
    if (res && res.ok) {
      window.showToast(window.isEn() ? `🖨️ Exported PDF: ${res.filePath}` : `🖨️ PDFを書き出しました: ${res.filePath}`);
      return;
    }
    if (res && res.error) {
      window.showToast(window.isEn() ? `⚠️ PDF export failed: ${res.error}` : `⚠️ PDF書き出しに失敗しました: ${res.error}`);
      return;
    }
    if (res && res.canceled) return;
  }
  window.print();
}

