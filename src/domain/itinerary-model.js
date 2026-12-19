// Pure Itinerary Day Factory, Seasonal Weather Tips & Time-Slot Defaults (zero DOM, zero window.state)

/**
 * Creates a canonical TripDay object with normalized integer JPY costs and safe defaults.
 * @param {Object} [opts]
 * @returns {TripDay}
 */
window.createTripDay = function(opts) {
  const o = opts || {};
  const yen = value => {
    const rounded = Math.round(Number(value));
    return Number.isSafeInteger(rounded) && rounded>0 ? rounded : 0;
  };
  const jrOnly = yen(o.jrOnly);
  const day = {
    day: Math.max(1, parseInt(o.day,10) || 1),
    dow: String(o.dow ?? "Mon"), date: String(o.date ?? ""), region: String(o.region ?? "Tokyo"),
    routeJp: String(o.routeJp ?? ""), routeEn: String(o.routeEn ?? ""),
    stay: yen(o.stay), travelBase: yen(o.travelBase), travelActualAdd: yen(o.travelActualAdd), fun: yen(o.fun),
    hotel: String(o.hotel ?? ""), hotelUrl: String(o.hotelUrl ?? ""),
    passCovered: !!o.passCovered, needsAttention: !!o.needsAttention,
    jrOnly, totalAllLegs: Math.max(jrOnly, yen(o.totalAllLegs)),
    legs: Array.isArray(o.legs) ? o.legs.map(label=>String(label ?? "")) : [],
    tip: String(o.tip ?? "")
  };
  for (const key of ["_syncedPassCost","_syncedRailYouPay","airfareJpy","extraTransitJpy"]) {
    if (o[key]!=null) day[key]=yen(o[key]);
  }
  for (const key of ["_regionOverridden","suggestedHotel","_hotelManual"]) {
    if (o[key]!=null) day[key]=!!o[key];
  }
  if (o.bookingRef!=null) day.bookingRef=String(o.bookingRef);
  if (Array.isArray(o.timeSlots)) day.timeSlots=o.timeSlots;
  if (Array.isArray(o.transitLegs)) {
    // Preserve positions even when a malformed record must fall back to its label.
    day.transitLegs=o.transitLegs.slice(0,day.legs.length).map(raw=>{
      if (!raw || !["jr","nonJr","air","mixed"].includes(raw.kind)) return {};
      const leg={fare:yen(raw.fare),kind:raw.kind,operator:String(raw.operator ?? "")};
      if (raw.jrFare!=null) leg.jrFare=Math.min(leg.fare,yen(raw.jrFare));
      if (raw.line!=null) leg.line=String(raw.line);
      if (raw.added!=null) leg.added=!!raw.added;
      if (raw.needsReview!=null) leg.needsReview=!!raw.needsReview;
      return leg;
    });
  }
  return day;
};

/**
 * Returns a localized seasonal weather tip for a region and date.
 * @param {string} regionStr
 * @param {string} dateStr
 * @param {boolean} en
 * @param {string} [seasonKeyOverride]
 * @returns {string}
 */
window.getSeasonWeatherTip = function(regionStr, dateStr, en, seasonKeyOverride) {
  const key = seasonKeyOverride || window.getSeasonInfoFromDate(dateStr).key;
  const r = String(regionStr || "").toLowerCase();
  const isNorth = /hokkaido|北海道|札幌|函館|aomori|青森|iwate|岩手|miyagi|宮城|yamagata|山形/.test(r);
  const isSouth = /okinawa|沖縄|ishigaki|石垣|kyushu|九州|福岡/.test(r);

  if (key === "sakura") {
    if (isNorth) return en ? "🌸 2°C–10°C • Crisp northern spring" : "🌸 2°C〜10°C • 北日本の早春・防寒着";
    if (isSouth) return en ? "🌸 17°C–24°C • Mild blossom & spring breeze" : "🌸 17°C〜24°C • 温暖な春の陽気";
    return en ? "🌸 9°C–17°C • Sakura season; light coat & knit" : "🌸 9°C〜17°C • お花見日和・薄手コート";
  }
  if (key === "summer") {
    if (isNorth) return en ? "🎆 17°C–25°C • Pleasant Hokkaido summer" : "🎆 17°C〜25°C • 爽やかな北海道の夏";
    if (isSouth) return en ? "🎆 27°C–33°C • Tropical sun & ocean breeze" : "🎆 27°C〜33°C • 南国ビーチ気候・UV対策";
    return en ? "🎆 24°C–32°C • Warm summer & Hanabi nights" : "🎆 24°C〜32°C • 夏祭り・花火シーズン";
  }
  if (key === "autumn") {
    if (isNorth) return en ? "🍁 8°C–16°C • Peak alpine Momiji; windproof jacket" : "🍁 8°C〜16°C • 東北紅葉・防風アウター";
    if (isSouth) return en ? "🍁 22°C–28°C • Warm coastal breeze" : "🍁 22°C〜28°C • 温暖で快適";
    return en ? "🍁 12°C–20°C • Crisp autumn foliage weather" : "🍁 12°C〜20°C • 紅葉散策に最適";
  }
  if (isNorth) return en ? "❄️ -3°C–6°C • Snow & onsen weather; warm down" : "❄️ -3°C〜6°C • 雪景色・防寒必須";
  if (isSouth) return en ? "❄️ 16°C–22°C • Mild winter; light jacket" : "❄️ 16°C〜22°C • 温暖な冬・ライト羽織";
  return en ? "❄️ 4°C–12°C • Crisp clear winter skies; wool coat" : "❄️ 4°C〜12°C • 冬の澄んだ空・コート推奨";
};

/**
 * Computes default time/location values for the next hourly time slot on a day.
 * @param {Object} d
 * @param {boolean} en
 * @returns {{ timeFrom: string, timeTo: string, locFrom: string, locTo: string }}
 */
window.computeNextSlotDefaults = function(d, en) {
  const slots = Array.isArray(d && d.timeSlots) ? d.timeSlots : [];
  if (slots.length > 0) {
    const last = slots[slots.length - 1];
    const timeFrom = last.timeTo || "12:00";
    return {
      timeFrom,
      timeTo: typeof window.addMinutesToHHMM === "function" ? window.addMinutesToHHMM(timeFrom, 90) : "13:30",
      locFrom: last.locTo || d.region || "",
      locTo: ""
    };
  }
  return {
    timeFrom: "09:00",
    timeTo: "10:30",
    locFrom: d?.region || "",
    locTo: ""
  };
};

/**
 * Inserts a new time slot into a day's slots array strictly ordered by start time (timeFrom).
 * Preserves insertion order for slots with identical start times.
 * @param {Array<Object>} slots
 * @param {Object} newSlot
 * @returns {number} Insertion index
 */
window.insertTimeSlotByStartTime = function(slots, newSlot) {
  if (!Array.isArray(slots) || !newSlot) return -1;
  const toMin = window.parseTimeMinutes;
  const newStart = toMin(newSlot.timeFrom);
  if (newStart === null) {
    slots.push(newSlot);
    return slots.length - 1;
  }
  let insertIdx = slots.length;
  for (let i = 0; i < slots.length; i++) {
    const curStart = toMin(slots[i] && slots[i].timeFrom);
    if (curStart !== null && curStart > newStart) {
      insertIdx = i;
      break;
    }
  }
  slots.splice(insertIdx, 0, newSlot);
  return insertIdx;
};

window.moveSlotStart = function(slots,slot,start) {
  if (slot.timeFrom === start) return;
  const i = slots.indexOf(slot);
  if (i < 0) return;
  slots.splice(i,1);
  slot.timeFrom = start;
  window.insertTimeSlotByStartTime(slots,slot);
};

/**
 * Analyzes hourly time slots for reversed ranges, overlaps (Unified Chronological Priority Rule), and out-of-order sequences.
 * Earliest start time (and list order for equal start times) takes priority; any subsequent slot whose start time is strictly
 * earlier than an earlier slot's end time is marked as overlapping. Touching boundaries (e.g. 10:00 -> 10:00) do NOT overlap.
 * @param {Array<Object>} slots
 * @returns {{ reversedIds: Set<string>, overlapIds: Set<string>, outOfOrder: boolean }}
 */
window.analyzeTimeSlotIssues = function(slots) {
  const reversedIds = new Set();
  const overlapIds = new Set();
  let outOfOrder = false;
  const list = Array.isArray(slots) ? slots : [];
  const toMin = window.parseTimeMinutes;

  const parsed = list.map((s, idx) => {
    const id = (s && s.id) != null ? String(s.id) : `idx_${idx}`;
    const from = toMin(s && s.timeFrom);
    const to = toMin(s && s.timeTo);
    if (from !== null && to !== null && to < from) reversedIds.add(id);
    return { id, from, to, idx };
  });

  let prevFrom = null;
  for (let i = 0; i < parsed.length; i++) {
    const a = parsed[i];
    if (a.from !== null) {
      if (prevFrom !== null && a.from < prevFrom) outOfOrder = true;
      prevFrom = a.from;
    }
  }

  const chronological = parsed
    .filter(x => x.from !== null)
    .sort((a, b) => (a.from - b.from) || (a.idx - b.idx));

  let maxEnd = null;
  for (let i = 0; i < chronological.length; i++) {
    const cur = chronological[i];
    if (maxEnd !== null && cur.from < maxEnd) {
      overlapIds.add(cur.id);
    }
    if (cur.to !== null && cur.to > cur.from) {
      maxEnd = maxEnd === null ? cur.to : Math.max(maxEnd, cur.to);
    }
  }

  return { reversedIds, overlapIds, outOfOrder };
};

// A sightseeing day can end in another city. Use only an unambiguous place
// named by the property itself, never a nearby stop from a combined map label.
function overnightArea(hotel, fallback) {
  const stops = hotel && window.findMatchingGazetteerStops?.(hotel);
  if (stops?.length !== 1) return fallback;
  const {nameEn, nameJa} = stops[0];
  const text = window.prepareGazetteerText(hotel);
  const labels = [nameEn, nameJa].flatMap(name => name.split(/\s*\/\s*|・/));
  // "Fukuoka (Hakata)" describes one area. "Kumamoto / Mt. Aso" describes two.
  const hits = labels.filter(label =>
    label.split(/[()（）]/).some(part => window.gazetteerKeyMatches(text, part)));
  return hits.length === 1 ? hits[0].split(/[（(]/)[0].trim() : fallback;
}

/**
 * Derives chronological overnight hotel stays directly from TripDay[] + hotelMeta + stayBookingRefs.
 * Consecutive overnight days with the same normalized hotel name merge into one stay block;
 * non-contiguous stays at the same hotel produce separate chronological stay blocks with occurrence counts.
 * @param {Array<Object>} days
 * @param {Object<string, Object>} [hotelMeta]
 * @param {Object<string, string>} [stayBookingRefs]
 * @returns {Array<DerivedHotelStay>}
 */
window.deriveHotelStaysFromDays = function(days, hotelMeta, stayBookingRefs) {
  const list = Array.isArray(days) ? days : [];
  const metaMap = hotelMeta && typeof hotelMeta === "object" ? hotelMeta : {};
  const refsMap = stayBookingRefs && typeof stayBookingRefs === "object" ? stayBookingRefs : {};
  const normKey = typeof window.normalizeHotelKey === "function"
    ? window.normalizeHotelKey
    : (s => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " "));
  const DEPARTURE_RE = window.DEPARTURE_HOTEL_RE || /departure|airport|return flight|no stay|帰国|出発|空港発|宿泊なし/i;

  const stays = [];
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
    if (!d || typeof d !== "object") continue;
    const hotelName = String(d.hotel || "").trim();
    const stayCost = Math.max(0, Math.round(Number(d.stay) || 0));
    const isLastDay = i === list.length - 1;
    if (stayCost === 0 && (!hotelName || DEPARTURE_RE.test(hotelName) || (isLastDay && list.length > 1))) {
      continue;
    }
    if (!hotelName && stayCost === 0) continue;

    const effectiveName = hotelName || `${String(d.region || "Japan").trim()} Hotel`;
    const hKey = normKey(effectiveName);
    const dayNum = Number(d.day) || (i + 1);
    const prev = stays.length > 0 ? stays[stays.length - 1] : null;
    const isContiguous = !!(prev && prev.hotelKey === hKey && prev._lastDayIdx === i - 1);

    if (isContiguous) {
      prev.dayNums.push(dayNum);
      prev.nights += 1;
      prev.totalJpy += stayCost;
      prev._rates.push(stayCost);
      prev._lastDayIdx = i;
      prev._lastDate = String(d.date || "").trim();
      if (!prev.url && d.hotelUrl) prev.url = String(d.hotelUrl).trim();
    } else {
      const m = metaMap[hKey] || {};
      stays.push({
        stayIndex: stays.length,
        hotelKey: hKey,
        stayKey: "",
        name: effectiveName,
        region: overnightArea(hotelName, String(d.region || "").trim()),
        checkIn: String(d.date || "").trim(),
        checkOut: "",
        nights: 1,
        dayNums: [dayNum],
        perNightJpy: stayCost,
        totalJpy: stayCost,
        hasVariableRates: false,
        luxury: stayCost >= 30000,
        url: String(m.url || d.hotelUrl || "").trim(),
        access: String(m.access || "").trim(),
        highlights: String(m.highlights || "").trim(),
        bookingNote: "",
        occurrenceNum: 1,
        occurrenceTotal: 1,
        _rates: [stayCost],
        _lastDayIdx: i,
        _lastDate: String(d.date || "").trim()
      });
    }
  }

  const keyTotals = {};
  stays.forEach(st => {
    keyTotals[st.hotelKey] = (keyTotals[st.hotelKey] || 0) + 1;
  });
  const keySeen = {};

  stays.forEach(st => {
    const nextDay = list[st._lastDayIdx + 1];
    let checkOut = "";
    if (nextDay && nextDay.date) {
      checkOut = String(nextDay.date).trim();
    } else if (st._lastDate && typeof window.shiftDateStringPreservingNote === "function") {
      checkOut = window.shiftDateStringPreservingNote(st._lastDate, 1) || st._lastDate;
    } else {
      checkOut = st._lastDate;
    }
    st.checkOut = checkOut;
    st.stayKey = `${st.checkIn || `d${st.dayNums[0]}`}|${st.hotelKey}`;
    st.perNightJpy = st.nights > 0 ? Math.round(st.totalJpy / st.nights) : 0;
    st.hasVariableRates = st._rates.some(r => r !== st._rates[0]);
    st.luxury = st.perNightJpy >= 30000;
    st.bookingNote = String(refsMap[st.stayKey] || "").trim();
    keySeen[st.hotelKey] = (keySeen[st.hotelKey] || 0) + 1;
    st.occurrenceNum = keySeen[st.hotelKey];
    st.occurrenceTotal = keyTotals[st.hotelKey] || 1;
    delete st._rates;
    delete st._lastDayIdx;
    delete st._lastDate;
  });

  return stays;
};

const _derivedStaysCache = new WeakMap();

function buildDerivedStaysSig(days, hotelMeta, stayBookingRefs) {
  const list = Array.isArray(days) ? days : [];
  let sig = String(list.length);
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
    if (!d) { sig += "|_"; continue; }
    sig += `|${d.day || ""}:${d.date || ""}:${d.region || ""}:${d.hotel || ""}:${d.stay || 0}:${d.hotelUrl || ""}`;
  }
  if (hotelMeta && typeof hotelMeta === "object") {
    const mk = Object.keys(hotelMeta);
    for (let i = 0; i < mk.length; i++) {
      const k = mk[i];
      const v = hotelMeta[k];
      if (v) sig += `\x01${k}=${v.url || ""}|${v.access || ""}|${v.highlights || ""}`;
    }
  }
  if (stayBookingRefs && typeof stayBookingRefs === "object") {
    const rk = Object.keys(stayBookingRefs);
    for (let i = 0; i < rk.length; i++) {
      const k = rk[i];
      sig += `\x02${k}=${stayBookingRefs[k] || ""}`;
    }
  }
  return sig;
}

/**
 * Convenience wrapper deriving chronological hotel stays from a TripDataset (memoized by structural signature).
 * @param {Object} dataset
 * @returns {Array<DerivedHotelStay>}
 */
window.getDerivedHotelStays = function(dataset) {
  if (!dataset || typeof dataset !== "object") return [];
  const sig = buildDerivedStaysSig(dataset.days, dataset.hotelMeta, dataset.stayBookingRefs);
  const cached = _derivedStaysCache.get(dataset);
  if (cached?.sig === sig) return cached.stays;
  const stays = window.deriveHotelStaysFromDays(dataset.days, dataset.hotelMeta, dataset.stayBookingRefs);
  _derivedStaysCache.set(dataset, { sig, stays });
  return stays;
};

// Inserting and extending a trip must use the same defaults. Never copy a booking.
window.createAdjacentDay = function(ref, day, blank, emptySlots, ja) {
  const region = ref?.region || "";
  const dayData = window.createTripDay({
    day, region, timeSlots: (emptySlots ?? blank) ? [] : undefined
  });
  if (!blank) {
    const hotel = window.resolveDefaultHotelForLocation(region);
    Object.assign(dayData, {
      hotel: (ja ? hotel?.nameJa : hotel?.nameEn) || "",
      hotelUrl: hotel?.url || "", suggestedHotel:true, stay: hotel?.perNightJpy || 12000,
      travelBase:1500, totalAllLegs:1500, fun:8000,
      legs:[ja ? "現地交通（約1,500円）" : "Local transport (¥1,500 est.)"]
    });
  }
  return dayData;
};

/**
 * Pure day-array resize & booking-ref date shift helper (extracted from state.js updateTripDates).
 * Mutates dataEn.days / dataJa.days and stayBookingRefs in place and returns { startDate, endDate, shrunk }.
 */
window.resizeTripDays = function(dataEn, dataJa, opts) {
  const o = opts || {};
  const daysEn = (dataEn && Array.isArray(dataEn.days)) ? dataEn.days : [];
  const daysJa = (dataJa && Array.isArray(dataJa.days)) ? dataJa.days : [];
  const targetDayCount = Math.max(1, Math.min(60, parseInt(o.targetDayCount, 10) || daysEn.length || 1));
  const startStr = o.startStr ?? "2026-10-21";
  const dateKeys = daysEn.map(d => d.date || "d" + d.day);
  const isDraft = !!o.isDraft;

  const isCleanBlank = o.cleanBlank ?? (isDraft && daysEn.length > 0 && daysEn.every(d => (Number(d.stay) || 0) === 0 && (Number(d.fun) || 0) === 0));

  while (daysEn.length < targetDayCount) {
    const nextNum = daysEn.length + 1;
    daysEn.push(window.createAdjacentDay(daysEn.at(-1), nextNum, isCleanBlank, o.emptySlots, false));
    daysJa.push(window.createAdjacentDay(daysJa.at(-1), nextNum, isCleanBlank, o.emptySlots, true));
  }

  let shrunk = false;
  if (o.allowShrink && daysEn.length > targetDayCount) {
    daysEn.length = targetDayCount;
    daysJa.length = targetDayCount;
    shrunk = true;
  }

  const range = window.reindexDayDates(daysEn, daysJa, startStr);

  const deltaDays = Number(o.deltaDays) || 0;
  // Undated stays use the existing dN fallback until the user sets the trip date.
  const dateChanged = daysEn[0] && dateKeys[0] !== (daysEn[0].date || "d1");
  if (dateChanged || deltaDays !== 0) {
    [dataEn, dataJa].forEach(ds => {
      if (!ds || !ds.stayBookingRefs || typeof ds.stayBookingRefs !== "object") return;
      const shifted = {};
      Object.keys(ds.stayBookingRefs).forEach(k => {
        const sep = k.indexOf("|");
        if (sep > 0) {
          const oldDate = k.slice(0, sep);
          const rest = k.slice(sep);
          const day = daysEn[dateKeys.indexOf(oldDate)];
          const nextDate = day ? (day.date || "d" + day.day)
            : (window.shiftDateStringPreservingNote(oldDate, deltaDays) || oldDate);
          shifted[nextDate + rest] = ds.stayBookingRefs[k];
        } else {
          shifted[k] = ds.stayBookingRefs[k];
        }
      });
      ds.stayBookingRefs = shifted;
    });
  }

  return { startDate: range.startDate, endDate: range.endDate, shrunk };
};
