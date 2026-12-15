// Pure Domain Link Resolver, Time/Duration Math, Trip Countdown, Reverse Link Index & Daily Spend Series (zero DOM, zero window.state)

(function() {
  const TABELOG_HOST_RE = window.TABELOG_HOST_RE || /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i;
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
    return typeof window.parseDateLocal === "function" ? window.parseDateLocal(ymd) : null;
  }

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
    if (slot.manualHotel) {
      const idx = Number(slot.linkId);
      if (hotels[idx]?.hotelKey === slot.manualHotel) return { item: hotels[idx], idx };
      const match = hotels.findIndex(h => h.hotelKey === slot.manualHotel);
      if (match >= 0) return { item: hotels[match], idx: match };
    }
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
  window.resolveSlotLinks = function(slot, day, dataset, en, precomputedHotels, opts) {
    const s = slot || {};
    const d = day || {};
    const ds = dataset || {};
    const cat = s.category || "sightseeing";
    const linkType = s.linkType || "";
    const options = opts || {};
    const tabelogResolver = typeof options.resolveTabelogUrl === "function"
      ? options.resolveTabelogUrl
      : (typeof window.resolveTabelogUrlForItem === "function" ? window.resolveTabelogUrlForItem : null);

    let officialUrl = "";
    let tabelogUrl = cleanSafeUrl(s.tabelogUrl);
    let refUrl = cleanSafeUrl(s.refUrl);
    let refLabel = "";
    let linkedEntityType = "";
    let linkedEntityId = "";
    let linkedEntityName = "";
    let targetTab = "";

    if (linkType === "hotel" || (!linkType && cat === "stay")) {
      const hotelsList = Array.isArray(precomputedHotels) ? precomputedHotels : getHotelsForDataset(ds);
      const hm = findHotelMatch(s, d, hotelsList);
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
          const resolvedTb = tabelogResolver ? tabelogResolver(fm, !en) : (fm.tabelogUrl || "");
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

  let _revLinkCache = null;

  function buildReverseLinkSig(ds) {
    const days = Array.isArray(ds.days) ? ds.days : [];
    let sig = `${days.length}|${(ds.food || []).length}|${(ds.guides || []).length}|${(ds.access || []).length}`;
    for (let i = 0; i < days.length; i++) {
      const d = days[i];
      if (!d) continue;
      sig += `\x01${d.day || ""}:${d.date || ""}:${d.region || ""}:${d.hotel || ""}:${d.stay || 0}`;
      const slots = Array.isArray(d.timeSlots) ? d.timeSlots : [];
      for (let j = 0; j < slots.length; j++) {
        const s = slots[j];
        if (!s) continue;
        sig += `\x02${s.id || ""}:${s.category || ""}:${s.linkType || ""}:${s.linkId || ""}:${s.manualHotel || ""}:${s.placeName || ""}:${s.locTo || ""}:${s.desc || ""}`;
      }
    }
    return sig;
  }

  /**
   * Builds a reverse index mapping hotels, gourmet spots, guides, and access items to the Day numbers referencing them.
   * @param {Object} dataset
   * @returns {{ hotelDays: Object<string, number[]>, foodDays: Object<string, number[]>, guideDays: Object<string, number[]>, accessDays: Object<string, number[]> }}
   */
  window.buildReverseLinkIndex = function(dataset) {
    const ds = dataset || {};
    const sig = buildReverseLinkSig(ds);
    if (_revLinkCache && _revLinkCache.sig === sig) {
      return _revLinkCache.val;
    }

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
        const res = window.resolveSlotLinks(s, d, ds, true, hotels);
        if (res.linkedEntityType === "food" && res.linkedEntityId !== "") addDay(foodDays, res.linkedEntityId, dayNum);
        else if (res.linkedEntityType === "guide" && res.linkedEntityId !== "") addDay(guideDays, res.linkedEntityId, dayNum);
        else if (res.linkedEntityType === "access" && res.linkedEntityId !== "") addDay(accessDays, res.linkedEntityId, dayNum);
      });
    });

    [hotelDays, foodDays, guideDays, accessDays].forEach(map => {
      Object.keys(map).forEach(k => map[k].sort((a, b) => a - b));
    });

    const val = { hotelDays, foodDays, guideDays, accessDays };
    _revLinkCache = { sig, val };
    return val;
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
})();
