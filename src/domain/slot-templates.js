// Choose a single set of catalog IDs, then render the starter day in each language.
// Explicitly empty days are only populated when the user asks for a sample.
(function() {
  function relevance(item, day) {
    if (!item || !day) return 0;
    const region = String(day.region || "").toLowerCase();
    const route = String(day.routeJp || "").toLowerCase().replace(/[(（][^)）]*(?:sightseeing base|観光拠点)[)）]/g,"");
    const legs=route.split(/→|↔/);
    const target=legs.length>1 ? legs.slice(1).join(' ') : route;
    const area = String(item.area || item.region || "").toLowerCase();
    const names = area.split(/[\s・&,/()（）]+/).filter(name=>name.length>=2);
    const when = /^days?\s*(\d+)(?:[–-](\d+))?(?:$|\s*\()/i.exec(item.day);
    if (when && (day.day < +when[1] || day.day > +(when[2] || when[1]))) return 0;
    let score = region && region===area ? 5 : 0;
    for (const name of names) {
      if (target.includes(name)) score=Math.max(score,name===area?8:7);
      else if (region.includes(name)) score=Math.max(score,3);
    }
    return when ? score+6 : score;
  }

  function pick(pair, index, list, used) {
    const translated = new Map(pair[1][list].map(x=>[String(x.id),x]));
    let best = 0, result = [];
    for (const item of pair[0][list]) {
      const other = translated.get(String(item.id));
      if (!other || (list==="food" && used.has(item.id))) continue;
      const day = pair[0].days[index];
      let weight = Math.max(relevance(item,day),relevance(other,pair[1].days[index]));
      // A restaurant catalog can span several cities. Prefer its named station on this route.
      if (list==="food" && /[&,]/.test(item.region)) {
        const station = /\bJR ([\w-]+) Station/i.exec(item.transitText)?.[1].toLowerCase();
        if (station) {
          const legs = String(day.routeJp || "").toLowerCase().split(/→|↔/);
          const at = legs.findIndex(leg=>leg.split(/[^a-z-]+/).includes(station));
          if (at<0 || (at===0 && legs.length>1)) continue;
          weight = 12 + at;
        } else if (weight<=3) continue;
      }
      if (!weight) continue;
      const score = weight*2 + Number(!used.has(item.id));
      if (score>best) {
        result=[item,other];
        best=score;
      }
    }
    if (result.length) used.add(result[0].id);
    return result;
  }

  function build(data,index,ja,arrival,departure,food,guide,access) {
    const d=data.days[index];
    const text=(en,jp)=>ja?jp:en;
    const route=String(d.routeJp || "").split(/→|↔/).map(s=>s.trim()).filter(Boolean);
    const origin=route[0] || d.region || "";
    const dest=route[1] || origin;
    const end=route[2] || dest;
    const firstLeg=d.legs?.[0] || d.routeEn || d.routeJp || d.region || "";
    const stays=window.getDerivedHotelStays(data);
    const stayIndex=stays.findIndex(h=>h.dayNums.includes(departure ? d.day-1 : d.day));
    const hotel=stays[stayIndex]?.name || "";
    const link=(type,item)=>item ? {linkType:type,linkId:String(item.id)} : {};
    const night=hotel ? {linkType:"hotel",linkId:String(stayIndex)} : {};
    const transit=access ? link("access",access) : {linkType:"rail"};
    let n=0;
    function slot(timeFrom,timeTo,category,locFrom,locTo,desc,meta) {
      return {id:`slot_${d.day}_${++n}`,timeFrom,timeTo,category,locFrom,locTo,desc,placeName:locTo,...meta};
    }
    if (departure) {
      // Shopping is before the airport transfer, even when the route ends overseas.
      const airport = route.find(stop=>window.routeLandmark(stop)?.airport) || route.at(-1) || dest;
      const city = route.length>2 ? dest : airport===origin ? (hotel || d.region) : origin;
      return [
        slot("09:00","10:30","stay",hotel || origin,hotel || origin,text("Check out and pack","ホテルチェックアウト・荷物整理"),night),
        slot("10:30","13:00","shopping",hotel || origin,city,text("Last-minute souvenir shopping and lunch","最後のお土産ショッピング・ランチ"),{linkType:"shopping"}),
        slot("13:30","15:30","travel",city,airport,text(`Airport transfer · ${firstLeg}`,`空港アクセス移動　${firstLeg}`),transit)
      ];
    }
    const meal = food ? text(`${food.dish} at ${food.place}`,`${food.dish}（${food.place}）`)
      : text("Local specialties","ご当地グルメ");
    if (arrival) return [
      slot("10:00","12:30","travel",origin,dest,text(`Arrival · ${firstLeg}`,`到着・空港アクセス　${firstLeg}`),transit),
      slot("14:00","15:30","stay",dest,hotel,text(hotel ? `Check in at ${hotel}` : "Check in",hotel ? `「${hotel}」チェックイン` : "チェックイン"),night),
      slot("17:30","19:30","meal",hotel || dest,food?.place || end,text(`Welcome dinner · ${meal}`,`初日ディナー　${meal}`),link("food",food))
    ];
    // A guide can cover several cities. Its coverage is not a destination.
    const visit=guide?.area && !/[,、&・／/]/.test(guide.area) ? guide.area : end;
    return [
      slot("08:30","10:30","travel",origin,dest,firstLeg || text("Morning transit","朝の移動"),transit),
      slot("10:45","12:30","sightseeing",dest,visit,text(`Explore ${visit || "the area"}`,`${visit}周辺を散策`),link("guide",guide)),
      slot("12:30","14:00","meal",visit,food?.place || end,meal,link("food",food)),
      slot("15:00","17:30","stay",food?.place || end,hotel,text(hotel ? `Return to ${hotel}` : "Afternoon break",hotel ? `「${hotel}」へ帰着・休憩` : "午後の休憩"),night)
    ];
  }

  function fillDay(en,ja,index,used) {
    const pair=[en,ja], day=en.days[index];
    const arrival=index===0 && /arriv|airport|到着/i.test([day.routeJp,day.routeEn].join(" "));
    const departure=index>0 && index===en.days.length-1 && !day.stay;
    const food=departure ? [] : pick(pair,index,"food",used.food);
    const guides=(arrival || departure) ? [] : pick(pair,index,"guides",used.guides);
    const access=pick(pair,index,"access",used.access);
    pair.forEach((data,i)=>{
      data.days[index].timeSlots=build(data,index,!!i,arrival,departure,food[i],guides[i],access[i]);
    });
  }

  const lastSlots = new WeakMap();
  function resolveDaySlots(dataset,isJa) {
    let hotels;
    for (const day of dataset.days) {
      const slots = day.timeSlots;
      if (!Array.isArray(slots) || lastSlots.get(slots)===slots.length) continue;
      for (const slot of slots) {
        if (slot.placeName && (slot.linkId || slot.linkType==="rail" || slot.linkType==="shopping")) continue;
        hotels ??= window.getDerivedHotelStays(dataset);
        const resolved = window.resolveSlotLinks(slot,day,dataset,!isJa,hotels);
        if (!slot.linkType && resolved.linkedEntityType) slot.linkType=resolved.linkedEntityType;
        if (!slot.linkId && resolved.linkedEntityId) slot.linkId=resolved.linkedEntityId;
        if (!slot.placeName && (slot.locTo || slot.linkId) && resolved.venueName) slot.placeName=resolved.venueName;
      }
      lastSlots.set(slots,slots.length);
    }
  }

  window.hydrateDatasetSlotLinks = function(en,ja,requestedIndex) {
    let used;
    for (const [i,d] of en.days.entries()) {
      const paired=ja.days[i];
      if (!paired) continue;
      const requested=i===requestedIndex;
      if (!requested && Array.isArray(d.timeSlots) && Array.isArray(paired.timeSlots)) continue;
      if (requested || (!Array.isArray(d.timeSlots) && !Array.isArray(paired.timeSlots))) {
        used ??= {food:new Set(),guides:new Set(),access:new Set()};
        fillDay(en,ja,i,used);
      } else {
        // If only one translation exists, keep its plans, including a deliberate empty list.
        const source=d.timeSlots || paired.timeSlots;
        const missing=d.timeSlots ? paired : d;
        missing.timeSlots=source.map(s=>({...s}));
      }
    }
    resolveDaySlots(en,false);
    resolveDaySlots(ja,true);
  };
})();
