// Pure Date & Time Arithmetic Domain Module (zero DOM, zero window.state)

/** @type {readonly string[]} */
window.DOW_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** @type {readonly string[]} */
window.DOW_JA = ["日", "月", "火", "水", "木", "金", "土"];

/**
 * Formats a local Date instance as YYYY-MM-DD.
 * @param {Date} dt
 * @returns {string}
 */
window.formatDateYMD = function(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

/**
 * Parses an ISO YYYY-MM-DD string (or fallback date string) into a local midnight Date.
 * @param {string|Date|null|undefined} str
 * @returns {Date|null}
 */
window.parseDateLocal = function(str) {
  if (!str) return null;
  if (str instanceof Date) {
    return isNaN(str.getTime()) ? null : new Date(str.getFullYear(), str.getMonth(), str.getDate());
  }
  const iso = String(str).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

/**
 * Adds offsetDays to a YYYY-MM-DD date string using local calendar arithmetic (DST & leap-year safe).
 * @param {string} baseYmd
 * @param {number} offsetDays
 * @returns {{ ymd: string, dowIdx: number }}
 */
window.addDaysYmd = function(baseYmd, offsetDays) {
  const base = window.parseDateLocal(baseYmd) || new Date(2026, 9, 21);
  const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + (Number(offsetDays) || 0));
  return { ymd: window.formatDateYMD(dt), dowIdx: dt.getDay() };
};

/**
 * Shifts a date string while preserving any trailing parenthetical note (e.g. "2026-10-21 (late check-in)").
 * @param {string|null|undefined} raw
 * @param {number} deltaDays
 * @returns {string}
 */
window.shiftDateStringPreservingNote = function(raw, deltaDays) {
  if (!raw) return raw || "";
  const str = String(raw);
  const m = str.match(/^([^\(（]+)([\s\S]*)$/);
  const datePart = m ? m[1].trim() : str.trim();
  const suffix = m && m[2] ? (" " + m[2].trim()) : "";
  const parsed = window.parseDateLocal(datePart);
  if (!parsed) return str;
  const shifted = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate() + (Number(deltaDays) || 0));
  return window.formatDateYMD(shifted) + suffix;
};

/**
 * Parses "HH:MM" into integer minutes [0..1439], or null if invalid.
 * @param {string|null|undefined} hhmm
 * @returns {number|null}
 */
window.parseTimeMinutes = function(hhmm) {
  const m = String(hhmm == null ? "" : hhmm).trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
};

/**
 * Adds deltaMins to an HH:MM string, clamped to 00:00..23:59.
 * @param {string} hhmm
 * @param {number} deltaMins
 * @returns {string}
 */
window.addMinutesToHHMM = function(hhmm, deltaMins) {
  const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return "10:30";
  let total = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(deltaMins) || 0);
  total = Math.max(0, Math.min(23 * 60 + 59, total));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

/**
 * Reindexes day numbers, dates, and weekday labels on paired EN/JA day arrays.
 * @param {Array<Object>} enDays
 * @param {Array<Object>} jaDays
 * @param {string} startDateStr
 * @returns {{ startDate: string, endDate: string }}
 */
window.reindexDayDates = function(enDays, jaDays, startDateStr) {
  if (startDateStr === "") {
    [enDays, jaDays].forEach(days => (days || []).forEach((d, i) => {
      d.day = i + 1;
      d.date = "";
      d.dow = "";
    }));
    return { startDate: "", endDate: "" };
  }
  const startDt = window.parseDateLocal(startDateStr || "2026-10-21") || new Date(2026, 9, 21);
  const listEn = Array.isArray(enDays) ? enDays : [];
  const listJa = Array.isArray(jaDays) ? jaDays : [];
  for (let i = 0; i < listEn.length; i++) {
    const dt = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate() + i);
    const ymd = window.formatDateYMD(dt);
    const dowIdx = dt.getDay();
    listEn[i].day = i + 1;
    listEn[i].date = ymd;
    listEn[i].dow = window.DOW_EN[dowIdx];
    if (listJa[i]) {
      listJa[i].day = i + 1;
      listJa[i].date = ymd;
      listJa[i].dow = window.DOW_JA[dowIdx];
    }
  }
  const finalDt = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate() + Math.max(0, listEn.length - 1));
  return {
    startDate: window.formatDateYMD(startDt),
    endDate: window.formatDateYMD(finalDt)
  };
};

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
  const daysJa = window.DOW_JA;
  const todayLabelEn = `${daysEn[today.getDay()]}, ${today.getDate()} ${monthsEn[today.getMonth()]} ${today.getFullYear()}`;
  const todayLabelJa = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日(${daysJa[today.getDay()]})`;

  const sDt = window.parseDateLocal(startDateYmd);
  const eDt = window.parseDateLocal(endDateYmd) || sDt;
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

// Seasons follow the departure month. Floating trips use the spring palette.
window.getSeasonInfoFromDate = function(dateStr) {
  const month=Number(String(dateStr || "").split("-")[1]);
  if (!(month>=1 && month<=12) || (month>=3 && month<=5)) return {key:"sakura",titlePrefixEn:"Spring",titlePrefixJa:"春"};
  if (month>=6 && month<=8) return {key:"summer",titlePrefixEn:"Summer",titlePrefixJa:"夏"};
  if (month>=9 && month<=11) return {key:"autumn",titlePrefixEn:"Autumn",titlePrefixJa:"秋"};
  return {key:"winter",titlePrefixEn:"Winter",titlePrefixJa:"冬"};
};
