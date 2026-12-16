// Multi-Sheet Excel (.xlsx) Workbook Builder (delegates OOXML/ZIP encoding to services/xlsx-writer.js)

(function() {
  window.buildExcelWorkbookPayload = function() {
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

    // 1. Overview Sheet
    const doneCount = prepList.filter(p => state.prepDone && state.prepDone[p.id]).length;
    const overviewRows = [
      [{ v: fullTitle, s: 8 }, { v: "", s: 0 }],
      [{ v: subtitle, s: 2 }, { v: "", s: 0 }],
      [{ v: en ? "Field" : "項目", s: 1 }, { v: en ? "Value" : "設定・数値", s: 1 }],
      [{ v: en ? "Seasonal Theme" : "季節テーマ", s: 3 }, sInfo.key],
      [{ v: en ? "Travel Dates" : "日程", s: 3 }, `${startStr} -> ${endStr} (${daysList.length} ${en ? "Days" : "日間"} / ${Math.max(0, daysList.length - 1)} ${en ? "Nights" : "泊"})`],
      [{ v: en ? "Travelers (Pax)" : "人数", s: 3 }, intCell(b.pax)],
      [{ v: en ? "Ledger Mode" : "集計モード", s: 3 }, b.isPerPersonMode ? (en ? "Per-Person Rates x Pax" : "1名単価 x 人数") : (en ? "Group Total Ledger" : "グループ合計基準")],
      [{ v: en ? "Home Currency & FX Rate" : "基準通貨・為替", s: 3 }, `1 ${cCode} = ${rate.toFixed(2)} JPY`],
      [{ v: en ? "Stay Total (JPY)" : "宿泊費合計 (円)", s: 3 }, num(b.stayGroup, 4)],
      [{ v: en ? "Transport Baseline (JPY)" : "交通費基本計 (円)", s: 3 }, num(b.travelGroup, 4)],
      ...(b.railPassGroup > 0 ? [[{ v: en ? "Synced Rail Pass (JPY)" : "適用済み鉄道パス (円)", s: 3 }, num(b.railPassGroup, 4)]] : []),
      [{ v: en ? "Dining & Fun Total (JPY)" : "食事・観光計 (円)", s: 3 }, num(b.funGroup, 4)],
      [{ v: en ? "Itinerary Baseline (JPY)" : "旅程基本予算 (円)", s: 3 }, num(b.itineraryBaselineGroup, 6)],
      [{ v: en ? "Unmerged Local Transit (JPY)" : "未合算現地交通 (円)", s: 3 }, num(b.unmergedTransitGroup, 4)],
      [{ v: en ? "Net Shopping List (JPY)" : "買い物合計・税控除後 (円)", s: 3 }, num(b.shoppingNet, 4)],
      [{ v: en ? `Final Grand Total (JPY / ${cCode})` : `最終総合計 (円)`, s: 3 }, num(b.finalGrandTotalGroup, 6)],
      [{ v: en ? `Final Grand Total (${cCode})` : `最終総合計 (${cCode})`, s: 3 }, fx(b.finalGrandTotalGroup, 7)],
      [{ v: en ? "Per-Person Average (JPY)" : "1名あたり総額 (円)", s: 3 }, num(b.perPaxFinal, 4)],
      [{ v: en ? "Active Rail Pass" : "選択中の鉄道パス", s: 3 }, rail ? (en ? rail.passObj.nameEn : rail.passObj.nameJa) : "None"],
      [{ v: en ? "Hotels Count / Checklist Progress" : "宿泊拠点・チェックリスト", s: 3 }, `${hotelsList.length} ${en ? "Bases" : "拠点"} / ${doneCount}/${prepList.length} ${en ? "Ready" : "完了"}`]
    ];

    // 2. Daily Schedule Sheet
    const schedRows = [[
      en ? "Day" : "日",
      en ? "Date" : "日付",
      en ? "DOW" : "曜日",
      en ? "Region" : "エリア",
      en ? "Route / Highlight" : "ルート・見どころ",
      en ? "Summary" : "概要",
      en ? "Hotel Base" : "宿泊ホテル",
      en ? "Stay (JPY)" : "宿泊費(円)",
      en ? "Travel (JPY)" : "交通費(円)",
      en ? "Dining/Fun (JPY)" : "食遊(円)",
      en ? "Day Total (JPY)" : "日計(円)",
      en ? `Day Total (${cCode})` : `日計(${cCode})`,
      en ? "JR Fare (JPY)" : "JR運賃(円)",
      en ? "Unmerged Local (JPY)" : "未合算現地(円)",
      en ? "Transit Legs" : "移動区間",
      en ? "Traveler Tip" : "メモ・予約ヒント"
    ]];
    let sStay = 0, sTravel = 0, sFun = 0, sJr = 0, sUnbooked = 0;
    daysList.forEach(dayObj => {
      const stay = Number(dayObj.stay) || 0;
      const travel = Number(dayObj.travelBase) || 0;
      const fun = Number(dayObj.fun) || 0;
      const tot = stay + travel + fun;
      const jr = Number(dayObj.jrOnly) || 0;
      const add = state.syncedLocalTransit ? 0 : Number(dayObj.travelActualAdd) || 0;
      sStay += stay; sTravel += travel; sFun += fun; sJr += jr; sUnbooked += add;
      schedRows.push([
        intCell(dayObj.day),
        dayObj.date || "",
        dayObj.dow || "",
        dayObj.region || "",
        dayObj.routeJp || "",
        dayObj.routeEn || "",
        dayObj.hotel || "",
        num(stay), num(travel), num(fun), num(tot), fx(tot), num(jr), num(add),
        (dayObj.legs || []).join(" | "),
        dayObj.tip || ""
      ]);
    });
    schedRows.push([
      { v: en ? "TOTAL" : "合計", s: 3 }, "", "", "",
      { v: `${daysList.length} ${en ? "Days Raw Ledger" : "日間ベース合計"}`, s: 3 },
      "", "",
      num(sStay, 6), num(sTravel, 6), num(sFun, 6), num(sStay + sTravel + sFun, 6), fx(sStay + sTravel + sFun, 7),
      num(sJr, 6), num(sUnbooked, 6), "", ""
    ]);

    // 3. Hourly Time Slots Sheet
    const slotRows = [[
      en ? "Day" : "日",
      en ? "Date" : "日付",
      en ? "Start" : "開始",
      en ? "End" : "終了",
      en ? "Category" : "種別",
      en ? "From -> To" : "移動・場所",
      en ? "Activity Description" : "詳細内容"
    ]];
    daysList.forEach(dayObj => {
      (dayObj.timeSlots || []).forEach(sl => {
        slotRows.push([
          intCell(dayObj.day),
          dayObj.date || "",
          sl.timeFrom || "",
          sl.timeTo || "",
          sl.category || "other",
          `${sl.locFrom || ""} -> ${sl.locTo || ""}`.replace(/^ -> $/, ""),
          sl.desc || ""
        ]);
      });
    });

    // 4. Hotels Sheet
    const hotelRows = [[
      en ? "Order" : "順",
      en ? "Region" : "エリア",
      en ? "Hotel Name" : "宿泊ホテル名",
      en ? "Check-In" : "チェックイン",
      en ? "Check-Out" : "チェックアウト",
      en ? "Nights" : "泊数",
      en ? "Per Night (JPY)" : "1泊単価(円)",
      en ? "Total Stay (JPY)" : "宿泊計(円)",
      en ? `Total (${cCode})` : `換算(${cCode})`,
      en ? "Station Access" : "駅アクセス",
      en ? "Highlights" : "特徴・ポイント",
      en ? "Official URL" : "公式サイト"
    ]];
    let hNights = 0, hTot = 0;
    hotelsList.forEach((h, idx) => {
      hNights += Number(h.nights) || 0;
      hTot += Number(h.totalJpy) || 0;
      hotelRows.push([
        intCell(h.order || idx + 1),
        h.region || "",
        h.name || "",
        h.checkIn || "",
        h.checkOut || "",
        intCell(h.nights),
        num(h.perNightJpy),
        num(h.totalJpy),
        fx(h.totalJpy),
        h.access || "",
        h.highlights || "",
        h.url || ""
      ]);
    });
    hotelRows.push([
      { v: en ? "TOTAL" : "合計", s: 3 }, "", "", "", "", intCell(hNights), "", num(hTot, 6), fx(hTot, 7), "", "", ""
    ]);

    // 5. Budget & Rail Pass Sheet
    const budgetRows = [
      [{ v: en ? "Category" : "費用区分", s: 1 }, { v: "JPY", s: 1 }, { v: cCode, s: 1 }, { v: en ? "Notes" : "備考", s: 1 }],
      [{ v: en ? "Accommodation" : "宿泊費", s: 3 }, num(b.stayGroup), fx(b.stayGroup), `${hotelsList.length} ${en ? "bases" : "拠点"}`],
      [{ v: en ? "Ground & Air Transit" : "交通費・航空券", s: 3 }, num(b.travelGroup), fx(b.travelGroup), en ? "Schedule baseline travel" : "日程表の交通費計"],
      ...(b.railPassGroup > 0 ? [[{ v: en ? (state.syncedRailPassNameEn || "Synced Rail Pass") : (state.syncedRailPassNameJa || "適用済み鉄道パス"), s: 3 }, num(b.railPassGroup), fx(b.railPassGroup), en ? "Synced from Tab 5 Rail Pass" : "タブ5鉄道パス連動"]] : []),
      [{ v: en ? "Dining & Attractions" : "食事・観光・体験", s: 3 }, num(b.funGroup), fx(b.funGroup), en ? "Food, ropes & tickets" : "グルメ・ロープウェイ・入場料"],
      [{ v: en ? "Unmerged Local Transit" : "未合算現地交通費", s: 3 }, num(b.unmergedTransitGroup), fx(b.unmergedTransitGroup), state.syncedLocalTransit ? (en ? "Already merged into days" : "日程表に合算済") : (en ? "Pending merge" : "未合算分")],
      [{ v: en ? "Shopping List (Net)" : "買い物リスト合計", s: 3 }, num(b.shoppingNet), fx(b.shoppingNet), `${shopList.length} ${en ? "items" : "件"}`],
      [{ v: en ? "Final Grand Total" : "最終総合計", s: 3 }, num(b.finalGrandTotalGroup, 6), fx(b.finalGrandTotalGroup, 7), `${b.pax} ${en ? "pax" : "名"}`],
      ["", "", "", ""],
      [{ v: en ? "Rail Pass Optimizer Comparison" : "鉄道パス比較シミュレーション", s: 1 }, { v: en ? "Covered / Pay (JPY)" : "対象・支払額(円)", s: 1 }, { v: en ? "Pass Price (JPY)" : "パス価格(円)", s: 1 }, { v: en ? "Verdict" : "判定", s: 1 }]
    ];
    if (rail) {
      budgetRows.push([
        { v: en ? rail.passObj.nameEn : rail.passObj.nameJa, s: 3 },
        num(rail.currentEval.coveredJrSum),
        num(rail.passPrice),
        rail.passObj.days > 0
          ? (rail.currentEval.netSavings >= 0 ? `Save ¥${Math.round(rail.currentEval.netSavings)}` : `Point-to-point beats pass by ¥${Math.round(Math.abs(rail.currentEval.netSavings))}`)
          : `Point-to-Point Total ¥${Math.round(rail.noPassEval.allSum)} (JR ¥${Math.round(rail.noPassEval.jrSum)} / Local ¥${Math.round(rail.noPassEval.nonJrSum)})`
      ]);
      if (rail.bestAlt && rail.bestAlt.eval.netSavings > 0) {
        budgetRows.push([
          { v: `Alt: ${en ? rail.bestAlt.pass.nameEn : rail.bestAlt.pass.nameJa}`, s: 3 },
          num(rail.bestAlt.eval.coveredJrSum),
          num(rail.bestAlt.pass.price),
          `Saves ¥${Math.round(rail.bestAlt.eval.netSavings)} (Days ${rail.bestAlt.eval.startDay}-${Math.min(daysList.length, rail.bestAlt.eval.endDay)})`
        ]);
      }
    }

    // 6. Gourmet Guide Sheet
    const foodRows = [[
      en ? "Region" : "エリア",
      en ? "Specialty Dish" : "名物料理",
      en ? "Restaurant / Spot" : "名店・スポット",
      en ? "Rating (Tabelog)" : "評価(食べログ等)",
      en ? "Access Notes" : "アクセス",
      en ? "Tag" : "分類",
      en ? "Notes" : "コメント",
      en ? "Restaurant Website" : "公式サイトURL",
      en ? "Tabelog Rating Link" : "食べログURL"
    ]];
    foodList.forEach(f => {
      const tbLink = typeof window.resolveTabelogUrlForItem === "function"
        ? window.resolveTabelogUrlForItem(f, !en)
        : (f.tabelogUrl || "");
      foodRows.push([f.region || "", f.dish || "", f.place || "", f.tabelogScore || "", f.transitText || "", f.sourceTag || "", f.note || "", f.url || "", tbLink || ""]);
    });

    // 7. Transit & Guides Sheet
    const guideRows = [[
      en ? "Type" : "種別",
      en ? "Area" : "エリア",
      en ? "Scope / Day" : "対象日・区間",
      en ? "Title" : "名称",
      en ? "Details" : "詳細メモ",
      en ? "Official URL" : "公式URL"
    ]];
    accessList.forEach(a => {
      guideRows.push([en ? "Transit / PDF" : "交通・路線図", a.area || "", a.day || "", a.place || "", a.note || "", a.url || ""]);
    });
    guidesList.forEach(g => {
      guideRows.push([en ? "Sightseeing Guide" : "観光ガイド", g.area || "", g.day || "", g.location || "", g.note || "", g.url || ""]);
    });

    // 8. Shopping List Sheet
    const shopRows = [[
      en ? "Bought" : "購入済",
      en ? "Item Name" : "商品名",
      en ? "Store / Area" : "店舗・エリア",
      en ? "Unit (JPY)" : "単価(円)",
      en ? "Qty" : "数量",
      en ? "Subtotal (JPY)" : "小計(円)",
      en ? `Subtotal (${cCode})` : `小計(${cCode})`,
      en ? "Product URL" : "商品URL"
    ]];
    if (shopList.length === 0) {
      shopRows.push(["", en ? "(No shopping items listed)" : "（買い物リストは空です）", "", num(0), intCell(0), num(0), fx(0), ""]);
    } else {
      shopList.forEach(it => {
        const p = Math.max(0, Number(it.price) || 0);
        const q = Math.max(1, parseInt(it.qty, 10) || 1);
        const sub = p * q;
        shopRows.push([it.bought ? "YES" : "NO", it.name || "", it.store || "", num(p), intCell(q), num(sub), fx(sub), it.url || ""]);
      });
    }
    shopRows.push([{ v: en ? "Net Shopping Total" : "買い物合計（免税反映後）", s: 3 }, "", "", "", "", num(b.shoppingNet, 6), fx(b.shoppingNet, 7), ""]);

    const sheets = [
      { name: en ? "Overview" : "旅の概要", freezeTopRow: false, cols: [30, 56], rows: overviewRows },
      { name: en ? "Daily Schedule" : "日別スケジュール", freezeTopRow: true, cols: [6, 12, 6, 18, 44, 42, 34, 13, 13, 13, 14, 14, 13, 15, 42, 46], rows: schedRows },
      { name: en ? "Hourly Time Slots" : "時間帯別プラン", freezeTopRow: true, cols: [6, 12, 9, 9, 14, 30, 54], rows: slotRows },
      { name: en ? "Hotels & Stays" : "宿泊ホテル", freezeTopRow: true, cols: [7, 16, 36, 13, 22, 8, 15, 15, 14, 38, 46, 28], rows: hotelRows },
      { name: en ? "Budget & Rail Pass" : "予算・鉄道パス", freezeTopRow: true, cols: [38, 22, 18, 54], rows: budgetRows },
      { name: en ? "Gourmet Guide" : "グルメ案内", freezeTopRow: true, cols: [22, 36, 36, 14, 38, 20, 48, 34, 38], rows: foodRows },
      { name: en ? "Transit & Guides" : "交通PDF・観光ガイド", freezeTopRow: true, cols: [18, 24, 22, 42, 52, 34], rows: guideRows },
      { name: en ? "Shopping List" : "買い物リスト", freezeTopRow: true, cols: [10, 32, 26, 13, 8, 14, 14, 32], rows: shopRows }
    ];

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
