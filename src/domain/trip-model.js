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

  // Shared times and links follow the slot ID. Preserve independently translated text.
  window.applyPlanEdit = function(active, other, dayIdx, slot, edit) {
    const { timeFrom, timeTo, category, desc, from, to, placeName, mapUrl, rawRef, linkVal } = edit;
    const old = { ...slot };
    const oldLink = old.linkType && old.linkId != null && old.linkId !== "" ? old.linkType + ":" + old.linkId : "";
    const changedLink = oldLink !== linkVal || category !== old.category;
    const separator = category !== old.category && oldLink === linkVal ? -1 : linkVal.indexOf(":");
    const linkType = separator < 0 ? "" : linkVal.slice(0, separator);
    const linkId = separator < 0 ? "" : linkVal.slice(separator + 1);
    const hotel = linkType === "hotel" && window.getDerivedHotelStays(active)[Number(linkId)];
    const isTabelog = window.TABELOG_HOST_RE.test(rawRef);
    const fields = { desc, locFrom:from, locTo:to, mapUrl,
      placeName: to !== old.locTo && placeName === old.locTo && !linkId ? to : placeName };

    function apply(dataset, target) {
      Object.assign(target, { timeTo, category });
      for (const [field, value] of Object.entries(fields)) {
        if (value === (old[field] || "")) continue;
        if (dataset === active || !target[field] || target[field] === old[field]) target[field] = value;
      }
      if (rawRef !== (old.tabelogUrl || old.refUrl || "")) {
        target.tabelogUrl = isTabelog ? rawRef : "";
        target.refUrl = isTabelog ? "" : rawRef;
      }
      if (changedLink) {
        delete target.manualHotel;
        Object.assign(target, { linkType, linkId });
        if (hotel) {
          const stays = window.getDerivedHotelStays(dataset);
          const index = stays.findIndex(h => h.dayNums.includes(hotel.dayNums[0]));
          if (index >= 0) {
            target.manualHotel = stays[index].hotelKey;
            target.linkId = String(index);
            if (placeName === old.placeName) target.placeName = stays[index].name;
          }
        }
      }
      window.moveSlotStart(dataset.days[dayIdx].timeSlots, target, timeFrom);
    }
    apply(active, slot);
    const paired = other?.days[dayIdx]?.timeSlots?.find(s => String(s.id) === String(slot.id));
    if (paired) apply(other, paired);
  };
})();
