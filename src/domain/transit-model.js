// A v3 day retains its localized leg labels. Fare records use the same order in both languages.
(function() {
  const yen = n => Math.max(0, Math.round(Number(n) || 0));

  const flight = /flight|airfare|航空券|✈|\b(?:ANA|JAL|NH\d+|JL\d+)\b.*(?:→|↔)|\b[A-Z]{3}\s*~?\d{1,2}:\d{2}\s*→\s*[A-Z]{3}\b/i;
  const prices = text => text.match(/[¥￥]\s*[\d,]+|[\d,]+\s*(?:円|jpy\b)/gi) || [];

  // A price in a label is a convenience only when the charge is unambiguous.
  window.readFareEntry = function(label, kind, amount, jrAmount) {
    const text = label.trim();
    if (!text) return {error:"name"};
    const found = prices(text);
    if (amount === "" && found.length > 1) return {error:"prices"};
    const parsed = window.parseTransitLegMeta(text,kind);
    const fare = amount === "" ? parsed.fare : Math.round(Number(amount));
    if (!Number.isSafeInteger(fare) || fare < 0) return {error:"price"};
    // A trailing price is normally the whole charge. Keep descriptions of partial costs ("subway ¥330 plus taxi").
    if (amount !== "" && found.length === 1 && text.replace(/[)）\s]+$/,"").endsWith(found[0]) &&
        Number(found[0].replace(/\D/g,"")) !== fare) return {error:"conflict"};
    const type = kind === "mixed" || kind === "air" ? kind : kind==="auto" && flight.test(text) ? "air" : parsed.kind;
    const record = {fare,kind:type,operator:text.toLowerCase()};
    if (type === "mixed") {
      const jr = Math.round(Number(jrAmount));
      if (!Number.isSafeInteger(jr) || jr <= 0 || jr >= fare) return {error:"split"};
      record.jrFare = jr;
    } else if (kind === "auto" && type === "nonJr" &&
      !/non-jr|metro|subway|bus|taxi|tram|ropeway|monorail|ferry|keikyu|odakyu|nankai|tobu|地下鉄|バス|タクシー|京急|小田急|南海|東武|私鉄/i.test(text)) {
      record.needsReview = true;
    }
    return {record, label:fare && !found.length ? `${text} (¥${fare.toLocaleString("en-US")})` : text};
  };

  window.jrPortion = leg => leg.kind === "jr" ? leg.fare : leg.kind === "mixed" ? Math.min(leg.fare, yen(leg.jrFare)) : 0;

  // Older presets mix distributed pass prices, cash fares and flights in travelBase.
  // Only infer the airfare once, before touching the original ledger.
  window.transitAmounts = function(d, merged) {
    const base = yen(d.travelBase) - yen(d._syncedPassCost);
    const pending = merged ? 0 : yen(d.travelActualAdd);
    const all = yen(d.totalAllLegs);
    const booked = d._syncedRailYouPay == null ? Math.max(0, all - pending) : yen(d._syncedRailYouPay);
    const route=[d.routeJp,d.routeEn,...(d.legs||[])].join(" ");
    const hasFlight = flight.test(route) || /airport departure|arrive japan/i.test(route);
    const airfare = d.airfareJpy != null ? yen(d.airfareJpy) : hasFlight ? yen(base - booked) : 0;
    const extra = d.extraTransitJpy != null ? yen(d.extraTransitJpy)
      : Math.max(0, yen(d.travelActualAdd) - all, !hasFlight && !d.passCovered ? base - booked : 0);
    return { airfareJpy: airfare, extraTransitJpy: extra };
  };

  /** @returns {Array<{fare:number, kind:string, operator:string}>} */
  window.transitLegRecords = function(d) {
    const records = (d.legs || []).map((label, i) => {
      const saved = d.transitLegs && d.transitLegs[i];
      if (saved && ["jr", "nonJr", "air", "mixed"].includes(saved.kind)) {
        return {
          added: !!saved.added, kind: saved.kind, fare: yen(saved.fare), operator: String(saved.operator || ""),
          ...(saved.kind==="mixed" ? {jrFare:window.jrPortion(saved)} : {}),
          ...(saved.needsReview===true ? {needsReview:true} : {}),
          ...(saved.line && saved.operator ? {line:String(saved.line)} : {})
        };
      }
      const text = String(label);
      const meta = window.parseTransitLegMeta(text);
      // Aggregate amounts in older presets are authoritative for unambiguous days.
      if ((flight.test(text) || meta.fare===d.airfareJpy) && meta.fare>yen(d.totalAllLegs)) meta.kind="air";
      else if (d.jrOnly > 0 && (d.jrOnly === d.totalAllLegs || (/JR Bus|JRバス/i.test(text) && !/non-jr|jr以外/i.test(text)))) meta.kind = "jr";
      else if (!d.jrOnly) meta.kind = "nonJr";
      return { ...meta, operator: text.toLowerCase() };
    });
    if (!d.transitLegs?.length) reconcileLegs(d,records);
    return records;
  };

  // The catalog keeps prices in both the journey text and the daily ledger.
  // Accept a split only when it reconciles to the saved total without guessing.
  function reconcileLegs(day,records) {
    const ground = records.filter(r=>r.kind!=="air");
    const gap = yen(day.totalAllLegs) - ground.reduce((s,r)=>s+r.fare,0);
    if (gap) {
      const candidates = ground.filter(r=>{
        const parts=prices(r.operator).map(p=>window.parseTransitLegMeta(p).fare);
        return parts.length>1 && (parts.includes(r.fare+gap) || parts.reduce((a,b)=>a+b,0)===r.fare+gap);
      });
      if (candidates.length!==1) return;
      candidates[0].fare+=gap;
    }
    const delta = yen(day.jrOnly) - ground.reduce((s,r)=>s+window.jrPortion(r),0);
    if (!delta) return;
    const eligible = ground.filter(r=>delta<0 ? r.kind==="jr" :
      r.kind==="nonJr" && (!/non-(?:jr|pass)|非jr|jr以外/i.test(r.operator) || /[\d,]+\s*jr\b/i.test(r.operator)));
    // A single grouped fare can cover multiple operators, e.g. JR and Izukyu.
    const equal = eligible.filter(r=>r.fare===Math.abs(delta));
    const rail = eligible.filter(r=>r.fare>Math.abs(delta) &&
      (ground.length===1 || /\bjr\b|\brail\b|odoriko|新幹線|鉄道/i.test(r.operator)));
    if (equal.length===1 && !rail.length) {
      equal[0].kind=delta>0?"jr":"nonJr";
    } else if (!equal.length && rail.length===1) {
      const leg=rail[0];
      Object.assign(leg,{kind:"mixed",jrFare:window.jrPortion(leg)+delta});
      // The ledger may record some JR travel without naming that operator.
      if (!/\bjr\b|odoriko|新幹線|鉄道/i.test(leg.operator)) leg.needsReview=true;
    } else if (eligible.reduce((s,r)=>s+r.fare,0)===Math.abs(delta)) {
      for (const r of eligible) r.kind=delta>0?"jr":"nonJr";
    } else {
      for (const r of eligible) r.needsReview=true;
    }
  }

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
    if (leg.needsReview) return true;
    if (leg.kind==="mixed") return false;
    if (ambiguous(label) || /\b(?:tbd|unknown|unconfirmed)\b|未確認|未確定/i.test(label)) return true;
    if (leg.kind!=="jr" || !pass?.excludeTokaidoShinkansen) return false;
    return /shinkansen|新幹線/i.test(label) &&
      !/t[oō]kaid[oō]|hokuriku|san[y’' ]+[oō]|tohoku|kyushu|h[oō]kkaid[oō]|j[oō]etsu|東海道|北陸|山陽|東北|九州|北海道|上越/i.test(label);
  };

  // Reclassifying a leg moves its price between columns without changing the
  // day's total. Reject a split that conflicts with manually supplied totals.
  window.reviewTransitLeg = function(day,index,kind,operator,line,part) {
    const records=window.transitLegRecords(day);
    const current=records[index];
    if (!current || current.kind==="air" || !["jr","nonJr","mixed"].includes(kind) ||
        !operator.trim() || !line.trim()) return null;
    const total=yen(day.totalAllLegs);
    const single=records.filter(r=>r.kind!=="air").length===1;
    const fare=single ? total : current.fare;
    const jrFare=kind==="mixed" ? Number(part) : kind==="jr" ? fare : 0;
    if (kind==="mixed" && (!Number.isSafeInteger(jrFare) || jrFare<=0 || jrFare>=fare)) return null;
    const jr=single ? jrFare : yen(day.jrOnly) + jrFare - window.jrPortion(current);
    if (jr<0 || jr>total || (!single && !fare && kind!==current.kind)) return null;
    records[index]={added:!!current.added,kind,fare,operator:operator.trim(),line:line.trim()};
    if (kind==="mixed") records[index].jrFare=jrFare;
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
    const jrDelta = (adding ? 1 : -1) * window.jrPortion(leg);
    const local = yen(d.totalAllLegs - d.jrOnly);
    d.jrOnly = yen(d.jrOnly + jrDelta);
    d.totalAllLegs = d.jrOnly + yen(local + delta - jrDelta);
    const deferred = !adding && !leg.added && (!isJr || !d.passCovered) ? Math.min(-delta, yen(d.travelActualAdd)) : 0;
    d.travelActualAdd = yen(d.travelActualAdd - deferred);
    const cashDelta = !adding && !leg.added && isJr && d.passCovered ? 0 : delta + (merged ? 0 : deferred);
    d.travelBase = Math.max(d.airfareJpy, yen(d.travelBase + cashDelta));
  };
})();
