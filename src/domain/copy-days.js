// Plan edits before applying any of them. One entry describes the exact changes
// and conflicts for one destination, regardless of the active language.
(function() {
  const key = text => String(text || "").trim().toLowerCase().replace(/\s+/g," ");
  function preview(en, ja, source, targets, options) {
    const from = en.days[source], other = ja.days[source];
    if (!from || !other) return [];
    const fares = window.transitLegRecords(from);
    return [...new Set(targets)].filter(i=>Number.isInteger(i) && i!==source && en.days[i] && ja.days[i]).map(i=>{
      const to = en.days[i], paired = ja.days[i];
      const row = {index:i, stay:false, legs:[], conflicts:[]};
      if (options.stay && (from.hotel || from.stay)) {
        if (i===en.days.length-1) row.conflicts.push("departure");
        else if (to.bookingRef || paired.bookingRef) row.conflicts.push("booked");
        else if ((to.hotel || paired.hotel || to.stay) && !options.replace) row.conflicts.push("occupied");
        else if (to.hotel===from.hotel && to.stay===from.stay && paired.hotel===other.hotel) row.conflicts.push("same");
        else row.stay=true;
      }
      const used = new Set((to.legs || []).map(key));
      for (const j of new Set(options.legs)) {
        if (!Number.isInteger(j) || !fares[j] || !key(from.legs[j])) continue;
        const label = key(from.legs[j]);
        if (used.has(label)) { row.conflicts.push("duplicate"); continue; }
        used.add(label);
        row.legs.push({en:from.legs[j], ja:other.legs?.[j] || from.legs[j], record:fares[j]});
      }
      return row;
    });
  }

  function apply(en,ja,source,changes,merged) {
    for (const {index,stay,legs} of changes) {
      if (!stay && !legs.length) continue;
      const d=en.days[index], paired=ja.days[index];
      if (stay) {
        for (const data of [en,ja]) {
          const original=data.days[source];
          Object.assign(data.days[index],{
            hotel:original.hotel || "", hotelUrl:original.hotelUrl || "",
            stay:en.days[source].stay, _hotelManual:true
          });
        }
      }
      for (const leg of legs) {
        window.editTransitLeg(d,merged,null,leg.record);
        (d.legs ??= []).push(leg.en);
        (paired.legs ??= []).push(leg.ja);
      }
      window.projectDayFacts(d,paired);
    }
    window.indexNightBookings(en,ja);
  }
  window.dayCopy = {preview,apply};
})();
