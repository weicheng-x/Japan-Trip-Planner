// Localize static labels once per language. Counts still follow the current trip.
window.renderChromeLabels = (function() {
  const labels = {
    savePresetModalTitle: ["Save trip", "旅程プリセットを保存"],
    savePresetModalDesc: ["Your current edits stay on this device. Save a named trip to open later, or use Share / Export to keep a file.", "編集中の旅程はこの端末に保存されます。名前を付けて保存するか、共有・書出からファイルを作成できます。"],
    lblSavePresetName: ["Trip name", "プリセット名（説明部分）"],
    savePresetPreviewLabel: ["Saved as", "保存されるプリセット名（自動整形）："],
    btnCancelSavePreset: ["Cancel", "キャンセル"],
    btnModalSaveAsNewPreset: ["Save as new trip", "新規プリセットとして保存"],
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
    lblNewTripCostMode: ["Starting budget", "初期予算モード"],
    optNewTripCostBlank: ["No hotels or costs · ¥0", "完全空白（¥0・後から手入力）"],
    optNewTripCostEst: ["Hotel, meal and fare estimates", "参考概算入り（宿・食事・航空券目安）"],
    lblNewTripEmptySlots: ["Leave plans empty", "時間別スケジュールを空欄で開始"],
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
