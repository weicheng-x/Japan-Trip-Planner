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
 * Adds deltaMins to an HH:MM string, clamped to 00:00..23:30.
 * @param {string} hhmm
 * @param {number} deltaMins
 * @returns {string}
 */
window.addMinutesToHHMM = function(hhmm, deltaMins) {
  const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return "10:30";
  let total = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(deltaMins) || 0);
  total = Math.max(0, Math.min(23 * 60 + 30, total));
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
