// Preset Catalog Metadata, Shared Bilingual Builders & Blank Trip Generator

window.PRESET_CATALOG_META = [
  { id: "tohoku22", seasonEn: "Autumn", seasonJa: "秋", days: 22, labelEn: "[Autumn] Tohoku, Nikko & Tokyo (22 days)", labelJa: "[秋] 東北・日光・東京 (22日間)" },
  { id: "hokuriku8", seasonEn: "Winter", seasonJa: "冬", days: 8, labelEn: "[Winter] Hokuriku: Tokyo, Kanazawa, Shirakawa-go, Takayama & Kaga Onsen (8 days)", labelJa: "[冬] 北陸・飛騨：東京・金沢・白川郷・五箇山・高山・加賀温泉 (8日間)" },
  { id: "hokkaido7", seasonEn: "Summer", seasonJa: "夏", days: 7, labelEn: "[Summer] Hokkaido Only: Sapporo, Otaru, Furano, Noboribetsu Onsen & Hakodate (7 days)", labelJa: "[夏] 北海道のみ：札幌・小樽・富良野・登別温泉・函館 (7日間)" },
  { id: "kyushu8", seasonEn: "Spring", seasonJa: "春", days: 8, labelEn: "[Spring] Kyushu Only & Hot Springs: Fukuoka, Beppu, Yufuin, Kurokawa Onsen & Kumamoto (8 days)", labelJa: "[春] 九州のみ＆名湯巡り：福岡・別府・由布院・黒川温泉・熊本 (8日間)" },
  { id: "kansaiHiroshima8", seasonEn: "Autumn", seasonJa: "秋", days: 8, labelEn: "[Autumn] Kyoto-Osaka-Kobe-Hiroshima (8 days)", labelJa: "[秋] 京都・大阪・神戸・広島 (8日間)" },
  { id: "okinawa7", seasonEn: "Summer", seasonJa: "夏", days: 7, labelEn: "[Summer] Okinawa Island (7 days)", labelJa: "[夏] 沖縄アイランド周遊（本島＆石垣・竹富島）(7日間)" },
  { id: "goldenRoute", seasonEn: "Autumn", seasonJa: "秋", days: 10, labelEn: "[Autumn] Golden Route: Tokyo, Mt. Fuji, Kyoto & Osaka (10 days)", labelJa: "[秋] ゴールデンルート：東京・富士山・京都・大阪 (10日間)" },
  { id: "tokyoKobe11", seasonEn: "Spring", seasonJa: "春", days: 11, labelEn: "[Spring] Tokyo to Kobe: Tokaido Sakura & Hidden Gems (11 days)", labelJa: "[春] 東京〜神戸：東海道桜＆隠れ名所 (11日間)" }
];

(function() {
  const DOW_EN = window.DOW_EN || ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DOW_JA = window.DOW_JA || ["日", "月", "火", "水", "木", "金", "土"];

  function addDaysYmd(baseYmd, offset) {
    return window.addDaysYmd(baseYmd, offset);
  }

  function buildBilingualDays(startDate, specs) {
    const enDays = [];
    const jaDays = [];
    specs.forEach((s, i) => {
      const info = addDaysYmd(startDate, i);
      const common = {
        day: i + 1,
        date: info.ymd,
        stay: s.stay || 0,
        travelBase: s.travelBase || 0,
        travelActualAdd: s.travelActualAdd || 0,
        ...(s.airfareJpy != null ? { airfareJpy: s.airfareJpy } : {}),
        fun: s.fun || 0,
        hotelUrl: s.hotelUrl || "",
        passCovered: !!s.passCovered,
        needsAttention: !!s.needsAttention,
        jrOnly: s.jrOnly || 0,
        totalAllLegs: s.totalAllLegs != null ? s.totalAllLegs : (s.jrOnly || 0)
      };
      enDays.push(Object.assign({}, common, {
        dow: DOW_EN[info.dowIdx],
        region: s.regEn,
        routeJp: s.titleEn,
        routeEn: s.subEn,
        hotel: s.hotelEn,
        legs: s.legsEn.slice(),
        tip: s.tipEn
      }));
      jaDays.push(Object.assign({}, common, {
        dow: DOW_JA[info.dowIdx],
        region: s.regJa,
        routeJp: s.titleJa,
        routeEn: s.subJa,
        hotel: s.hotelJa,
        legs: s.legsJa.slice(),
        tip: s.tipJa
      }));
    });
    return { enDays, jaDays };
  }

  function buildBilingualHotelMeta(startDate, specs) {
    const normKey = typeof window.normalizeHotelKey === "function"
      ? window.normalizeHotelKey
      : (s => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " "));
    const enHotelMeta = {};
    const jaHotelMeta = {};
    const enStayBookingRefs = {};
    const jaStayBookingRefs = {};
    (specs || []).forEach(h => {
      if (!h) return;
      const ci = addDaysYmd(startDate, h.startDay - 1).ymd;
      const kEn = normKey(h.nameEn);
      if (kEn) {
        const prevEn = enHotelMeta[kEn] || { url: "", access: "", highlights: "" };
        enHotelMeta[kEn] = {
          url: String(h.url || prevEn.url || "").trim(),
          access: String(h.accEn || prevEn.access || "").trim(),
          highlights: String(h.hiEn || prevEn.highlights || "").trim()
        };
        if (ci && h.noteEn && String(h.noteEn).trim()) {
          enStayBookingRefs[`${ci}|${kEn}`] = String(h.noteEn).trim();
        }
      }
      const kJa = normKey(h.nameJa);
      if (kJa) {
        const prevJa = jaHotelMeta[kJa] || { url: "", access: "", highlights: "" };
        jaHotelMeta[kJa] = {
          url: String(h.url || prevJa.url || "").trim(),
          access: String(h.accJa || prevJa.access || "").trim(),
          highlights: String(h.hiJa || prevJa.highlights || "").trim()
        };
        if (ci && h.noteJa && String(h.noteJa).trim()) {
          jaStayBookingRefs[`${ci}|${kJa}`] = String(h.noteJa).trim();
        }
      }
    });
    return { enHotelMeta, jaHotelMeta, enStayBookingRefs, jaStayBookingRefs };
  }

  function buildPrep(customItems) {
    const baseEn = [
      { id: "p1", title: "Complete Visit Japan Web (Immigration & Customs QR)", sub: "Register flights and hotel details before departure" },
      { id: "p2", title: "Prepare IC Card (Suica / PASMO / ICOCA) or Apple Wallet Suica", sub: "Load ¥3,000–¥5,000 for effortless metro, bus, and convenience store payments" },
      { id: "p3", title: "Confirm Hotel Check-in Times & Luggage Forwarding", sub: "Contact ryokans at least 3 days ahead if using station pickup shuttles" },
      { id: "p4", title: "Save Official City Metro & Bus PDF Maps (Tab 7)", sub: "Keep offline PDF route maps ready on your phone" }
    ];
    const baseJa = [
      { id: "p1", title: "Visit Japan Web 登録（入国審査・税関QR）", sub: "出発前にフライト・宿泊先情報を登録" },
      { id: "p2", title: "交通系ICカード（Suica / PASMO / ICOCA）準備", sub: "地下鉄・路線バス用に事前チャージ（モバイルSuicaも便利）" },
      { id: "p3", title: "宿泊ホテル・旅館のチェックイン時刻＆送迎予約確認", sub: "送迎バス利用時は宿泊3日前までに要連絡" },
      { id: "p4", title: "主要都市の公式地下鉄・バス路線図PDF（タブ7）を保存", sub: "スマホに公式路線図PDFを保存しておくと現地移動が快適" }
    ];
    if (customItems) {
      return { en: customItems.en.concat(baseEn), ja: customItems.ja.concat(baseJa) };
    }
    return { en: baseEn, ja: baseJa };
  }

  window.PRESET_HELPERS = {
    addDaysYmd,
    buildBilingualDays,
    buildBilingualHotelMeta,
    buildPrep
  };

  window.buildBlankTripPayload = function(opts) {
    const o = opts || {};
    const start = /^\d{4}-\d{2}-\d{2}$/.test(String(o.startDate || "").trim()) ? String(o.startDate).trim() : "2027-04-01";
    const daysCount = Math.max(1, Math.min(60, parseInt(o.daysCount, 10) || 7));
    const descEn = String(o.titleEn || "").trim() || "Custom Japan Itinerary";
    const descJa = String(o.titleJa || "").trim() || (o.titleEn ? descEn : "カスタム日本旅行プラン");
    const costMode = o.costMode === "estimate" ? "estimate" : "blank";
    const emptySlots = o.emptySlots !== false;

    if (Array.isArray(o.cities) && o.cities.length === 0 && costMode === "blank" && emptySlots) {
      const blankData = () => ({
        days: Array.from({ length: daysCount }, (_, i) => window.createTripDay({
          day: i + 1, region: "", timeSlots: [], airfareJpy: 0
        })),
        hotelMeta: {}, stayBookingRefs: {}, food: [], access: [], guides: [], prep: []
      });
      const dataEn = blankData(), dataJa = blankData();
      const range = window.reindexDayDates(dataEn.days, dataJa.days, o.startDate === "" ? "" : start);
      return {
        id: "__draft__", ...range, titleEn: descEn, titleJa: descJa, subtitleEn: "", subtitleJa: "",
        selectedPassId: "none", passStartDay: 1, dataEn, dataJa
      };
    }
    const wizardList = Array.isArray(window.WIZARD_CITIES) ? window.WIZARD_CITIES : [];
    const resolveCityMeta = (raw) => {
      const q = String(raw || "").trim();
      const found = wizardList.find(c =>
        c.key.toLowerCase() === q.toLowerCase() ||
        c.regEn.toLowerCase() === q.toLowerCase() ||
        c.regJa === q
      );
      if (found) return found;

      const resolvedStops = typeof window.resolveLocationInputStops === "function"
        ? window.resolveLocationInputStops(q)
        : [];
      const stop = resolvedStops[0] || null;
      const defH = typeof window.resolveDefaultHotelForLocation === "function"
        ? window.resolveDefaultHotelForLocation(q)
        : null;
      const packKey = (stop && !stop.isPrefFallback && stop.cityKey && window.CITY_CATALOGS && window.CITY_CATALOGS[stop.cityKey])
        ? stop.cityKey
        : ((stop && stop.prefId && window.PREFECTURE_CATALOGS && window.PREFECTURE_CATALOGS[stop.prefId]) ? stop.prefId : "Tokyo");

      return {
        key: q || "Tokyo",
        regEn: stop ? stop.nameEn : (q || "Tokyo"),
        regJa: stop ? stop.nameJa : (q || "東京"),
        hotelEn: (defH && defH.nameEn) || `${q || "Custom"} Hotel`,
        hotelJa: (defH && defH.nameJa) || `${q || "カスタム"} ホテル`,
        foodKeys: [packKey],
        accessKeys: [packKey],
        guideKeys: [packKey]
      };
    };

    const rawCities = Array.isArray(o.cities) && o.cities.length > 0 ? o.cities : ["Tokyo"];
    const selectedCities = rawCities.slice(0, daysCount).map(resolveCityMeta);

    const nightsTotal = Math.max(0, daysCount - 1);
    const dayCityList = [];
    const hotelBlocks = [];

    if (daysCount === 1) {
      dayCityList.push({ city: selectedCities[0], isBlockStart: false, prevCity: null });
    } else {
      const overnight = selectedCities.slice(0, nightsTotal);
      const baseN = Math.floor(nightsTotal / overnight.length);
      const remN = nightsTotal % overnight.length;

      let cursorDay = 1;
      overnight.forEach((city, idx) => {
        const n = baseN + (idx < remN ? 1 : 0);
        const prev = idx > 0 ? selectedCities[idx - 1] : null;
        const defH = typeof window.resolveDefaultHotelForLocation === "function"
          ? window.resolveDefaultHotelForLocation(city.regEn)
          : null;
        hotelBlocks.push({
          startDay: cursorDay,
          nights: n,
          rate: costMode === "estimate" ? ((defH && defH.perNightJpy) || 12000) : 0,
          nameEn: (defH && defH.nameEn) || city.hotelEn,
          nameJa: (defH && defH.nameJa) || city.hotelJa,
          regEn: city.regEn,
          regJa: city.regJa,
          url: (defH && defH.url) || "",
          accEn: (defH && defH.accessEn) || `Near main station (${city.regEn})`,
          accJa: (defH && defH.accessJa) || `主要駅周辺（${city.regJa}）`,
          hiEn: `${(defH && defH.stars) ? `${defH.stars}★ curated pick — e` : "E"}dit hotel name, rate, booking ref & official URL anytime.`,
          hiJa: "厳選3〜4つ星ホテル・料金・予約番号・公式URLを自由に編集できます。"
        });
        for (let k = 0; k < n; k++) {
          dayCityList.push({ city, isBlockStart: k === 0 && idx > 0, prevCity: prev });
        }
        cursorDay += n;
      });
      const lastCity = selectedCities[selectedCities.length - 1];
      const prevCity = overnight[overnight.length - 1];
      dayCityList.push({ city: lastCity, isBlockStart: prevCity !== lastCity, prevCity });
    }

    const specs = [];
    for (let i = 0; i < daysCount; i++) {
      const entry = dayCityList[i] || { city: selectedCities[0], isBlockStart: false, prevCity: null };
      const city = entry.city;
      const isFirst = i === 0;
      const isLast = i === daysCount - 1;
      const isTransfer = entry.isBlockStart && entry.prevCity;

      let titleEn, titleJa;
      if (isFirst && daysCount === 1) {
        titleEn = `${city.regEn}: Arrival & Day Exploration`;
        titleJa = `${city.regJa}：到着＆日帰り観光`;
      } else if (isFirst) {
        titleEn = `Arrive Japan → ${city.regEn} Check-In & Exploration`;
        titleJa = `到着 → ${city.regJa} チェックイン＆散策`;
      } else if (isLast) {
        titleEn = (isTransfer ? entry.prevCity.regEn + " → " : "") + `${city.regEn}: Final Morning → Airport Departure`;
        titleJa = (isTransfer ? entry.prevCity.regJa + " → " : "") + `${city.regJa}：最終ショッピング → 空港出発帰国`;
      } else if (isTransfer) {
        titleEn = `${entry.prevCity.regEn} → ${city.regEn} Transit & Sightseeing`;
        titleJa = `${entry.prevCity.regJa} → ${city.regJa} 移動＆観光`;
      } else {
        titleEn = `${city.regEn} Exploration & Dining`;
        titleJa = `${city.regJa} 終日観光＆ご当地グルメ`;
      }

      const cityDefH = typeof window.resolveDefaultHotelForLocation === "function"
        ? window.resolveDefaultHotelForLocation(city.regEn)
        : null;
      let stay = 0, travelBase = 0, fun = 0, jrOnly = 0, totalAllLegs = 0;
      let legsEn = [], legsJa = [];
      if (costMode === "estimate") {
        stay = isLast ? 0 : ((cityDefH && cityDefH.perNightJpy) || 12000);
        fun = 9000;
        if (isFirst || isLast) {
          travelBase = 45000;
          jrOnly = 1500;
          totalAllLegs = 1500;
        } else if (isTransfer) {
          travelBase = 5000;
          jrOnly = 5000;
          totalAllLegs = 5000;
          legsEn = [`${entry.prevCity.regEn} → ${city.regEn} Transit (¥5,000 est.)`];
          legsJa = [`${entry.prevCity.regJa} → ${city.regJa} 鉄道移動（約¥5,000）`];
        } else {
          travelBase = 1500;
          jrOnly = 1500;
          totalAllLegs = 1500;
        }
      }

      specs.push({
        regEn: city.regEn,
        regJa: city.regJa,
        titleEn,
        titleJa,
        subEn: isLast ? "Check out, last-minute shopping & airport transfer" : "Edit daily highlight, budget & time slots inline",
        subJa: isLast ? "チェックアウト・お土産購入・空港アクセス" : "スケジュール・金額・時間帯をこの画面から直接編集できます",
        stay,
        travelBase,
        travelActualAdd: 0,
        airfareJpy: (isFirst || isLast) ? Math.max(0, travelBase - totalAllLegs) : 0,
        fun,
        hotelEn: isLast ? "Departure Day" : ((cityDefH && cityDefH.nameEn) || city.hotelEn),
        hotelJa: isLast ? "帰国・出発日" : ((cityDefH && cityDefH.nameJa) || city.hotelJa),
        hotelUrl: isLast ? "" : ((cityDefH && cityDefH.url) || ""),
        jrOnly,
        totalAllLegs,
        legsEn,
        legsJa,
        tipEn: "Edit Region or Route above to update the Map, then click Sync Guides & Gourmet for regional recommendations.",
        tipJa: "エリア・ルートを変更すると全国マップが連動します。ガイド・グルメタブの自動取得も利用できます。"
      });
    }

    const { enDays, jaDays } = buildBilingualDays(start, specs);
    const range = window.reindexDayDates(enDays, jaDays, o.startDate === "" ? "" : start);
    if (emptySlots) {
      enDays.forEach(d => { d.timeSlots = []; });
      jaDays.forEach(d => { d.timeSlots = []; });
    }

    const { enHotelMeta, jaHotelMeta, enStayBookingRefs, jaStayBookingRefs } = hotelBlocks.length > 0
      ? buildBilingualHotelMeta(start, hotelBlocks)
      : { enHotelMeta: {}, jaHotelMeta: {}, enStayBookingRefs: {}, jaStayBookingRefs: {} };

    const foodKeys = Array.from(new Set(selectedCities.flatMap(c => c.foodKeys || ["Tokyo"])));
    const accessKeys = Array.from(new Set(selectedCities.flatMap(c => c.accessKeys || ["Tokyo"])));
    const guideKeys = Array.from(new Set(selectedCities.flatMap(c => c.guideKeys || ["Tokyo"])));
    const gList = window.buildGourmetListFromLocations(foodKeys);
    const aList = window.buildAccessListFromKeys(accessKeys);
    const gdList = window.buildGuidesListFromKeys(guideKeys);
    const prep = buildPrep();
    const cityTrail = selectedCities.map(c => c.regEn).join(" → ");
    const cityTrailJa = selectedCities.map(c => c.regJa).join(" → ");

    return {
      id: "__draft__",
      ...range,
      titleEn: descEn,
      titleJa: descJa,
      subtitleEn: `Custom ${daysCount}-day route (${cityTrail}) • Built in New Trip Wizard`,
      subtitleJa: `カスタム${daysCount}日間プラン（${cityTrailJa}）• 自由に編集可能`,
      selectedPassId: "none",
      passStartDay: 1,
      dataEn: { days: enDays, hotelMeta: enHotelMeta, stayBookingRefs: enStayBookingRefs, food: gList.en, access: aList.en, guides: gdList.en, prep: prep.en },
      dataJa: { days: jaDays, hotelMeta: jaHotelMeta, stayBookingRefs: jaStayBookingRefs, food: gList.ja, access: aList.ja, guides: gdList.ja, prep: prep.ja }
    };
  };
})();
