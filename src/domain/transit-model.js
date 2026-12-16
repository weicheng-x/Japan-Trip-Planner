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
        return {
          added: !!saved.added, kind: saved.kind, fare: yen(saved.fare), operator: String(saved.operator || ""),
          ...(saved.needsReview===true ? {needsReview:true} : {}),
          ...(saved.line && saved.operator ? {line:String(saved.line)} : {})
        };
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

  // New unclassified fares count as cash until the traveller identifies the service.
  // Legacy aggregate JR fares remain authoritative unless the label mixes operators.
  function ambiguous(text) {
    const rail=/\bjr\b|shinkansen|yamanote|narita express|haruka|新幹線|山手線|成田エクスプレス/i;
    const other=/metro|subway|odakyu|keikyu|nankai|tobu|taxi|tram|地下鉄|小田急|京急|南海|東武/i;
    const services=String(text).replace(/non[- ]?jr|非jr|jr以外/ig,"");
    const localMix=/yui rail|metro|subway|ゆいレール|地下鉄/i.test(services) && /taxi|bus|タクシー|バス/i.test(services);
    return (localMix || (rail.test(services) && other.test(services))) && /[+&／/]|\bor\b|または|又は/i.test(services);
  }
  window.legNeedsReview = function(leg,label,pass) {
    if (leg.kind==="air" || leg.line) return false;
    if (leg.needsReview || ambiguous(label) || /\b(?:tbd|unknown|unconfirmed)\b|未確認|未確定/i.test(label)) return true;
    if (leg.kind!=="jr" || !pass?.excludeTokaidoShinkansen) return false;
    return /shinkansen|新幹線/i.test(label) &&
      !/t[oō]kaid[oō]|hokuriku|san[y’' ]+[oō]|tohoku|kyushu|h[oō]kkaid[oō]|j[oō]etsu|東海道|北陸|山陽|東北|九州|北海道|上越/i.test(label);
  };

  // Reclassifying a leg moves its price between columns without changing the
  // day's total. Reject a split that conflicts with manually supplied totals.
  window.reviewTransitLeg = function(day,index,kind,operator,line) {
    const records=window.transitLegRecords(day);
    const current=records[index];
    if (!current || current.kind==="air" || !["jr","nonJr"].includes(kind) ||
        !operator.trim() || !line.trim()) return null;
    const total=yen(day.totalAllLegs);
    const single=records.filter(r=>r.kind!=="air").length===1;
    const fare=single ? total : current.fare;
    const jr=single ? (kind==="jr" ? total : 0) :
      yen(day.jrOnly)+(current.kind===kind ? 0 : kind==="jr" ? fare : -fare);
    if (jr<0 || jr>total || (!single && !fare && kind!==current.kind)) return null;
    records[index]={added:!!current.added,kind,fare,operator:operator.trim(),line:line.trim()};
    return {jrOnly:jr,transitLegs:records};
  };

  window.coveredLocalFare = function(d, pass, local) {
    const keys = pass.nonJrKeywords || [];
    const cap = Math.min(local, pass.maxDailyCovered || local);
    if (!cap) return 0;
    const match = text => keys.some(k => String(text).toLowerCase().includes(k));
    const legs = window.transitLegRecords(d).filter(l => l.kind === "nonJr");
    if (!legs.length) return !keys.length || match(d.routeJp) ? cap : 0;
    const eligible = legs.filter(l => !window.legNeedsReview(l,l.operator,pass) && (!keys.length || match(l.operator+" "+(l.line||""))));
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
