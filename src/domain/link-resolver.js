// Pure Domain Link Resolver, Time/Duration Math, Trip Countdown, Reverse Link Index & Daily Spend Series (zero DOM, zero window.state)

(function() {
  const TABELOG_HOST_RE = /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i;
  const TRANSIT_HINT_RE = /→|↔|shinkansen|新幹線|express|特急|flight|✈️|ferry|高速船|bus|バス/i;

  function cleanSafeUrl(raw) {
    if (typeof window.safeUrl === "function") return window.safeUrl(raw);
    const s = String(raw || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  function normStr(val) {
    return String(val == null ? "" : val).trim();
  }

  function normLower(val) {
    return normStr(val).toLowerCase();
  }

  /**
   * Builds a free, zero-API-key Google Maps search URL for a place in Japan.
   * @param {string} placeName
   * @param {string} [region]
   * @returns {string}
   */
  window.buildGoogleMapsSearchUrl = function(placeName, region) {
    const p = normStr(placeName);
    const r = normStr(region);
    if (!p && !r) return "";
    let q = p || r;
    if (p && r && !normLower(p).includes(normLower(r))) {
      q = `${p}, ${r}`;
    }
    if (!/\bjapan\b|日本/i.test(q)) {
      q = `${q}, Japan`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  };

  /**
   * Parses "HH:MM" into integer minutes [0..1439], or null if invalid.
   * @param {string} hhmm
   * @returns {number|null}
   */
  window.parseTimeMinutes = function(hhmm) {
    const m = normStr(hhmm).match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  };

  /**
   * Computes positive duration in minutes for a time slot, or null if invalid/reversed.
   * @param {Object} slot
   * @returns {number|null}
   */
  window.computeSlotDurationMinutes = function(slot) {
    if (!slot || typeof slot !== "object") return null;
    const from = window.parseTimeMinutes(slot.timeFrom);
    const to = window.parseTimeMinutes(slot.timeTo);
    if (from === null || to === null || to <= from) return null;
    return to - from;
  };

  /**
   * Formats a minute count as "1h 44m" / "15m" (EN) or "1時間44分" / "15分" (JA).
   * @param {number} mins
   * @param {boolean} en
   * @returns {string}
   */
  window.formatDurationLabel = function(mins, en) {
    const n = Math.round(Number(mins) || 0);
    if (n <= 0) return "";
    const h = Math.floor(n / 60);
    const m = n % 60;
    if (en) {
      if (h > 0 && m > 0) return `${h}h ${m}m`;
      if (h > 0) return `${h}h`;
      return `${m}m`;
    }
    if (h > 0 && m > 0) return `${h}時間${m}分`;
    if (h > 0) return `${h}時間`;
    return `${m}分`;
  };

  function parseYmdMidnight(ymd) {
    const m = normStr(ymd).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const dt = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
    return Number.isNaN(dt.getTime()) ? null : dt;
  }

  /**
   * Computes trip countdown status relative to today.
   * @param {string} startDateYmd
   * @param {string} endDateYmd
   * @param {Date} [nowDate]
   * @returns {Object}
   */
  window.computeTripCountdown = function(startDateYmd, endDateYmd, nowDate) {
    const now = nowDate instanceof Date && !Number.isNaN(nowDate.getTime()) ? nowDate : new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const daysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const daysJa = ["日", "月", "火", "水", "木", "金", "土"];
    const todayLabelEn = `${daysEn[today.getDay()]}, ${today.getDate()} ${monthsEn[today.getMonth()]} ${today.getFullYear()}`;
    const todayLabelJa = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日(${daysJa[today.getDay()]})`;

    const sDt = parseYmdMidnight(startDateYmd);
    const eDt = parseYmdMidnight(endDateYmd) || sDt;
    if (!sDt) {
      return { status: "none", daysUntil: null, currentDay: null, totalDays: 0, labelEn: "", labelJa: "", todayLabelEn, todayLabelJa };
    }
    const totalDays = Math.max(1, Math.round((eDt - sDt) / 86400000) + 1);
    const diffStart = Math.round((sDt - today) / 86400000);
    if (diffStart > 0) {
      return {
        status: "upcoming",
        daysUntil: diffStart,
        currentDay: null,
        totalDays,
        labelEn: diffStart === 1 ? "Tomorrow" : `In ${diffStart} days`,
        labelJa: diffStart === 1 ? "明日出発" : `出発まであと${diffStart}日`,
        todayLabelEn,
        todayLabelJa
      };
    }
    const diffEnd = Math.round((eDt - today) / 86400000);
    if (diffEnd >= 0) {
      const curDay = Math.min(totalDays, Math.max(1, -diffStart + 1));
      return {
        status: "active",
        daysUntil: 0,
        currentDay: curDay,
        totalDays,
        labelEn: `Day ${curDay} of ${totalDays}`,
        labelJa: `旅行中 Day ${curDay} / ${totalDays}`,
        todayLabelEn,
        todayLabelJa
      };
    }
    return {
      status: "past",
      daysUntil: diffStart,
      currentDay: null,
      totalDays,
      labelEn: "Completed",
      labelJa: "完了済み",
      todayLabelEn,
      todayLabelJa
    };
  };

  function regionLooseMatch(a, b) {
    const x = normLower(a);
    const y = normLower(b);
    if (!x || !y) return false;
    if (x === y || x.includes(y) || y.includes(x)) return true;
    const xTokens = x.split(/[\s\-・,&/()（）]+/).filter(t => t.length >= 2);
    return xTokens.some(t => y.includes(t));
  }

  function getHotelsForDataset(ds) {
    if (typeof window.getDerivedHotelStays === "function") {
      return window.getDerivedHotelStays(ds);
    }
    return Array.isArray(ds && ds.hotels) ? ds.hotels : [];
  }

  function findHotelMatch(slot, day, hotels) {
    if (!Array.isArray(hotels) || hotels.length === 0) return null;
    const dayNum = Number(day && day.day) || 0;
    if (dayNum > 0) {
      const byDay = hotels.findIndex(h => Array.isArray(h.dayNums) && h.dayNums.includes(dayNum));
      if (byDay >= 0) return { item: hotels[byDay], idx: byDay };
    }
    if (slot.linkType === "hotel" && slot.linkId != null && slot.linkId !== "") {
      const idxNum = parseInt(slot.linkId, 10);
      if (!Number.isNaN(idxNum) && hotels[idxNum]) return { item: hotels[idxNum], idx: idxNum };
      const byName = hotels.findIndex(h => normLower(h.name) === normLower(slot.linkId));
      if (byName >= 0) return { item: hotels[byName], idx: byName };
    }
    const dayHotel = normLower(day && day.hotel);
    if (dayHotel) {
      const exact = hotels.findIndex(h => normLower(h.name) === dayHotel);
      if (exact >= 0) return { item: hotels[exact], idx: exact };
      const partial = hotels.findIndex(h => {
        const hn = normLower(h.name);
        return hn && (hn.includes(dayHotel) || dayHotel.includes(hn));
      });
      if (partial >= 0) return { item: hotels[partial], idx: partial };
    }
    const hay = normLower(`${slot.placeName || ""} ${slot.locTo || ""} ${slot.desc || ""}`);
    const bySlot = hotels.findIndex(h => h.name && hay.includes(normLower(h.name).slice(0, 12)));
    if (bySlot >= 0) return { item: hotels[bySlot], idx: bySlot };
    return null;
  }

  function findFoodMatch(slot, day, foods) {
    if (!Array.isArray(foods) || foods.length === 0) return null;
    if (slot.linkType === "food" && slot.linkId != null && slot.linkId !== "") {
      const byId = foods.find(f => String(f.id) === String(slot.linkId));
      if (byId) return byId;
    }
    const hay = normLower(`${slot.placeName || ""} ${slot.locTo || ""} ${slot.desc || ""}`);
    const byName = foods.find(f => {
      const p = normLower(f.place);
      const d = normLower(f.dish);
      return (p.length >= 3 && hay.includes(p)) || (d.length >= 4 && hay.includes(d));
    });
    if (byName) return byName;
    const reg = normStr(day && day.region);
    if (reg) {
      const byReg = foods.find(f => regionLooseMatch(f.region, reg));
      if (byReg) return byReg;
    }
    return null;
  }

  function findGuideMatch(slot, day, guides) {
    if (!Array.isArray(guides) || guides.length === 0) return null;
    if (slot.linkType === "guide" && slot.linkId != null && slot.linkId !== "") {
      const byId = guides.find(g => String(g.id) === String(slot.linkId));
      if (byId) return byId;
    }
    const hay = normLower(`${slot.placeName || ""} ${slot.locTo || ""} ${slot.desc || ""}`);
    const byLoc = guides.find(g => {
      const loc = normLower(g.location || g.loc);
      return loc.length >= 3 && (hay.includes(loc) || loc.split(/[\s・,&/()（）]+/).some(tok => tok.length >= 4 && hay.includes(tok)));
    });
    if (byLoc) return byLoc;
    const reg = normStr(day && day.region);
    if (reg) {
      const byReg = guides.find(g => regionLooseMatch(g.area, reg));
      if (byReg) return byReg;
    }
    return null;
  }

  function findAccessMatch(slot, day, accessList) {
    if (!Array.isArray(accessList) || accessList.length === 0) return null;
    if (slot.linkType === "access" && slot.linkId != null && slot.linkId !== "") {
      const byId = accessList.find(a => String(a.id) === String(slot.linkId));
      if (byId) return byId;
    }
    const reg = normStr(day && day.region);
    if (reg) {
      const byReg = accessList.find(a => regionLooseMatch(a.area, reg));
      if (byReg) return byReg;
    }
    return null;
  }

  /**
   * Resolves external URLs (Google Maps, Tabelog, Official Site, Reference) and internal cross-tab links for a TimeSlot.
   * Keeps official restaurant websites strictly separate from Tabelog URLs.
   * @param {Object} slot
   * @param {Object} day
   * @param {Object} dataset
   * @param {boolean} en
   * @returns {Object}
   */
  window.resolveSlotLinks = function(slot, day, dataset, en) {
    const s = slot || {};
    const d = day || {};
    const ds = dataset || {};
    const cat = s.category || "sightseeing";
    const linkType = s.linkType || "";

    let officialUrl = "";
    let tabelogUrl = cleanSafeUrl(s.tabelogUrl);
    let refUrl = cleanSafeUrl(s.refUrl);
    let refLabel = "";
    let linkedEntityType = "";
    let linkedEntityId = "";
    let linkedEntityName = "";
    let targetTab = "";

    if (linkType === "hotel" || (!linkType && cat === "stay")) {
      const hm = findHotelMatch(s, d, getHotelsForDataset(ds));
      const hUrl = cleanSafeUrl((hm && hm.item.url) || d.hotelUrl);
      if (hUrl && !TABELOG_HOST_RE.test(hUrl)) officialUrl = hUrl;
      linkedEntityType = "hotel";
      linkedEntityId = hm ? String(hm.idx) : "";
      linkedEntityName = (hm && hm.item.name) || normStr(d.hotel);
      targetTab = "hotels";
    } else if (linkType === "food" || (!linkType && cat === "meal")) {
      const fm = findFoodMatch(s, d, ds.food);
      if (fm) {
        const rawHome = cleanSafeUrl(fm.url);
        if (rawHome && !TABELOG_HOST_RE.test(rawHome)) officialUrl = rawHome;
        if (!tabelogUrl) {
          const resolvedTb = typeof window.resolveTabelogUrlForItem === "function"
            ? window.resolveTabelogUrlForItem(fm, !en)
            : (fm.tabelogUrl || "");
          tabelogUrl = cleanSafeUrl(resolvedTb);
        }
        linkedEntityType = "food";
        linkedEntityId = fm.id != null ? String(fm.id) : "";
        linkedEntityName = normStr(fm.place);
        targetTab = "gourmet";
      }
    } else if (linkType === "guide" || (!linkType && cat === "sightseeing")) {
      const gm = findGuideMatch(s, d, ds.guides);
      if (gm) {
        if (!refUrl) refUrl = cleanSafeUrl(gm.url);
        refLabel = normStr(gm.location || gm.loc);
        linkedEntityType = "guide";
        linkedEntityId = gm.id != null ? String(gm.id) : "";
        linkedEntityName = normStr(gm.location || gm.loc);
        targetTab = "guides";
      }
    } else if (linkType === "access" || linkType === "rail" || (!linkType && cat === "travel")) {
      const am = findAccessMatch(s, d, ds.access);
      if (am && linkType !== "rail") {
        if (!refUrl) refUrl = cleanSafeUrl(am.url);
        refLabel = normStr(am.place);
        linkedEntityType = "access";
        linkedEntityId = am.id != null ? String(am.id) : "";
        linkedEntityName = normStr(am.place);
        targetTab = "access";
      } else {
        linkedEntityType = "rail";
        targetTab = "rail";
      }
    } else if (linkType === "shopping" || (!linkType && cat === "shopping")) {
      linkedEntityType = "shopping";
      targetTab = "shopping";
    }

    // Never leak a Tabelog URL into officialUrl
    if (officialUrl && TABELOG_HOST_RE.test(officialUrl)) {
      if (!tabelogUrl) tabelogUrl = officialUrl;
      officialUrl = "";
    }

    const venueName = normStr(s.placeName) || linkedEntityName || normStr(s.locTo) || normStr(s.locFrom) || normStr(d.region);
    const googleMapsUrl = cleanSafeUrl(s.mapUrl) || window.buildGoogleMapsSearchUrl(venueName, d.region);

    const dayStay = Math.max(0, Math.round(Number(d.stay) || 0));
    const dayTravel = Math.max(0, Math.round(Number(d.travelBase) || 0));
    const dayFun = Math.max(0, Math.round(Number(d.fun) || 0));

    return {
      venueName,
      googleMapsUrl,
      officialUrl,
      tabelogUrl,
      refUrl,
      refLabel,
      linkedEntityType,
      linkedEntityId,
      linkedEntityName,
      targetTab,
      budgetHint: {
        day: Number(d.day) || 1,
        categoryKey: cat,
        dayStay,
        dayTravel,
        dayFun,
        dayTotal: dayStay + dayTravel + dayFun
      }
    };
  };

  /**
   * Builds a reverse index mapping hotels, gourmet spots, guides, and access items to the Day numbers referencing them.
   * @param {Object} dataset
   * @returns {{ hotelDays: Object<string, number[]>, foodDays: Object<string, number[]>, guideDays: Object<string, number[]>, accessDays: Object<string, number[]> }}
   */
  window.buildReverseLinkIndex = function(dataset) {
    const ds = dataset || {};
    const hotelDays = {};
    const foodDays = {};
    const guideDays = {};
    const accessDays = {};

    const addDay = (map, key, dayNum) => {
      if (!key || !dayNum) return;
      if (!map[key]) map[key] = [];
      if (!map[key].includes(dayNum)) map[key].push(dayNum);
    };

    const days = Array.isArray(ds.days) ? ds.days : [];
    const hotels = getHotelsForDataset(ds);

    hotels.forEach((h, hIdx) => {
      if (Array.isArray(h.dayNums) && h.dayNums.length > 0) {
        hotelDays[String(hIdx)] = h.dayNums.slice();
      }
    });

    days.forEach(d => {
      const dayNum = Number(d.day) || 0;
      if (!dayNum) return;
      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      slots.forEach(s => {
        const res = window.resolveSlotLinks(s, d, ds, true);
        if (res.linkedEntityType === "food" && res.linkedEntityId !== "") addDay(foodDays, res.linkedEntityId, dayNum);
        else if (res.linkedEntityType === "guide" && res.linkedEntityId !== "") addDay(guideDays, res.linkedEntityId, dayNum);
        else if (res.linkedEntityType === "access" && res.linkedEntityId !== "") addDay(accessDays, res.linkedEntityId, dayNum);
      });
    });

    [hotelDays, foodDays, guideDays, accessDays].forEach(map => {
      Object.keys(map).forEach(k => map[k].sort((a, b) => a - b));
    });

    return { hotelDays, foodDays, guideDays, accessDays };
  };

  /**
   * Builds an inter-day transit connector card when consecutive days transition between cities/regions.
   * @param {Object} prevDay
   * @param {Object} nextDay
   * @param {boolean} en
   * @returns {Object|null}
   */
  window.buildInterDayTransitConnector = function(prevDay, nextDay, en) {
    if (!prevDay || !nextDay) return null;
    const prevReg = normStr(prevDay.region);
    const nextReg = normStr(nextDay.region);
    const regChanged = !!(prevReg && nextReg && normLower(prevReg) !== normLower(nextReg));
    const legs = Array.isArray(nextDay.legs) ? nextDay.legs : [];
    const majorLeg = legs.find(l => TRANSIT_HINT_RE.test(String(l || ""))) || "";

    if (!regChanged && !majorLeg) return null;
    if (!regChanged && !/shinkansen|新幹線|特急|flight|✈️|ferry|高速船/i.test(majorLeg)) return null;

    const slots = Array.isArray(nextDay.timeSlots) ? nextDay.timeSlots : [];
    const travelSlot = slots.find(s => s.category === "travel") || null;
    const fromLabel = prevReg || (travelSlot && normStr(travelSlot.locFrom)) || (en ? "Previous Base" : "前日拠点");
    const toLabel = nextReg || (travelSlot && normStr(travelSlot.locTo)) || (en ? "Next Base" : "次の拠点");
    const timeLabel = travelSlot && travelSlot.timeFrom ? normStr(travelSlot.timeFrom) : "";
    const durMins = travelSlot ? window.computeSlotDurationMinutes(travelSlot) : null;
    const durationLabel = durMins ? window.formatDurationLabel(durMins, en) : "";

    const dt = parseYmdMidnight(nextDay.date);
    const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dateLabel = dt
      ? (en ? `${nextDay.dow || ""} ${dt.getDate()} ${shortMonths[dt.getMonth()]}`.trim() : `${dt.getMonth() + 1}月${dt.getDate()}日(${nextDay.dow || ""})`)
      : normStr(nextDay.date);

    return {
      fromLabel,
      toLabel,
      dateLabel,
      timeLabel,
      durationLabel,
      legSummary: normStr(majorLeg)
    };
  };

  /**
   * Computes daily stacked spend series & budget cap burn metrics for Tab 4 charts.
   * @param {Array<Object>} days
   * @param {Object} budgetSummary
   * @param {number} [budgetTargetJpy]
   * @returns {Object}
   */
  window.computeDailyBudgetSeries = function(days, budgetSummary, budgetTargetJpy) {
    const list = Array.isArray(days) ? days : [];
    const b = budgetSummary || {};
    const stayMult = Number(b.stayMult) > 0 ? Number(b.stayMult) : 1;
    const personMult = Number(b.personMult) > 0 ? Number(b.personMult) : 1;

    let maxDayTotal = 0;
    let peakDay = null;
    const items = list.map(d => {
      const stay = Math.max(0, Math.round(Number(d.stay) || 0)) * stayMult;
      const travel = Math.max(0, Math.round(Number(d.travelBase) || 0)) * personMult;
      const fun = Math.max(0, Math.round(Number(d.fun) || 0)) * personMult;
      const total = stay + travel + fun;
      const entry = {
        day: Number(d.day) || 1,
        date: normStr(d.date),
        dow: normStr(d.dow),
        region: normStr(d.region),
        stay,
        travel,
        fun,
        total
      };
      if (total > maxDayTotal) {
        maxDayTotal = total;
        peakDay = entry;
      }
      return entry;
    });

    const grandTotal = Math.max(0, Math.round(Number(b.finalGrandTotalGroup) || 0));
    const dayCount = Math.max(1, items.length);
    const dailyAvg = Math.round(grandTotal / dayCount);
    const capJpy = Math.max(0, Math.round(Number(budgetTargetJpy) || 0));
    const usedPct = capJpy > 0 ? Math.round((grandTotal / capJpy) * 100) : 0;
    const remainingJpy = capJpy > 0 ? (capJpy - grandTotal) : 0;
    const dailyAllowanceJpy = capJpy > 0 ? Math.round(capJpy / dayCount) : 0;

    return {
      items,
      maxDayTotal,
      dailyAvg,
      peakDay,
      capJpy,
      usedPct,
      remainingJpy,
      dailyAllowanceJpy
    };
  };
})();
