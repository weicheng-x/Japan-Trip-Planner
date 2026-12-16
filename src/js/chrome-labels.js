// Localize static labels once per language. Counts still follow the current trip.
window.renderChromeLabels = (function() {
  const labels = {
    savePresetModalTitle: ["Save Trip Preset", "旅程プリセットを保存"],
    savePresetModalDesc: ["Choose whether to overwrite your existing saved preset or create a separate new preset (Season & Day count tags are added automatically).", "既存の保存済みプリセットを上書き更新するか、別名の新規プリセットとして保存するかを選択できます（季節と日数は自動付与されます）。"],
    lblSavePresetName: ["Preset Description", "プリセット名（説明部分）"],
    savePresetPreviewLabel: ["Formatted Preset Name (auto-tagged):", "保存されるプリセット名（自動整形）："],
    btnCancelSavePreset: ["Cancel", "キャンセル"],
    btnModalSaveAsNewPreset: ["Save as New Preset", "新規プリセットとして保存"],
    newTripModalTitle: ["New trip", "新しい旅"],
    newTripModalDesc: ["Start with empty days and a zero budget. You can add dates and destinations later.", "予定・予算が空の旅程から始めます。日付と訪問地は後で追加できます。"],
    lblNewTripName: ["Trip name", "旅行タイトル（説明）"],
    lblNewTripStart: ["Start date (optional)", "出発日（任意）"],
    lblNewTripDays: ["Days (1–60)", "日数（1〜60日）"],
    lblNewTripCities: ["Destinations", "訪問都市・エリア（複数選択可）"],
    btnWizMode_popular: ["Popular", "主要都市"],
    btnWizMode_search: ["Search Japan", "全国検索"],
    btnWizMode_map: ["Map", "地図"],
    btnWizardQuickAdd: ["+ Add", "+ 追加"],
    lblNewTripCostMode: ["Starting Budget Mode", "初期予算モード"],
    optNewTripCostBlank: ["Clean Blank (¥0 — enter your own)", "完全空白（¥0・後から手入力）"],
    optNewTripCostEst: ["Quick Estimates (avg hotel/food/flight)", "参考概算入り（宿・食事・航空券目安）"],
    lblNewTripEmptySlots: ["Start with clean empty hourly time slots", "時間別スケジュールを空欄で開始"],
    btnCancelNewTrip: ["Cancel", "キャンセル"],
    btnConfirmNewTrip: ["Create trip", "旅程を作成"],
    shareExportModalTitle: ["Share or Export Active Itinerary", "旅程を共有・エクスポート"],
    shareExportModalDesc: ["Share with fellow JP Trip Planner users or export a complete multi-sheet Excel workbook.", "同じアプリユーザーへの共有用ファイル、またはExcelブック形式を選択できます。"],
    shareModeAppTitle: ["🗾 1. Share for App Users (.jptrip.json)", "🗾 1. アプリ共有用プリセット (.jptrip.json)"],
    shareModeAppDesc: ["Exports this trip preset with exact seasonal backdrop, currency, FX rate, rail pass, hotels, map stops & hourly schedule so recipients view it identically.", "季節背景・通貨・為替・鉄道パス・宿泊・マップ・時間帯プランまで完全そのまま他の端末と共有できます。"],
    btnShareAppPreset: ["Export This Preset (.jptrip.json)", "このプリセットを書き出す (.jptrip.json)"],
    btnShareImportFromModal: ["Import Preset File", "プリセットを読み込む"],
    shareModeExcelTitle: ["2. Export as Excel Workbook (.xlsx)", "2. Excelブック形式 (.xlsx)"],
    shareModeExcelDesc: ["Generates an 8-sheet Excel workbook (Overview, Schedule, Time Slots, Hotels, Budget & Rail Pass, Gourmet, Guides & Shopping) for anyone without the app.", "概要・日別日程・時間帯・宿泊・予算＆鉄道パス・グルメ・観光ガイド・買い物の全8シートExcelブックを生成します。"],
    btnShareExcel: ["Export Excel (.xlsx)", "Excel出力 (.xlsx)"],
    btnShareCsv: ["Export Simple CSV", "簡易CSV出力"],
    btnShareFullBackup: ["Full All-Presets Backup (.json)", "全設定バックアップ (.json)"],
    btnCloseShareModal: ["Close", "閉じる"],
    lblStartDate: ["Start", "出発日"],
    lblEndDate: ["End", "終了日"],
    lblPresetSelect: ["Trip preset", "旅程プリセット"],
    lblPaxSelect: ["Travellers", "人数"],
    lblHomeCurrency: ["Currency", "通貨"],
    btnHeroImportPreset: ["Import", "読込"],
    btnExportJson: ["Export / Share", "共有・書出"],
    btnImportJson: ["Import", "読込"],
    btnResetData: ["↺ Reset", "↺ 初期値"],
    btnPrint: ["🖨️ Print / PDF", "🖨️ 印刷・PDF"]
  };
  const badges = {gourmet:"food", access:"access", guides:"guides", shopping:"shopping"};
  let lastLanguage;
  return function(en, data, shopping) {
    if (lastLanguage !== en) {
      for (const [id, pair] of Object.entries(labels)) {
        const el = document.getElementById(id);
        if (el) el.textContent = pair[en ? 0 : 1];
      }
      lastLanguage = en;
    }
    for (const tab of window.tripTools.tabs) {
      const badge = badges[tab];
      const list = tab === "shopping" ? shopping : data[badge];
      const el = document.getElementById("tabBtn" + tab[0].toUpperCase() + tab.slice(1));
      const count = badge ? ' <span class="tab-count" id="' + badge + 'CountBadge">' + (list || []).length + '</span>' : "";
      const label = window.tripTools.name(tab) + count;
      if (el && el.innerHTML !== label) el.innerHTML = label;
    }
  };
})();
