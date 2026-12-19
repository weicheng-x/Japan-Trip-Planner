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
    shareExportModalTitle: ["Share or export", "共有と書き出し"],
    shareExportModalDesc: ["Choose a format for the current trip, or back up all your trips below.", "現在の旅の形式を選ぶか、下から全旅程をバックアップできます。"],
    shareModeAppTitle: ["Trip file", "旅程ファイル"],
    shareModeAppDesc: ["Open this trip in JP Trip Planner on another device or send an editable copy to a travel companion.", "別の端末で旅程を開いたり、同行者と編集できるコピーを共有できます。"],
    btnShareAppPreset: ["Export trip (.jptrip.json)", "旅程の書出 (.jptrip.json)"],
    btnShareImportFromModal: ["Import Preset File", "プリセットを読み込む"],
    shareModeExcelTitle: ["Spreadsheet", "表計算ファイル"],
    shareModeExcelDesc: ["Download the trip, costs and links in an eight-sheet workbook, or just the daily budget as a CSV.", "旅程や費用、リンクを含む全8シートのExcelブック、または日別予算のCSVを保存できます。"],
    btnShareExcel: ["Export Excel (.xlsx)", "Excel出力 (.xlsx)"],
    btnShareCsv: ["Export Simple CSV", "簡易CSV出力"],
    btnShareFullBackup: ["Back up all trips (.json)", "全設定バックアップ (.json)"],
    btnCloseShareModal: ["Close", "閉じる"],
    lblStartDate: ["Start", "出発日"],
    lblEndDate: ["End", "終了日"],
    lblPresetSelect: ["Trip preset", "旅程プリセット"],
    lblPaxSelect: ["Travellers", "人数"],
    lblHomeCurrency: ["Currency", "通貨"],
    btnHeroImportPreset: ["Import", "読込"],
    btnExportJson: ["Export / Share", "共有・書出"],
    btnImportJson: ["Import", "読込"],
    btnHeroPeek: ["Scenery","風景を見る"],
    btnResetData: ["Reset", "初期値"],
    btnPrint: ["Print / PDF", "印刷・PDF"]
  };
  const icons={shareModeAppTitle:"book",shareModeExcelTitle:"sheet",btnHeroPeek:"view",btnPrint:"print",btnExportJson:"share",btnResetData:"undo"};
  const badges = {gourmet:"food", access:"access", guides:"guides", shopping:"shopping"};
  let lastLanguage;
  return function(en, data, shopping) {
    if (lastLanguage !== en) {
      for (const [id, pair] of Object.entries(labels)) {
        const el = document.getElementById(id);
        if (!el) continue;
        const label=pair[en ? 0 : 1];
        if (icons[id]) el.innerHTML=window.tripIcon(icons[id])+window.escapeHtml(label);
        else el.textContent=label;
        if (id==="btnHeroPeek") el.title=label;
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
