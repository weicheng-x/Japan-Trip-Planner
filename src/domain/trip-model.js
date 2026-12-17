// EN holds shared facts. Project them into the two localized v3 datasets at edit boundaries.
// Text (including leg descriptions and hotel names) always belongs to its own locale.
(function() {
  const facts = ["day", "date", "stay", "travelBase", "travelActualAdd", "fun", "jrOnly",
    "totalAllLegs", "passCovered", "_syncedPassCost", "_syncedRailYouPay", "airfareJpy",
    "extraTransitJpy", "suggestedHotel", "_hotelManual", "bookingRef", "transitLegs"];

  window.projectDayFacts = function(source, target) {
    if (!source || !target || source === target) return;
    for (const key of facts) {
      if (source[key] === undefined) delete target[key];
      else target[key] = key === "transitLegs" ? source[key].map(l => ({ ...l })) : source[key];
    }
  };

  // Keep the v3 check-in index for older readers, while bookings follow the nights
  // through splits, merges, moving the start date and reordering individual days.
  window.indexNightBookings = function(en, ja) {
    for (const ds of [en, ja]) {
      if (!ds) continue;
      const refs = {};
      for (const stay of window.deriveHotelStaysFromDays(ds.days, ds.hotelMeta, {})) {
        const notes = stay.dayNums.map(n => en.days[n - 1]?.bookingRef).filter(Boolean);
        if (notes.length) refs[stay.stayKey] = [...new Set(notes)].join(" / ");
      }
      ds.stayBookingRefs = refs;
    }
  };

  window.reconcileTripDays = function(en, ja) {
    if (!en?.days || !ja?.days) return;
    for (const ds of [en, ja]) {
      if (!Object.keys(ds.stayBookingRefs || {}).length) continue;
      for (const st of window.getDerivedHotelStays(ds)) {
        if (!st.bookingNote || st.dayNums.some(n => en.days[n - 1]?.bookingRef)) continue;
        for (const n of st.dayNums) if (en.days[n - 1]) en.days[n - 1].bookingRef = st.bookingNote;
      }
    }
    en.days.forEach((d, i) => {
      const other = ja.days[i];
      if (d.legs?.length && !d.transitLegs?.length) d.transitLegs = window.transitLegRecords(d);
      window.projectDayFacts(d, other);
      // Older duplicated days generated two unrelated sets of slot IDs.
      d.timeSlots?.forEach((slot, j) => {
        const paired = other?.timeSlots?.[j];
        if (paired && /^slot_dup/.test(slot.id) && /^slot_dup/.test(paired.id)) paired.id = slot.id;
      });
    });
    if (en.days.some(d => d.bookingRef)) window.indexNightBookings(en, ja);
  };
})();
