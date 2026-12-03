// Pure Itinerary Day Factory, Seasonal Weather Tips & Time-Slot Defaults (zero DOM, zero window.state)

/**
 * Creates a canonical TripDay object with normalized integer JPY costs and safe defaults.
 * @param {Object} [opts]
 * @returns {TripDay}
 */
window.createTripDay = function(opts) {
  const o = opts || {};
  const stay = Math.max(0, Math.round(Number(o.stay) || 0));
  const travelBase = Math.max(0, Math.round(Number(o.travelBase) || 0));
  const travelActualAdd = Math.max(0, Math.round(Number(o.travelActualAdd) || 0));
  const fun = Math.max(0, Math.round(Number(o.fun) || 0));
  const jrOnly = Math.max(0, Math.round(Number(o.jrOnly) || 0));
  const totalAllLegs = Math.max(jrOnly, Math.round(Number(o.totalAllLegs != null ? o.totalAllLegs : jrOnly) || 0));

  const dayObj = {
    day: Math.max(1, parseInt(o.day, 10) || 1),
    dow: String(o.dow || "Mon"),
    date: String(o.date || ""),
    region: String(o.region || "Tokyo"),
    routeJp: String(o.routeJp || ""),
    routeEn: String(o.routeEn || ""),
    stay,
    travelBase,
    travelActualAdd,
    fun,
    hotel: String(o.hotel || ""),
    hotelUrl: String(o.hotelUrl || ""),
    passCovered: !!o.passCovered,
    needsAttention: !!o.needsAttention,
    jrOnly,
    totalAllLegs,
    legs: Array.isArray(o.legs) ? o.legs.slice() : [],
    tip: String(o.tip || ""),
    timeSlots: o.timeSlots !== undefined ? o.timeSlots : undefined
  };
  if (o._regionOverridden) dayObj._regionOverridden = true;
  return dayObj;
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
  let key = seasonKeyOverride;
  if (!key) {
    if (typeof window.getSeasonInfoFromDate === "function") {
      key = window.getSeasonInfoFromDate(dateStr).key;
    } else {
      const m = parseInt(String(dateStr || "").split("-")[1], 10);
      key = (m >= 6 && m <= 8) ? "summer" : (m >= 9 && m <= 11) ? "autumn" : (m === 12 || m <= 2) ? "winter" : "sakura";
    }
  }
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
      locFrom: last.locTo || (d.region || (en ? "Tokyo" : "東京")),
      locTo: ""
    };
  }
  return {
    timeFrom: "09:00",
    timeTo: "10:30",
    locFrom: (d && d.region) || (en ? "Tokyo" : "東京"),
    locTo: ""
  };
};
