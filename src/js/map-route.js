// Route order is separate from the distinct areas used for search and catalogs.
window.plannerRoute = (function() {
  // Prefer a municipality over a regional alias when a plan names the town itself.
  const townNames = new Map([
    ["天童","天童市"],["登別","登別市"],["河津","河津町"],
    ["onna-son","Onna"],["fujikawaguchiko","Kawaguchiko"]
  ]);
  const municipalities = [
    [/^福津(?:海岸)?$/,"shi_fukutsu_fukuoka"],
    [/(?:kawagoe|川越)/i,"shi_kawagoe_saitama"],
    [/(?:hikone|彦根)/i,"shi_hikone_shiga"],
    [/(?:^koga$|ibaraki koga|koga.*nikko|古河)/i,"shi_koga_ibaraki"]
  ];
  function locate(name,areas) {
    if (!name) return [];
    // "HND / NRT" means the airport is undecided. Do not pick one by array order.
    if (/(?:\bHND\b|haneda|羽田)/i.test(name) && /(?:\bNRT\b|narita|成田)/i.test(name)) return [];
    const landmark=window.routeLandmark(name);
    if (landmark && !(landmark.id==="anchor_takamori" && areas.size && !areas.has("kumamoto"))) return [landmark];
    for (const [pattern,id] of municipalities) {
      if (!pattern.test(name)) continue;
      const town=window.getCityStopByGeoId(id);
      if (town && (!areas.size || areas.has(town.prefId))) return [town];
    }
    const raw=name.replace(/nishishinjuku/ig,"Shinjuku")
      .replace(/^.*(?:aomoriya|青森屋).*$/i,"Misawa")
      .replace(/^(?:yanagawa\b|柳川).*/i,"Yanagawa")
      .replace(/^(?:toyama|富山)\s*[（(].*/i,"Toyama");
    const label=raw.replace(/\s+(?:stn\.?|station|coast)$|駅$/i,"");
    const area=townNames.get(label.toLowerCase()) || label;
    const results=window.resolveLocationInputStops(area);
    const stops=results.length ? results : window.resolveLocationInputStops(raw);
    // Prefer a destination in the current region over a homonymous town, e.g. Ueno.
    if (areas.size && stops.length && !stops.some(s=>areas.has(s.prefId)) && !/[()（）]/.test(raw)) {
      const nearby=window.findMatchingGazetteerStops(raw).filter(s=>areas.has(s.prefId));
      if (nearby.length) return nearby;
    }
    return stops.map(s=>{
      if (s.id==="shinjuku") {
        const ward=/shibuya|harajuku|omotesando|meiji jingu|原宿|表参道|明治神宮|渋谷/i.test(raw) ? "shibuya" : "shinjuku";
        return window.getCityStopByGeoId("ku_"+ward+"_tokyo") || s;
      }
      if (s.id==="miyazaki") return window.getCityStopByGeoId("shi_miyazaki_miyazaki") || s;
      if (s.id==="kumamoto") return {...s,nameEn:"Kumamoto",nameJa:"熊本"};
      return s;
    });
  }

  function pin(slot) {
    const point = window.routeGeometry.pointFromUrl(slot.mapUrl);
    if (!point) return null;
    const {lat,lng} = point;
    const label = slot.placeName || slot.locTo || slot.desc || `${lat}, ${lng}`;
    return {id:`point_${lat}_${lng}`,nameEn:label,nameJa:label,mapUrl:slot.mapUrl,exact:true,
      ...window.projectJapanLatLng(lat,lng,true)};
  }
  function dayRoute(day) {
    const areas=window._mapGeo.getStopsForDayStrict(day);
    const nearby=new Set(areas.map(s=>s.prefId));
    const data=window.curData();
    const path=[];
    let lastDestination;
    for (const plan of day.timeSlots || []) {
      const travel=plan.category==="travel";
      const accepted=s=>travel || !nearby.size || nearby.has(s.prefId) || s.landmark;
      const previous=path.at(-1)?.stop;
      const from=locate(plan.locFrom,nearby).filter(accepted);
      const origin=plan.locFrom && plan.locFrom===lastDestination && previous
        ? previous : from.find(s=>s.id===previous?.id) || from[0];
      if (origin) nearby.add(origin.prefId);
      const destination=locate(plan.locTo,nearby).find(accepted);
      const venue=plan.placeName && plan.placeName!==plan.locTo
        ? locate(plan.placeName,nearby).find(accepted) : null;
      // A hotel or shop may name a landmark within the broader destination.
      const specific=!travel && venue?.landmark && !destination?.landmark && destination?.prefId===venue.prefId;
      let to=pin(plan) || (specific ? venue : destination || venue);
      if ((!to || to.isPrefFallback) && plan.linkId && plan.linkType==="food") {
        const restaurant=data.food.find(r=>String(r.id)===String(plan.linkId));
        if (restaurant) {
          const inArea=s=>accepted(s) && !s.isPrefFallback;
          const primaryArea=restaurant.region?.split(/[,、&・／/]/)[0]?.trim();
          to=locate(restaurant.place,nearby).find(inArea)
            || locate(restaurant.transitText,nearby).find(inArea)
            || locate(primaryArea,nearby).find(inArea) || to;
        }
      }
      lastDestination=to && plan.locTo;
      // Keep both ends of a transfer when the last leg continues from its airport into town.
      const via=travel && origin?.airport && venue?.airport && venue.id!==origin.id && venue.id!==to?.id;
      if (origin && origin.id!==to?.id) path.push({stop:origin,slot:travel && !to ? plan : null});
      if (via) path.push({stop:venue});
      if (to) {
        path.push({stop:to,slot:plan});
        nearby.add(to.prefId);
      }
    }
    return path.length ? path : areas.map(stop=>({stop}));
  }

  function build(day, itineraryOnly=false) {
    const all = day || itineraryOnly ? [] : window.getMatchedJapanLocations();
    const preview = !itineraryOnly && state.mapScopeMode && state.mapScopeMode!=="schedule";
    const days = day ? [day] : preview ? [] : window.curData().days;
    const places = new Map(), path = [], unplaced = [];
    function visit(stop, number, connect=true, slot) {
      if (stop.unrecognized || !Number.isFinite(stop.x) || !Number.isFinite(stop.y)) return;
      if (!places.has(stop.id)) {
        const name = window.isEn() ? stop.nameEn : stop.nameJa;
        places.set(stop.id,{...stop,label:name,days:[],plans:[]});
      }
      const location = places.get(stop.id);
      if (number && !location.days.includes(number)) location.days.push(number);
      if (slot) location.plans.push({day:number,slot});
      if (connect && path.at(-1)!==location) path.push(location);
    }
    for (const d of days) {
      const route = dayRoute(d);
      const located = new Set(route.map(x=>x.slot));
      for (const slot of d.timeSlots || []) {
        if (!located.has(slot)) unplaced.push({day:d.day,slot});
      }
      if (!route.length && path.length) path.push(null);
      for (const {stop,slot} of route) visit(stop,d.day,true,slot);
    }
    // Keep explicitly added places, including quick-scope previews. Never connect an unknown place to Tokyo.
    const custom = new Set((state.customMapLocations||[]).flatMap(name=>window.resolveLocationInputStops(name)).map(s=>s.id));
    for (const stop of all) {
      if (!days.length || custom.has(stop.id)) visit(stop,0,!days.length);
    }
    const stops = [...places.values()];
    const mappedDays = new Set(stops.flatMap(s=>s.days));
    const unmatched = all.filter(s=>s.unrecognized && !(s.id.startsWith("unrec_day_") && mappedDays.has(+s.id.slice(10))));
    return {stops,path,unmatched,unplaced};
  }

  function stopForDay(day, slot) {
    const route = dayRoute(day);
    return slot ? route.find(item=>item.slot===slot)?.stop : route[0]?.stop;
  }

  return {build, stopForDay};
})();
