// Draft helpers are pure. No UI state or catalog lookups belong here.
window.tripDraft = (function() {
  // Count the departure day in the last stop. Preserve the old even split of nights.
  function allocateDays(total, count, requested = []) {
    if (!count || count > total) return [];
    if (requested.length === count && requested.every(n => Number.isInteger(n) && n > 0) &&
        requested.reduce((a,b) => a+b, 0) === total) return requested.slice();
    const nights = total - 1;
    return Array.from({length: count}, (_, i) =>
      Math.floor(nights / count) + Number(i < nights % count) + Number(i === count - 1));
  }

  // Once the traveller has apportioned the trip, absorb length changes from the end.
  // A stop added later gets at least one day, even on a return visit.
  function fitDays(total, requested) {
    const count = requested.length;
    if (count > total || !count || !requested.some(n=>n>0)) return allocateDays(total,count);
    const days = requested.map(n=>Number.isInteger(n) && n>0 ? n : 1);
    let spare = total - days.reduce((a,b)=>a+b,0);
    for (let i=count-1;i>=0 && spare;i--) {
      const delta = Math.max(1-days[i],spare);
      days[i]+=delta;
      spare-=delta;
    }
    return days;
  }

  // Protect the edited stop and keep every other stop at least one day long.
  function moveDays(days, index, value) {
    const result = days.slice();
    let delta = value - days[index];
    if (!Number.isInteger(value) || value < 1 || !days[index] || days.length < 2) return result;
    for (let step = 1; step < days.length && delta; step++) {
      const neighbor = (index + step) % days.length;
      const take = Math.min(delta, result[neighbor] - 1);
      result[neighbor] -= take;
      result[index] += take;
      delta -= take;
    }
    return result;
  }

  function validRange(from, to) {
    const start = window.parseTimeMinutes(from);
    const end = window.parseTimeMinutes(to);
    return start != null && end != null && start < end;
  }

  // Accept a simple time range and title or a pasted spreadsheet row.
  function parsePlans(text, categories) {
    const rows = [], errors = [];
    const kinds = new Map();
    for (const c of categories) {
      for (const label of [c.key, c.labelEn, c.labelJa]) kinds.set(label.toLowerCase(), c.key);
    }
    String(text).split(/\r?\n/).forEach((line, i) => {
      if (!line.trim()) return;
      const fields = line.split("\t").map(v => v.trim());
      const match = line.trim().match(/^(\d{1,2}:\d\d)\s*(?:[-–—〜～→]|\s)\s*(\d{1,2}:\d\d)\s+(.+)$/);
      const [from, to, desc, kind = "", locFrom = "", locTo = "", placeName = ""] =
        fields.length >= 3 ? fields : (match?.slice(1) || []);
      const category = kind ? kinds.get(kind.toLowerCase()) : "sightseeing";
      if (!validRange(from, to) || !desc || !category || fields.length > 7) {
        errors.push(i + 1);
        return;
      }
      rows.push({timeFrom:from.padStart(5,"0"), timeTo:to.padStart(5,"0"), desc, category, locFrom, locTo,...(placeName?{placeName}:{})});
    });
    return { rows, errors };
  }
  return { allocateDays, fitDays, moveDays, validRange, parsePlans };
})();
