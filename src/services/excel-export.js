// Multi-Sheet Excel (.xlsx) Workbook Builder (delegates OOXML/ZIP encoding to services/xlsx-writer.js)

(function() {
  window.tripExportData = function() {
    const en = window.isEn();
    const d = window.curData();
    const daysList = d.days || [];
    const hotelsList = typeof window.getDerivedHotelStays === "function" ? window.getDerivedHotelStays(d) : [];
    const foodList = d.food || [];
    const accessList = d.access || [];
    const guidesList = d.guides || [];
    const prepList = d.prep || [];
    const shopList = state.shoppingList || [];

    const cCode = state.currencyCode || "SGD";
    const meta = (window.CURRENCY_META && window.CURRENCY_META[cCode]) || { defaultRate: 122 };
    const rate = (state.fxRate !== undefined && state.fxRate !== null) ? Number(state.fxRate) : meta.defaultRate;
    const conv = (jpy) => typeof window.convertJpyToCurrency === "function"
      ? window.convertJpyToCurrency(jpy, rate)
      : (rate > 0 ? Math.round((Math.round(Number(jpy) || 0) * 100) / rate) / 100 : 0);
    const num = (v, style) => ({ v: Math.round(Number(v) || 0), s: style || 4 });
    const fx = (v, style) => ({ v: conv(v), s: style || 5 });
    const intCell = (v) => ({ v: parseInt(v, 10) || 0, s: 9 });

    const startStr = state.startDate || (daysList[0] && daysList[0].date) || "";
    const endStr = state.endDate || (daysList[daysList.length - 1] && daysList[daysList.length - 1].date) || "";
    const desc = typeof window.sanitizeTripDescriptor === "function"
      ? window.sanitizeTripDescriptor(en ? state.customTitleEn : state.customTitleJa)
      : ((en ? state.customTitleEn : state.customTitleJa) || "Japan Trip");
    const fullTitle = typeof window.formatPresetLabel === "function"
      ? window.formatPresetLabel(desc, startStr, daysList.length, !en)
      : desc;
    const subtitle = (en ? state.customSubtitleEn : state.customSubtitleJa) || "";

    const b = window.computeBudgetSummary();
    const rail = typeof window.computeRailPassMetrics === "function" ? window.computeRailPassMetrics() : null;
    const sInfo = window.getSeasonInfoFromDate(startStr);
    return { desc,
      planLinks:(slot,day)=>window.resolveSlotLinks(slot,day,d,en,hotelsList),
      en, daysList, hotelsList, prepList, accessList, guidesList, shopList, b, rail, sInfo,
      fullTitle, subtitle, startStr, endStr, cCode, rate, num, fx, intCell,
      merged: state.syncedLocalTransit, prepDone: state.prepDone || {},
      passName: en ? (state.syncedRailPassNameEn || "Synced Rail Pass") : (state.syncedRailPassNameJa || "適用済み鉄道パス"),
      foodList: foodList.map(f => ({
        ...f, tabelogUrl: window.resolveTabelogUrlForItem?.(f, !en) ?? f.tabelogUrl ?? ""
      }))
    };
  };

  window.buildExcelWorkbookPayload = function() {
    const data = window.tripExportData();
    const {desc, daysList} = data;
    const sheets = window.buildTripSheets(data);
    const { bytes, base64 } = window.buildXlsxFromSheets(sheets);
    const safeBase = typeof window.sanitizeFilenameBase === "function"
      ? window.sanitizeFilenameBase(desc, "Japan_Trip_Plan", 52)
      : ((desc || "Japan_Trip_Plan").replace(/[\\/:*?"<>|\[\]]+/g, "_").replace(/\s+/g, "_").replace(/^_+|_+$/g, "").slice(0, 52) || "Japan_Trip_Plan");
    const filename = `${safeBase}_${daysList.length}d.xlsx`;
    return { bytes, base64, filename };
  };

  window.exportTripExcel = async function() {
    const en = window.isEn();
    const { bytes, base64, filename } = window.buildExcelWorkbookPayload();
    if (window.jpDesktopAPI && typeof window.jpDesktopAPI.exportXlsx === "function") {
      const res = await window.jpDesktopAPI.exportXlsx(filename, base64);
      if (res && res.ok) {
        if (typeof window.closeAllModals === "function") window.closeAllModals();
        window.showToast(en ? `📊 Exported Excel workbook: ${res.filePath}` : `📊 Excelブックを保存しました: ${res.filePath}`);
      } else if (res && res.error) {
        window.showToast(en ? `⚠️ Excel export failed: ${res.error}` : `⚠️ Excel書き出しに失敗しました: ${res.error}`);
      }
      return;
    }
    window.triggerBlobDownload(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", filename);
    if (typeof window.closeAllModals === "function") window.closeAllModals();
    window.showToast(en ? `📊 Downloaded Excel workbook: ${filename}` : `📊 Excelブック ${filename} を保存しました`);
  };
})();
