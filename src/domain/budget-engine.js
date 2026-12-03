// Pure Budget & Currency Calculation Domain Engine (zero DOM, zero window.state)

/**
 * Converts integer JPY to home currency using minor-unit rounding (2 decimal places).
 * @param {number} jpyVal
 * @param {number} fxRate
 * @returns {number}
 */
window.convertJpyToCurrency = function(jpyVal, fxRate) {
  const r = Number(fxRate);
  if (!Number.isFinite(r) || r <= 0) return 0;
  const yen = Math.round(Number(jpyVal) || 0);
  return Math.round((yen * 100) / r) / 100;
};

/**
 * Computes reconciled group and per-pax budget totals from explicit inputs.
 * @param {{
 *   days: Array<Object>,
 *   paxCount?: number,
 *   budgetMode?: string,
 *   shareHotelRoom?: boolean,
 *   syncedLocalTransit?: boolean,
 *   shoppingList?: Array<Object>,
 *   taxFreeEnabled?: boolean
 * }} params
 * @returns {BudgetSummary}
 */
window.computeBudgetSummaryPure = function(params) {
  const p = params || {};
  const dList = Array.isArray(p.days) ? p.days : [];
  const pax = Math.max(1, Math.min(99, parseInt(p.paxCount, 10) || 1));
  const isPerPersonMode = p.budgetMode === "per_person";
  const shareHotelRoom = typeof p.shareHotelRoom === "boolean" ? p.shareHotelRoom : true;

  let rawStay = 0;
  let rawTravel = 0;
  let rawFun = 0;
  let rawUnbookedAdd = 0;
  for (let i = 0; i < dList.length; i++) {
    const d = dList[i] || {};
    rawStay += Math.round(Number(d.stay) || 0);
    rawTravel += Math.round(Number(d.travelBase) || 0);
    rawFun += Math.round(Number(d.fun) || 0);
    rawUnbookedAdd += Math.round(Number(d.travelActualAdd) || 0);
  }

  // In per_person mode: travel & fun scale by pax; stay scales by pax unless shareHotelRoom is checked
  const stayMult = isPerPersonMode ? (shareHotelRoom ? 1 : pax) : 1;
  const personMult = isPerPersonMode ? pax : 1;

  const stayGroup = rawStay * stayMult;
  const travelGroup = rawTravel * personMult;
  const rawRailPass = Math.max(0, Math.round(Number(p.syncedRailPassCost) || 0));
  const railPassGroup = rawRailPass * personMult;
  const funGroup = rawFun * personMult;
  const unmergedTransitGroup = p.syncedLocalTransit ? 0 : (rawUnbookedAdd * personMult);

  const items = Array.isArray(p.shoppingList) ? p.shoppingList : [];
  let shoppingGross = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i] || {};
    const price = Math.max(0, Math.round(Number(item.price) || 0));
    const qty = Math.max(1, parseInt(item.qty, 10) || 1);
    shoppingGross += price * qty;
  }
  const taxFreeDiscount = (p.taxFreeEnabled && shoppingGross >= 5000) ? Math.floor(shoppingGross / 11) : 0;
  const shoppingNet = Math.max(0, shoppingGross - taxFreeDiscount);

  const itineraryBaselineGroup = stayGroup + travelGroup + railPassGroup + funGroup;
  const finalGrandTotalGroup = itineraryBaselineGroup + unmergedTransitGroup + shoppingNet;
  const perPaxFinal = Math.round(finalGrandTotalGroup / pax);
  const stayPerPax = Math.round(stayGroup / pax);
  const travelPerPax = Math.round((travelGroup + railPassGroup + unmergedTransitGroup) / pax);
  const funPerPax = Math.round(funGroup / pax);

  return {
    pax,
    isPerPersonMode,
    stayMult,
    personMult,
    stayGroup,
    travelGroup,
    railPassGroup,
    funGroup,
    unmergedTransitGroup,
    shoppingGross,
    taxFreeDiscount,
    shoppingNet,
    itineraryBaselineGroup,
    finalGrandTotalGroup,
    perPaxFinal,
    stayPerPax,
    travelPerPax,
    funPerPax
  };
};

/**
 * Computes regional ground spend breakdown scaled consistently with budget mode multipliers.
 * @param {Array<Object>} days
 * @param {{ stayMult?: number, personMult?: number, railPassGroup?: number, intercityLabel?: string, formatLabel?: function(string): string, defaultLabel?: string }} [params]
 * @returns {{ entries: Array<{ label: string, amount: number, pct: number }>, total: number }}
 */
window.computeRegionalGroundSpend = function(days, params) {
  const list = Array.isArray(days) ? days : [];
  const opts = params || {};
  const stayMult = Number(opts.stayMult) > 0 ? Number(opts.stayMult) : 1;
  const personMult = Number(opts.personMult) > 0 ? Number(opts.personMult) : 1;
  const fmt = typeof opts.formatLabel === "function" ? opts.formatLabel : (s => s);
  const defLabel = opts.defaultLabel || "Japan";
  const intercityLabel = opts.intercityLabel || "Intercity, Airport & Rail Pass";

  const regMap = new Map();
  let total = 0;
  let intercityTotal = Math.max(0, Math.round(Number(opts.railPassGroup) || 0));
  for (let i = 0; i < list.length; i++) {
    const d = list[i] || {};
    const stay = Math.round(Number(d.stay) || 0) * stayMult;
    const isMidTrip = d.day > 1 && d.day < list.length;
    const rawTravel = Math.round(Number(d.travelBase) || 0) * personMult;
    const travel = isMidTrip ? rawTravel : 0;
    if (!isMidTrip && rawTravel > 0) intercityTotal += rawTravel;
    const fun = Math.round(Number(d.fun) || 0) * personMult;
    const label = fmt(d.region || defLabel);
    const val = stay + travel + fun;
    regMap.set(label, (regMap.get(label) || 0) + val);
    total += val;
  }
  if (intercityTotal > 0) {
    regMap.set(intercityLabel, (regMap.get(intercityLabel) || 0) + intercityTotal);
    total += intercityTotal;
  }

  const denom = total > 0 ? total : 1;
  const entries = [];
  regMap.forEach((amount, label) => {
    entries.push({ label, amount, pct: total > 0 ? Math.round((amount / denom) * 100) : 0 });
  });
  return { entries, total };
};
