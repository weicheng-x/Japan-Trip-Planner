// Pure Rail Pass & Ground Transport Optimizer Domain Engine (zero DOM, zero window.state)

(function() {
  const REGION_TEXT_MAP = [
    ["okinawa", "Okinawa"], ["ishigaki", "Okinawa"], ["taketomi", "Okinawa"], ["naha", "Okinawa"], ["沖縄", "Okinawa"], ["石垣", "Okinawa"],
    ["kyushu", "Kyushu"], ["fukuoka", "Kyushu"], ["hakata", "Kyushu"], ["beppu", "Kyushu"], ["yufuin", "Kyushu"], ["kumamoto", "Kyushu"], ["kurokawa", "Kyushu"], ["sasebo", "Kyushu"], ["nagasaki", "Kyushu"], ["kagoshima", "Kyushu"], ["ibusuki", "Kyushu"], ["miyazaki", "Kyushu"], ["takachiho", "Kyushu"], ["aso", "Kyushu"], ["kirishima", "Kyushu"], ["fukutsu", "Kyushu"], ["kozakibana", "Kyushu"], ["sata", "Kyushu"], ["九州", "Kyushu"], ["福岡", "Kyushu"], ["博多", "Kyushu"], ["別府", "Kyushu"], ["由布院", "Kyushu"], ["熊本", "Kyushu"], ["佐世保", "Kyushu"], ["長崎", "Kyushu"], ["鹿児島", "Kyushu"], ["指宿", "Kyushu"], ["宮崎", "Kyushu"], ["高千穂", "Kyushu"], ["阿蘇", "Kyushu"], ["霧島", "Kyushu"], ["福津", "Kyushu"], ["佐多", "Kyushu"],
    ["hokkaido", "Hokkaido"], ["sapporo", "Hokkaido"], ["otaru", "Hokkaido"], ["hakodate", "Hokkaido"], ["noboribetsu", "Hokkaido"], ["furano", "Hokkaido"], ["北海道", "Hokkaido"], ["札幌", "Hokkaido"], ["小樽", "Hokkaido"], ["函館", "Hokkaido"], ["富良野", "Hokkaido"], ["登別", "Hokkaido"],
    ["hiroshima", "Chugoku"], ["miyajima", "Chugoku"], ["chugoku", "Chugoku"], ["okayama", "Chugoku"], ["広島", "Chugoku"], ["宮島", "Chugoku"],
    ["kansai", "Kansai"], ["kyoto", "Kansai"], ["osaka", "Kansai"], ["kobe", "Kansai"], ["nara", "Kansai"], ["himeji", "Kansai"], ["arima", "Kansai"], ["関西", "Kansai"], ["京都", "Kansai"], ["大阪", "Kansai"], ["神戸", "Kansai"], ["姫路", "Kansai"],
    ["kanazawa", "Chubu"], ["takayama", "Chubu"], ["shirakawa", "Chubu"], ["hokuriku", "Chubu"], ["kaga", "Chubu"], ["chubu", "Chubu"], ["fuji", "Chubu"], ["hakone", "Chubu"], ["nagoya", "Chubu"], ["金沢", "Chubu"], ["高山", "Chubu"], ["白川郷", "Chubu"], ["加賀", "Chubu"], ["富士", "Chubu"], ["箱根", "Chubu"],
    ["tohoku", "Tohoku"], ["aomori", "Iwate-Aomori"], ["morioka", "Iwate-Aomori"], ["hirosaki", "Iwate-Aomori"], ["sendai", "Miyagi"], ["yamagata", "Yamagata"], ["tendo", "Yamagata"], ["fukushima", "Tohoku"], ["nikko", "Tochigi-Ibaraki"], ["東北", "Tohoku"], ["青森", "Iwate-Aomori"], ["盛岡", "Iwate-Aomori"], ["仙台", "Miyagi"], ["山形", "Yamagata"], ["日光", "Tochigi-Ibaraki"],
    ["tokyo", "Tokyo"], ["shinjuku", "Tokyo"], ["asakusa", "Tokyo"], ["haneda", "Tokyo"], ["narita", "Tokyo"], ["東京", "Tokyo"], ["新宿", "Tokyo"], ["成田", "Tokyo"], ["羽田", "Tokyo"]
  ];

  const regionPatterns = REGION_TEXT_MAP.map(([key, region]) => [
    /[a-z]/i.test(key) ? new RegExp("\\b" + key + "\\b", "i") : new RegExp(key), region
  ]);

  function addRegionHints(text, out) {
    const clean = text.replace(/東京都/g, "東京");
    for (const [pattern, region] of regionPatterns) if (pattern.test(clean)) out.add(region);
  }

  function resolveDeps(deps) {
    const d = deps || {};
    return {
      getPrefectureById: d.getPrefectureById || window.getPrefectureById,
      resolveLocationInputStops: d.resolveLocationInputStops || window.resolveLocationInputStops,
      stripFalsePositivePlaces: d.stripFalsePositivePlaces || window.stripFalsePositivePlaces,
      findMatchingGazetteerStops: d.findMatchingGazetteerStops || window.findMatchingGazetteerStops
    };
  }

  function addStopsRegions(stops, out, getPrefById) {
    (stops || []).forEach(g => {
      if (g.regionKey) {
        out.add(g.regionKey);
      } else if (g.prefId && typeof getPrefById === "function") {
        const p = getPrefById(g.prefId);
        if (p && p.regionKey) out.add(p.regionKey);
      }
    });
  }

  function getDayRegions(d, deps) {
    const out = new Set();
    if (!d) return out;
    const rDeps = resolveDeps(deps);
    const regText = String(d.region || "").trim();
    const regStops = (regText && typeof rDeps.resolveLocationInputStops === "function")
      ? rDeps.resolveLocationInputStops(regText)
      : [];
    addStopsRegions(regStops, out, rDeps.getPrefectureById);

    if (d._regionOverridden && regStops.length > 0) {
      if (!out.size) addRegionHints(regText, out);
      return out;
    }

    const rawBase = `${d.region || ""} ${d.routeJp || ""} ${d.hotel || ""}`;
    const cleaned = typeof rDeps.stripFalsePositivePlaces === "function"
      ? rDeps.stripFalsePositivePlaces(rawBase)
      : rawBase.replace(/\bhotel\s+nikko\b/gi, " ");
    if (typeof rDeps.findMatchingGazetteerStops === "function") {
      addStopsRegions(rDeps.findMatchingGazetteerStops(cleaned), out, rDeps.getPrefectureById);
    }
    addRegionHints(cleaned, out);
    return out;
  }

  function dayMatchesPassScope(d, dayRegs, passObj) {
    if (!passObj || !passObj.days) return false;
    if (Array.isArray(passObj.excludeKeywords) && passObj.excludeKeywords.length > 0) {
      const text = `${d.routeJp || ""} ${d.routeEn || ""} ${(d.legs || []).join(" ")}`.toLowerCase();
      if (passObj.excludeKeywords.some(kw => text.includes(String(kw).toLowerCase()))) {
        return false;
      }
    }
    if (Array.isArray(passObj.eligibleRegions) && passObj.eligibleRegions.length > 0) {
      if (dayRegs.size === 0) return false;
      const allInEligible = Array.from(dayRegs).every(r => passObj.eligibleRegions.includes(r));
      if (!allInEligible) return false;
    }
    if (passObj.nonJr) {
      const legText = [d.routeJp,...(d.legs || []),...(d.transitLegs||[]).map(l=>[l.operator,l.line].join(" "))].join(" ").toLowerCase();
      const kws = passObj.nonJrKeywords || [];
      return kws.length === 0 || kws.some(kw => legText.includes(kw));
    }
    return true;
  }

  // Regional passes can exclude a specific line even when both stations are in scope.
  // For mixed days only use itemized, reconciled JR fares. Unknown splits get no credit.
  const tokaido = /t[oō]kaid[oō][\s-]*shinkansen|東海道新幹線/i;
  // 36+3 has a separate express/Green charge even with a JR Kyushu pass.
  // Match the itemized supplement only, leaving the basic fare eligible.
  const greenSupplement = /36\s*(?:\+|plus|ぷらす)\s*3\s*(?:green supplement|特急・グリーン料金)/i;
  function jrDeductions(d,pass,jr) {
    const result={excludedJr:0,pendingJr:0};
    if (!jr || pass.nonJr) return result;
    const records=window.transitLegRecords(d);
    let known=0, hasExcluded=false, hasPending=false, uncertain=false;
    records.forEach((leg,i)=>{
      const label=d.legs[i];
      const evidence=leg.line ? leg.operator+" "+leg.line : label+" "+leg.operator;
      if (leg.kind==="air") return;
      const jrFare=window.jrPortion(leg);
      const excluded=(pass.excludeTokaidoShinkansen && tokaido.test(evidence)) ||
        (pass.id?.startsWith("kyushu") && greenSupplement.test(evidence));
      const pending=jrFare>0 && window.legNeedsReview(leg,label,pass);
      known+=jrFare;
      if (excluded || pending) {
        if (!jrFare) uncertain=true;
        if (excluded) {hasExcluded=true; result.excludedJr+=jrFare;}
        else {hasPending=true; result.pendingJr+=jrFare;}
      }
    });
    if (pass.excludeTokaidoShinkansen && !hasExcluded && tokaido.test(d.routeJp+" "+d.routeEn) &&
        !records.some(l=>l.line && l.kind==="jr")) return {excludedJr:jr,pendingJr:0};
    if ((hasPending || hasExcluded) && (known!==jr || uncertain)) {
      return hasExcluded ? {excludedJr:jr,pendingJr:0} : {excludedJr:0,pendingJr:jr};
    }
    return result;
  }

  /**
   * Evaluates a single trip day against a rail pass window and regional scope.
   * @param {Object} d
   * @param {Object} passObj
   * @param {number} startDay
   * @param {number} endDay
   * @param {Set<string>} [precomputedRegs]
   * @param {Object} [deps]
   */
  window.evaluateRailDay = function(d, passObj, startDay, endDay, precomputedRegs, deps) {
    const passDays = (passObj && passObj.days) || 0;
    const jr = Math.max(0, Math.round(Number(d.jrOnly) || 0));
    const all = Math.max(jr, Math.round(Number(d.totalAllLegs) || 0));
    const nonJr = Math.max(0, all - jr);
    const inWindow = passDays > 0 && d.day >= startDay && d.day <= endDay;
    const dayRegs = precomputedRegs || getDayRegions(d, deps);
    const {excludedJr,pendingJr}=inWindow ? jrDeductions(d,passObj,jr) : {excludedJr:0,pendingJr:0};
    const scopeOk = inWindow && (!jr || passObj.nonJr || excludedJr+pendingJr < jr) && dayMatchesPassScope(d, dayRegs, passObj);

    let coveredJr = 0;
    let coveredNonJr = 0;
    let outOfPocketJr = jr;
    let outOfPocketNonJr = nonJr;
    if (passObj && passObj.nonJr) {
      if (scopeOk && nonJr > 0) {
        coveredNonJr = window.coveredLocalFare(d, passObj, nonJr);
        outOfPocketNonJr = nonJr - coveredNonJr;
      }
    } else if (scopeOk) {
      coveredJr = jr - excludedJr - pendingJr;
      outOfPocketJr = excludedJr + pendingJr;
    }
    const youPay = outOfPocketJr + outOfPocketNonJr;
    return { jr, nonJr, all, inWindow, scopeOk, excludedJr, pendingJr, coveredJr, coveredNonJr, outOfPocketJr, outOfPocketNonJr, youPay };
  };

  function buildPrecomputedDays(daysList, deps) {
    const tripRegs = new Set();
    let jrSum = 0;
    let nonJrSum = 0;
    let allSum = 0;
    const dayInfos = daysList.map(d => {
      const jr = Math.max(0, Math.round(Number(d.jrOnly) || 0));
      const all = Math.max(jr, Math.round(Number(d.totalAllLegs) || 0));
      const nonJr = Math.max(0, all - jr);
      const regs = getDayRegions(d, deps);
      regs.forEach(r => tripRegs.add(r));
      jrSum += jr;
      nonJrSum += nonJr;
      allSum += all;
      return { d, day: d.day, jr, nonJr, all, regs };
    });
    return { dayInfos, tripRegs, jrSum, nonJrSum, allSum };
  }

  // Ranking, best dates, the coverage table and synchronization must agree per day.
  function dailyCoverage(pre, passObj) {
    return pre.dayInfos.map(({d, regs}) => {
      const ev = window.evaluateRailDay(d, passObj, 1, Infinity, regs);
      return ev.coveredJr + ev.coveredNonJr;
    });
  }

  function isPassEligibleForTrip(passObj, pre, covered) {
    const required = passObj.requiresRegions;
    if (required?.length && !required.some(r => pre.tripRegs.has(r))) return false;
    return covered.some(fare => fare > 0);
  }

  function evaluatePassFromDailyCovered(pre, passObj, passPrice, startDay, dailyCovered) {
    const passDays = (passObj && passObj.days) || 0;
    const endDay = passDays > 0 ? (startDay + passDays - 1) : -1;
    let coveredTotal = 0;
    if (passDays > 0) {
      for (let i = 0; i < pre.dayInfos.length; i++) {
        const dayNum = pre.dayInfos[i].day;
        if (dayNum >= startDay && dayNum <= endDay) coveredTotal += dailyCovered[i];
      }
    }
    const isNonJr = !!(passObj && passObj.nonJr);
    const outOfPocketJrSum = isNonJr ? pre.jrSum : (pre.jrSum - coveredTotal);
    const outOfPocketNonJrSum = isNonJr ? (pre.nonJrSum - coveredTotal) : pre.nonJrSum;
    const totalWithPass = passPrice + outOfPocketJrSum + outOfPocketNonJrSum;
    const netSavings = coveredTotal - passPrice;
    return {
      jrSum: pre.jrSum,
      nonJrSum: pre.nonJrSum,
      allSum: pre.allSum,
      coveredJrSum: coveredTotal,
      outOfPocketJrSum,
      outOfPocketNonJrSum,
      totalWithPass,
      netSavings,
      startDay,
      endDay
    };
  }

  function findBestStartDayForPass(pre, passObj, passPrice, dailyCovered) {
    if (!passObj || !passObj.days || pre.dayInfos.length === 0) {
      return evaluatePassFromDailyCovered(pre, passObj || { days: 0, price: 0 }, 0, 1, dailyCovered);
    }
    let sum = 0, best = -1, start = 1;
    for (let i = dailyCovered.length - 1; i >= 0; i--) {
      sum += dailyCovered[i] - (dailyCovered[i + passObj.days] || 0);
      if (sum >= best) {
        best = sum;
        start = i + 1;
      }
    }
    return evaluatePassFromDailyCovered(pre, passObj, passPrice, start, dailyCovered);
  }

  let _railMetricsCache = null;

  /**
   * Computes rail pass savings, alternative recommendations, and precomputed day regions.
   * @param {{
   *   days: Array<Object>,
   *   catalog: Array<Object>,
   *   lang?: string,
   *   selectedPassId?: string,
   *   passStartDay?: number,
   *   customPassPrice?: number|string|null,
   *   deps?: Object
   * }} params
   * @returns {RailPassMetrics}
   */
  window.computeRailPassMetricsPure = function(params) {
    const p = params || {};
    const daysList = Array.isArray(p.days) ? p.days : [];
    const catalog = Array.isArray(p.catalog) && p.catalog.length > 0
      ? p.catalog
      : [{ id: "none", days: 0, price: 0, nameEn: "No Pass", nameJa: "パスなし" }];
    const daysSig = daysList.map(d =>
      `${d.day}|${d._regionOverridden ? 1 : 0}|${d.region || ""}|${d.routeJp || ""}|${d.routeEn || ""}|${d.hotel || ""}|${JSON.stringify(d.legs)}|${JSON.stringify(d.transitLegs)}|${Number(d.jrOnly) || 0}|${Number(d.totalAllLegs) || 0}`
    ).join(";");
    const customPriceStr = (p.customPassPrice !== null && p.customPassPrice !== undefined) ? String(p.customPassPrice) : "";
    const cacheKey = `${JSON.stringify(catalog)}|${p.lang || "en"}|${p.selectedPassId || "none"}|${p.passStartDay || 1}|${customPriceStr}|${catalog.length}|${daysSig}`;
    if (!p.deps && _railMetricsCache && _railMetricsCache.key === cacheKey) {
      return _railMetricsCache.val;
    }

    const pre = buildPrecomputedDays(daysList, p.deps);
    const passObj = catalog.find(c => c.id === (p.selectedPassId || "none")) || catalog[0];
    const passPrice = !passObj.days ? 0 : (p.customPassPrice !== null && p.customPassPrice !== undefined && p.customPassPrice !== "")
      ? Math.max(0, Math.round(Number(p.customPassPrice) || 0))
      : Math.round(Number(passObj.price) || 0);

    const maxDay = Math.max(1, daysList.length);
    const startDay = Math.max(1, Math.min(maxDay, parseInt(p.passStartDay, 10) || 1));

    const curDailyCovered = dailyCoverage(pre,passObj);
    const currentEval = evaluatePassFromDailyCovered(pre, passObj, passPrice, startDay, curDailyCovered);
    const noPassEval = evaluatePassFromDailyCovered(pre, catalog[0], 0, 1, pre.dayInfos.map(() => 0));

    const alternatives = [];
    const bestWindow = passObj.days ? findBestStartDayForPass(pre, passObj, passPrice, curDailyCovered) : null;
    let bestAlt = null;
    catalog.forEach(cand => {
      if (cand.id === "none" || cand.id === passObj.id) return;
      const covered = dailyCoverage(pre, cand);
      if (!isPassEligibleForTrip(cand, pre, covered)) return;
      const ev = findBestStartDayForPass(pre, cand, cand.price, covered);
      alternatives.push({ pass: cand, eval: ev });
      if (!bestAlt || ev.netSavings > bestAlt.eval.netSavings) {
        bestAlt = { pass: cand, eval: ev };
      }
    });

    const val = {
      passObj,
      passPrice,
      currentEval,
      noPassEval,
      bestAlt, bestWindow, alternatives,
      dayRegions: pre.dayInfos.map(info => info.regs)
    };
    if (!p.deps) _railMetricsCache = { key: cacheKey, val };
    return val;
  };

  /**
   * Computes idempotent synced daily travelBase, passCovered, and tracking fields for a day.
   * Preserves flight airfare buffers across repeated syncs and strips legacy per-day passCost
   * (rail pass cost is now tracked as a dedicated trip-level line item in Tab 4 Budget).
   * @param {Object} d
   * @param {Object} ev
   * @param {Object} passObj
   * @param {number} passPrice
   * @param {number} startDay
   * @returns {{ travelBase: number, passCovered: boolean, _syncedPassCost: number, _syncedRailYouPay: number }}
   */
  window.computeSyncedDayTravel = function(d, ev, passObj, passPrice, startDay, merged) {
    const hasPass = !!(passObj && passObj.days > 0);
    const amounts = window.transitAmounts(d, !!merged);
    return {
      ...amounts,
      travelBase: ev.youPay + amounts.airfareJpy + amounts.extraTransitJpy,
      passCovered: hasPass ? (ev.inWindow && ev.scopeOk) : false,
      _syncedPassCost: 0,
      _syncedRailYouPay: Math.round(ev.youPay)
    };
  };

  /**
   * Parses a transit leg string for an integer JPY fare and JR vs Non-JR classification.
   * @param {string} legText
   * @param {string} [explicitKind] - "auto" | "jr" | "nonJr"
   * @returns {{ fare: number, kind: "jr"|"nonJr" }}
   */
  window.parseTransitLegMeta = function(legText, explicitKind) {
    const raw = String(legText || "");
    let fare = 0;
    const yenMatch = raw.match(/=\s*[¥￥]\s*([0-9][0-9,]*)/) || raw.match(/(?:¥|￥)\s*([0-9][0-9,]*)/) || raw.match(/([0-9][0-9,]*)\s*(?:円|jpy\b)/i);
    if (yenMatch && yenMatch[1]) {
      const parsed = parseInt(yenMatch[1].replace(/,/g, ""), 10);
      if (Number.isFinite(parsed) && parsed > 0) fare = parsed;
    }
    if (explicitKind === "jr" || explicitKind === "nonJr") {
      return { fare, kind: explicitKind };
    }
    if (/\[non-jr\]|\[非jr\]/i.test(raw)) return { fare, kind: "nonJr" };
    if (/\[jr\]/i.test(raw)) return { fare, kind: "jr" };
    const nonJrRe = /non-jr|non-pass|post-pass|metro|subway|bus|ropeway|odakyu|keikyu|nankai|tobu|ferry|tram|monorail|cable|ship|taxi|私鉄|地下鉄|バス|ロープウェー|小田急|京急|南海|東武|フェリー|jr以外|パス対象外|✈️/i;
    const jrRe = /\bjr\b|shinkansen|haruka|narita express|n'ex|yamanote|thunderbird|nozomi|hikari|kodama|hayabusa|komachi|kagayaki|新幹線|特急|jr線/i;
    if (nonJrRe.test(raw)) return { fare, kind: "nonJr" };
    if (jrRe.test(raw)) return { fare, kind: "jr" };
    return { fare, kind: "nonJr" };
  };
})();
