// Pure sheet builders. The export service supplies a localized snapshot and cell formatters.
(function() {
  const link=(href,label)=>href ? {v:label || href,href} : "";
  function overview({ en, prepDone, prepList, fullTitle, subtitle, sInfo, startStr, endStr, daysList, intCell, b, cCode, rate, num, fx, rail, hotelsList }) {
    const doneCount = prepList.filter(p => prepDone && prepDone[p.id]).length;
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
      [{ v: en ? "Final Grand Total (JPY)" : `最終総合計 (円)`, s: 3 }, num(b.finalGrandTotalGroup, 6)],
      [{ v: en ? `Final Grand Total (${cCode})` : `最終総合計 (${cCode})`, s: 3 }, fx(b.finalGrandTotalGroup, 7)],
      [{ v: en ? "Per-Person Average (JPY)" : "1名あたり総額 (円)", s: 3 }, num(b.perPaxFinal, 4)],
      [{ v: en ? "Active Rail Pass" : "選択中の鉄道パス", s: 3 }, rail ? (en ? rail.passObj.nameEn : rail.passObj.nameJa) : "None"],
      [{ v: en ? "Hotels Count / Checklist Progress" : "宿泊拠点・チェックリスト", s: 3 }, `${hotelsList.length} ${en ? "Bases" : "拠点"} / ${doneCount}/${prepList.length} ${en ? "Ready" : "完了"}`]
    ];
    if (prepList.length) {
      overviewRows.push([], [{v:en?"Checklist":"チェックリスト",s:1},{v:en?"Details":"詳細",s:1}]);
      for (const task of prepList) {
        const title=(prepDone[task.id]?"✓ ":"□ ")+task.title;
        overviewRows.push([task.url ? link(task.url,title) : title,task.sub || ""]);
      }
    }
    return { name: en ? "Overview" : "旅の概要", freezeTopRow: false, cols: [34, 68], rows: overviewRows };
  }

  function schedule({ en, cCode, daysList, b, intCell, num, fx }) {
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
      en ? "Incl. local extra (JPY)" : "追加交通費 内数(円)",
      en ? "Transit Legs" : "移動区間",
      en ? "Traveler Tip" : "メモ・予約ヒント"
    ]];
    let sStay = 0, sTravel = 0, sFun = 0, sJr = 0, sUnbooked = 0;
    daysList.forEach(dayObj => {
      const {stay, travel, fun, total:tot, extra:add} = window.dayEstimate(dayObj,b);
      const jr = (Number(dayObj.jrOnly) || 0) * b.personMult;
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
      { v: `${daysList.length} ${en ? "Days · Group" : "日間の総額"}`, s: 3 },
      "", "",
      num(sStay, 6), num(sTravel, 6), num(sFun, 6), num(sStay + sTravel + sFun, 6), fx(sStay + sTravel + sFun, 7),
      num(sJr, 6), num(sUnbooked, 6), "", ""
    ]);
    return { name: en ? "Daily Schedule" : "日別スケジュール", freezeTopRow: true, cols: [6, 12, 6, 18, 44, 42, 34, 13, 13, 13, 14, 14, 13, 15, 42, 46], rows: schedRows };
  }

  function slots({ en, daysList, intCell, planLinks }) {
    const slotRows = [[
      en ? "Day" : "日",
      en ? "Date" : "日付",
      en ? "Start" : "開始",
      en ? "End" : "終了",
      en ? "Category" : "種別",
      en ? "From -> To" : "移動・場所",
      en ? "Activity Description" : "詳細内容",
      en ? "Place" : "場所", en ? "Map" : "地図", en ? "Reference" : "参考URL",
      en ? "Website" : "公式サイト", en ? "Tabelog" : "食べログ"
    ]];
    daysList.forEach(dayObj => {
      (dayObj.timeSlots || []).forEach(sl => {
        const links=planLinks(sl,dayObj);
        slotRows.push([
          intCell(dayObj.day),
          dayObj.date || "",
          sl.timeFrom || "",
          sl.timeTo || "",
          sl.category || "other",
          [...new Set([sl.locFrom,sl.locTo].filter(Boolean))].join(" → "),
          sl.desc || "", sl.placeName || "",
          link(links.googleMapsUrl,en?"Open map":"地図を表示"),link(links.refUrl,en?"Reference":"参考資料"),
          link(links.officialUrl,en?"Website":"公式サイト"),link(links.tabelogUrl,en?"Tabelog":"食べログ")
        ]);
      });
    });
    return { name: en ? "Hourly Time Slots" : "時間帯別プラン", freezeTopRow: true, cols: [6, 13, 9, 9, 14, 30, 54, 30, 15, 15, 15, 15], rows: slotRows };
  }

  function hotels({ en, cCode, hotelsList, b, intCell, num, fx }) {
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
      en ? "Official URL" : "公式サイト",
      en ? "Booking reference" : "予約番号"
    ]];
    let hNights = 0, hTot = 0;
    hotelsList.forEach((h, idx) => {
      hNights += Number(h.nights) || 0;
      const cost = (Number(h.totalJpy) || 0) * b.stayMult;
      hTot += cost;
      hotelRows.push([
        intCell(h.order || idx + 1),
        h.region || "",
        h.name || "",
        h.checkIn || "",
        h.checkOut || "",
        intCell(h.nights),
        num(cost / Math.max(h.nights,1)),
        num(cost),
        fx(cost),
        h.access || "",
        h.highlights || "",
        link(h.url),
        h.bookingNote || ""
      ]);
    });
    hotelRows.push([
      { v: en ? "TOTAL" : "合計", s: 3 }, "", "", "", "", intCell(hNights), "", num(hTot, 6), fx(hTot, 7), "", "", "", ""
    ]);
    return { name: en ? "Hotels & Stays" : "宿泊ホテル", freezeTopRow: true, cols: [7, 16, 36, 13, 13, 8, 15, 15, 14, 38, 46, 28, 26], rows: hotelRows };
  }

  function budget({ en, cCode, num, b, fx, hotelsList, passName, merged, shopList, rail, daysList }) {
    const budgetRows = [
      [{ v: en ? "Category" : "費用区分", s: 1 }, { v: "JPY", s: 1 }, { v: cCode, s: 1 }, { v: en ? "Notes" : "備考", s: 1 }],
      [{ v: en ? "Accommodation" : "宿泊費", s: 3 }, num(b.stayGroup), fx(b.stayGroup), `${hotelsList.length} ${en ? "bases" : "拠点"}`],
      [{ v: en ? "Ground & Air Transit" : "交通費・航空券", s: 3 }, num(b.travelGroup), fx(b.travelGroup), en ? "Schedule baseline travel" : "日程表の交通費計"],
      ...(b.railPassGroup > 0 ? [[{ v: passName, s: 3 }, num(b.railPassGroup), fx(b.railPassGroup), en ? "Synced from rail passes" : "鉄道パス連動"]] : []),
      [{ v: en ? "Dining & Attractions" : "食事・観光・体験", s: 3 }, num(b.funGroup), fx(b.funGroup), en ? "Meals, activities & tickets" : "グルメ・ロープウェイ・入場料"],
      [{ v: en ? "Unmerged Local Transit" : "未合算現地交通費", s: 3 }, num(b.unmergedTransitGroup), fx(b.unmergedTransitGroup), merged ? (en ? "Already merged into days" : "日程表に合算済") : (en ? "Pending merge" : "未合算分")],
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
    return { name: en ? "Budget & Rail Pass" : "予算・鉄道パス", freezeTopRow: true, cols: [38, 22, 18, 54], rows: budgetRows };
  }

  function food({ en, foodList }) {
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
      const tbLink = f.tabelogUrl;
      foodRows.push([f.region || "", f.dish || "", f.place || "", f.tabelogScore || "", f.transitText || "", f.sourceTag || "", f.note || "", link(f.url), link(tbLink)]);
    });
    return { name: en ? "Gourmet Guide" : "グルメ案内", freezeTopRow: true, cols: [22, 36, 36, 14, 38, 20, 48, 34, 38], rows: foodRows };
  }

  function guides({ en, accessList, guidesList }) {
    const guideRows = [[
      en ? "Type" : "種別",
      en ? "Area" : "エリア",
      en ? "Scope / Day" : "対象日・区間",
      en ? "Title" : "名称",
      en ? "Details" : "詳細メモ",
      en ? "Official URL" : "公式URL"
    ]];
    accessList.forEach(a => {
      guideRows.push([en ? "Transit / PDF" : "交通・路線図", a.area || "", a.day || "", a.place || "", a.note || "", link(a.url)]);
    });
    guidesList.forEach(g => {
      guideRows.push([en ? "Sightseeing Guide" : "観光ガイド", g.area || "", g.day || "", g.location || "", g.note || "", link(g.url)]);
    });
    return { name: en ? "Transit & Guides" : "交通PDF・観光ガイド", freezeTopRow: true, cols: [18, 24, 22, 42, 52, 34], rows: guideRows };
  }

  function shopping({ en, cCode, shopList, num, intCell, fx, b }) {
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
        shopRows.push([it.bought ? "YES" : "NO", it.name || "", it.store || "", num(p), intCell(q), num(sub), fx(sub), link(it.url)]);
      });
    }
    shopRows.push([{ v: en ? "Net Shopping Total" : "買い物合計（免税反映後）", s: 3 }, "", "", "", "", num(b.shoppingNet, 6), fx(b.shoppingNet, 7), ""]);
    return { name: en ? "Shopping List" : "買い物リスト", freezeTopRow: true, cols: [10, 32, 26, 13, 8, 14, 14, 32], rows: shopRows };
  }

  const builders = [overview, schedule, slots, hotels, budget, food, guides, shopping];
  window.buildTripSheets = context => builders.map(build => build(context));
})();
