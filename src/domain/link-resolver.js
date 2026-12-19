// Pure Domain Link Resolver, Time/Duration Math, Trip Countdown, Reverse Link Index & Daily Spend Series (zero DOM, zero window.state)

(function() {
  const TABELOG_HOST_RE = window.TABELOG_HOST_RE || /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i;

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

  // Seeded and manually selected links have stable IDs. A shared city or dish
  // alone is insufficient evidence for attaching a venue, website or reviews.
  function findCatalogMatch(slot, type, items, nameOf) {
    if (!Array.isArray(items) || !items.length) return null;
    if (slot.linkType === type && slot.linkId != null && slot.linkId !== "") {
      return items.find(item => String(item.id) === String(slot.linkId)) || null;
    }
    const destination = normLower(slot.placeName) || normLower(slot.locTo);
    const description = normLower(slot.desc);
    return items.find(item => {
      const name = normLower(nameOf(item));
      if (!name) return false;
      if (destination === name) return true;
      // A dining entry may list multiple venues with branch notes in parentheses.
      const names = type === "food" ? name.replace(/[(（][^）)]*[)）]/g, "").split(/[/／]/) : [name];
      return names.some(part => {
        const venue = part.trim();
        return venue.length >= 3 && (destination || description).includes(venue);
      });
    }) || null;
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
    let mapRegion = d.region;
    let targetTab = "";

    if (linkType === "hotel" || (!linkType && cat === "stay")) {
      const hotelsList = Array.isArray(precomputedHotels) ? precomputedHotels : getHotelsForDataset(ds);
      const hm = findHotelMatch(s, d, hotelsList);
      const hUrl = cleanSafeUrl((hm && hm.item.url) || d.hotelUrl);
      if (hUrl && !TABELOG_HOST_RE.test(hUrl)) officialUrl = hUrl;
      linkedEntityType = "hotel";
      linkedEntityId = hm ? String(hm.idx) : "";
      linkedEntityName = (hm && hm.item.name) || normStr(d.hotel);
      if (hm?.item.region) mapRegion = hm.item.region;
      targetTab = "hotels";
    } else if (linkType === "food" || (!linkType && cat === "meal")) {
      const fm = findCatalogMatch(s, "food", ds.food, item => item.place);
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
      const gm = findCatalogMatch(s, "guide", ds.guides, item => item.location || item.loc);
      if (gm) {
        if (!refUrl) refUrl = cleanSafeUrl(gm.url);
        refLabel = normStr(gm.location || gm.loc);
        linkedEntityType = "guide";
        linkedEntityId = gm.id != null ? String(gm.id) : "";
        linkedEntityName = normStr(gm.location || gm.loc);
        targetTab = "guides";
      }
    } else if (linkType === "access" || linkType === "rail" || (!linkType && cat === "travel")) {
      const am = findCatalogMatch(s, "access", ds.access, item => item.place);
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

    const destination = normStr(s.locTo);
    const venueName = normStr(s.placeName) || (linkedEntityType === "hotel" && linkedEntityName)
      || destination || linkedEntityName || normStr(s.locFrom) || normStr(d.region);
    // A transfer can end outside the day's home region.
    if (cat === "travel" && (destination || normStr(s.placeName))) mapRegion = "";
    const googleMapsUrl = cleanSafeUrl(s.mapUrl) || window.buildGoogleMapsSearchUrl(venueName, mapRegion);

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
      targetTab
    };
  };

  // A plan owns its venue, notes and explicit URLs. Only the catalog reference expires.
  window.removeCatalogEntry = function(data, collection, id) {
    const type = collection === "guides" ? "guide" : collection;
    const sid = String(id);
    data[collection] = (data[collection] || []).filter(item => String(item.id) !== sid);
    for (const day of data.days) {
      for (const slot of day.timeSlots || []) {
        if (slot.linkType === type && String(slot.linkId) === sid) delete slot.linkId;
      }
    }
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
    // Edits can replace a catalogue entry without changing the array length.
    return sig + JSON.stringify([
      (ds.food || []).map(x=>[x.id,x.place]),
      (ds.guides || []).map(x=>[x.id,x.location || x.loc]),
      (ds.access || []).map(x=>[x.id,x.place])
    ]);
  }

  /**
   * Builds a reverse index mapping hotels, gourmet spots, guides, and access items to the Day numbers referencing them.
   * @param {Object} dataset
   * @returns {{ hotelDays: Object<string, number[]>, foodDays: Object<string, number[]>, guideDays: Object<string, number[]>, accessDays: Object<string, number[]> }}
   */
  window.buildReverseLinkIndex = function(dataset) {
    const ds = dataset || {};
    const sig = buildReverseLinkSig(ds);
    if (_revLinkCache && _revLinkCache.dataset === ds && _revLinkCache.sig === sig) {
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
    _revLinkCache = { dataset:ds, sig, val };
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
    const fromLabel = normStr(prevDay.region), toLabel = normStr(nextDay.region);
    if (!fromLabel || !toLabel || normLower(fromLabel)===normLower(toLabel)) return null;

    // A local ride at the start of a transfer day is not the intercity journey.
    // Only report elapsed time for a direct ride or a continuous, named chain.
    const slots = nextDay.timeSlots || [];
    const matches=(place,area)=>{
      const name=normLower(place), city=normLower(area);
      return name===city || name.startsWith(city+" ") || name.startsWith(city+"駅");
    };
    let timeLabel="", durationLabel="";
    for (let i=0;i<slots.length && !timeLabel;i++) {
      const start = slots[i];
      if (start.category!=="travel" || !matches(start.locFrom,fromLabel)) continue;
      for (let j=i;j<slots.length;j++) {
        const leg=slots[j];
        if (leg.category!=="travel" || !leg.locTo || !window.tripDraft.validRange(leg.timeFrom,leg.timeTo)) break;
        if (j>i) {
          const prev=slots[j-1];
          const wait=window.parseTimeMinutes(leg.timeFrom)-window.parseTimeMinutes(prev.timeTo);
          if (normLower(prev.locTo)!==normLower(leg.locFrom) || wait<0 || wait>60) break;
        }
        if (matches(leg.locTo,toLabel)) {
          timeLabel=start.timeFrom;
          durationLabel=window.formatDurationLabel(window.parseTimeMinutes(leg.timeTo)-window.parseTimeMinutes(timeLabel),en);
          break;
        }
      }
    }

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
      durationLabel
    };
  };
})();
