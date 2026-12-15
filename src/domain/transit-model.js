// A v3 day retains its localized leg labels. Fare records use the same order in both languages.
(function() {
  const yen = n => Math.max(0, Math.round(Number(n) || 0));

  // Older presets mix distributed pass prices, cash fares and flights in travelBase.
  // Only infer the airfare once, before touching the original ledger.
  window.transitAmounts = function(d, merged) {
    const base = yen(d.travelBase) - yen(d._syncedPassCost);
    const pending = merged ? 0 : yen(d.travelActualAdd);
    const all = yen(d.totalAllLegs);
    const booked = d._syncedRailYouPay == null ? Math.max(0, all - pending) : yen(d._syncedRailYouPay);
    const hasFlight = /flight|airfare|航空券|✈|airport departure|arrive japan/i.test(
      [d.routeJp, d.routeEn, ...(d.legs || [])].join(" ")
    );
    const airfare = d.airfareJpy != null ? yen(d.airfareJpy) : hasFlight ? yen(base - booked) : 0;
    const extra = d.extraTransitJpy != null ? yen(d.extraTransitJpy)
      : Math.max(0, yen(d.travelActualAdd) - all, !hasFlight && !d.passCovered ? base - booked : 0);
    return { airfareJpy: airfare, extraTransitJpy: extra };
  };

  /** @returns {Array<{fare:number, kind:string, operator:string}>} */
  window.transitLegRecords = function(d) {
    return (d.legs || []).map((label, i) => {
      const saved = d.transitLegs && d.transitLegs[i];
      if (saved && ["jr", "nonJr", "air"].includes(saved.kind)) {
        return { added: !!saved.added, kind: saved.kind, fare: yen(saved.fare), operator: String(saved.operator || "") };
      }
      const text = String(label);
      const meta = window.parseTransitLegMeta(text);
      // Aggregate amounts in older presets are authoritative for unambiguous days.
      if ((/flight|airfare|航空券|✈|\b[A-Z]{3} .+→ [A-Z]{3}\b/i.test(text) || meta.fare === d.airfareJpy) && meta.fare > yen(d.totalAllLegs)) meta.kind = "air";
      else if (d.jrOnly > 0 && (d.jrOnly === d.totalAllLegs || /JR Bus|JRバス/i.test(text))) meta.kind = "jr";
      else if (!d.jrOnly) meta.kind = "nonJr";
      return { ...meta, operator: text.toLowerCase() };
    });
  };

  window.coveredLocalFare = function(d, pass, local) {
    const keys = pass.nonJrKeywords || [];
    const cap = Math.min(local, pass.maxDailyCovered || local);
    if (!keys.length || !cap) return cap;
    const match = text => keys.some(k => String(text).toLowerCase().includes(k));
    const legs = window.transitLegRecords(d).filter(l => l.kind === "nonJr");
    if (!legs.length) return match(d.routeJp) ? cap : 0;
    const eligible = legs.filter(l => match(l.operator));
    const priced = eligible.reduce((sum, l) => sum + l.fare, 0);
    // With only an aggregate fare, never assume unpriced mixed services are covered.
    return Math.min(cap, priced || (eligible.length === legs.length ? local : 0));
  };

  window.applyManualTravel = function(d, value, merged) {
    const base = yen(value);
    const { airfareJpy } = window.transitAmounts(d, merged);
    const air = Math.min(base, airfareJpy);
    const pending = merged ? 0 : yen(d.travelActualAdd);
    const ground = base - air + pending;
    const oldAll = yen(d.totalAllLegs);
    const jr = oldAll ? Math.min(ground, Math.round(ground * yen(d.jrOnly) / oldAll))
      : window.parseTransitLegMeta([d.routeJp, d.routeEn].join(" ")).kind === "jr" ? ground : 0;
    // Preserve the ticket prices of an already-synced pass. Changes here are cash adjustments.
    if (d._syncedRailYouPay != null && d.passCovered) {
      d.extraTransitJpy = yen(base - air - d._syncedRailYouPay);
    } else {
      d.totalAllLegs = ground;
      d.jrOnly = jr;
      d.extraTransitJpy = 0;
      delete d._syncedRailYouPay;
    }
    d.airfareJpy = air;
    d.travelBase = base;
  };

  // Keep descriptive text and exact amounts separate, including when a label contains several prices.
  window.editTransitLeg = function(d, merged, index, record) {
    Object.assign(d, window.transitAmounts(d, merged));
    const records = window.transitLegRecords(d);
    const adding = !!record;
    const leg = adding ? record : records[index];
    if (!leg) return;
    const delta = (adding ? 1 : -1) * yen(leg.fare);
    if (adding) records.push({ ...leg, added: true });
    else records.splice(index, 1);
    d.transitLegs = records;
    if (leg.kind === "air") {
      d.airfareJpy = yen(d.airfareJpy + delta);
      d.travelBase = yen(d.travelBase + delta);
      return;
    }
    const isJr = leg.kind === "jr";
    const jr = yen(d.jrOnly);
    const local = yen(d.totalAllLegs - jr);
    d.jrOnly = isJr ? yen(jr + delta) : jr;
    d.totalAllLegs = d.jrOnly + (isJr ? local : yen(local + delta));
    const deferred = !adding && !leg.added && (!isJr || !d.passCovered) ? Math.min(-delta, yen(d.travelActualAdd)) : 0;
    d.travelActualAdd = yen(d.travelActualAdd - deferred);
    const cashDelta = !adding && !leg.added && isJr && d.passCovered ? 0 : delta + (merged ? 0 : deferred);
    d.travelBase = Math.max(d.airfareJpy, yen(d.travelBase + cashDelta));
  };
})();
