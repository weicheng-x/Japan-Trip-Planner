// Use the same data as Excel. Leave the editor, filters and current map untouched.
(function() {
  const {esc,attr,t} = window.tripTools, yen = window.fmtJpy;
  const join = items => items.filter(Boolean).map(esc).join(" · ");
  function link(url,text) {
    const href = window.safeUrl(url);
    return href ? `<a href="${attr(href)}">${esc(text)}</a>` : esc(text);
  }
  function row(left, main, right="") {
    return `<div class="print-line"><span>${left}</span><div>${main}</div><b>${right}</b></div>`;
  }
  function section(title,items,render) {
    return items.length ? `<section><h2>${esc(title)}</h2>${items.map(render).join("")}</section>` : "";
  }

  function routeMap(en) {
    const {stops,path}=window.plannerRoute.build(null,true);
    if (!stops.length) return "";
    const xs=stops.map(s=>s.x), ys=stops.map(s=>s.y);
    const x=Math.min(...xs), y=Math.min(...ys), w=Math.max(...xs)-x, h=Math.max(...ys)-y;
    const span=Math.max(36,w,h), unit=span/196;
    const line=path.map((s,i)=>s?`${path[i-1]?"L":"M"}${s.x} ${s.y}`:"").join(" ");
    return `<figure><svg viewBox="${x+w/2-span*.55} ${y+h/2-span*.55} ${span*1.1} ${span*1.1}">
      <g fill="#c8d9d7" stroke="#fff" stroke-width="${unit*.6}">${Object.values(window.JAPAN_PREF_PATHS).map(p=>`<path d="${p.d}"/>`).join("")}</g>
      <path d="${line}" fill="none" stroke="#af3922" stroke-width="${unit*1.4}"/>
      ${stops.map(s=>`<circle cx="${s.x}" cy="${s.y}" r="${unit*2.3}" fill="#802b19" stroke="white" stroke-width="${unit*.7}"/>`).join("")}
      </svg><figcaption>${link("https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-v3_0.html",en?"Approximate route · Adapted MLIT boundaries":"概略ルート · 国土数値情報（行政区域）を加工")}</figcaption></figure>`;
  }
  function summary({en,b,daysList,passName,fullTitle,subtitle,startStr,endStr,rail}) {
    const costs = [[t("Stays","宿泊費"),b.stayGroup],[t("Transport","交通費"),b.travelGroup+b.unmergedTransitGroup],
      [passName,b.railPassGroup],[t("Food & activities","食事・観光"),b.funGroup],[t("Shopping","買い物"),b.shoppingNet]];
    const fares=rail?.noPassEval;
    return `<header><small>JP TRIP PLANNER　/　${join([startStr,endStr,t(`${b.pax} traveller${b.pax===1?"":"s"}`,`${b.pax}名`)])}</small>
      <h1>${esc(fullTitle)}</h1>${subtitle?`<p>${esc(subtitle)}</p>`:""}</header>
      <div class="print-summary"><div><h2>${t("Trip estimate","旅行の見積もり")}</h2>
      <strong>${yen(b.finalGrandTotalGroup)}</strong>　${esc(window.fmtSgd(b.finalGrandTotalGroup))}
      ${costs.filter(([,cost])=>cost).map(([label,cost])=>row("",esc(label),yen(cost))).join("")}
      ${fares?`<p>${t("Ground transport","地上交通")} ${yen(fares.allSum)} · JR ${yen(fares.jrSum)}</p>`:""}</div>${routeMap(en)}</div>
      ${section(t("At a glance","日程一覧"),daysList,d=>row(`D${d.day}　${esc(d.date||"")}`,esc(window.routeTitle(d)),yen(window.dayEstimate(d,b).total)))}`;
  }

  function dayPage(d,data) {
    const {stay,travel,fun,total}=window.dayEstimate(d,data.b);
    const plans=(d.timeSlots||[]).map(plan=>{
      const venue=[...new Set([plan.locFrom,plan.locTo].filter(Boolean))].join(" → ") || plan.placeName;
      const when=[plan.timeFrom,plan.timeTo].filter(Boolean).map(esc).join(" – ");
      const place=venue && venue!==plan.desc ? ` <em>${esc(venue)}</em>` : "";
      const maps=data.planLinks(plan,d).googleMapsUrl;
      return row(when,link(maps,plan.desc || venue || "–")+(plan.desc?place:""));
    });
    const costs=[[t("Stay","宿泊"),stay],[t("Transport","交通"),travel],[t("Food & activities","食事・観光"),fun]];
    return `<article class="print-day"><small>D${d.day}　${join([d.date,d.dow,d.region])}　/　${yen(total)}</small>
      <h2>${esc(window.routeTitle(d))}</h2>
      ${d.routeEn?`<p>${esc(d.routeEn)}</p>`:""}
      ${plans.join("")}
      ${d.hotel?row(t("Stay","宿泊"),link(d.hotelUrl,d.hotel),yen(stay)):""}
      ${d.legs?.length?row(t("Fares","運賃"),join(d.legs)):""}
      ${d.tip?row(t("Note","メモ"),esc(d.tip)):""}
      <p>${join(costs.filter(([,n])=>n).map(([label,n])=>label+" "+yen(n)))}</p></article>`;
  }

  function reference(data) {
    const {hotelsList,prepList,prepDone,foodList,accessList,guidesList,shopList,b}=data;
    const check = done=>done?"✓":"□";
    const guide = g=>row(join([g.day,g.area]),`${link(g.url,g.place || g.location)} <em>${esc(g.note)}</em>`);
    return section(t("Stays","宿泊先"),hotelsList,h=>row(join([h.checkIn,h.checkOut]),
      `<b>${link(h.url,h.name)}</b> ${esc(h.bookingNote)}<br>${join([h.access,h.highlights])}`,yen(h.totalJpy*b.stayMult)))+
      section(t("Checklist","チェックリスト"),prepList,p=>row(check(prepDone?.[p.id]),`<b>${link(p.url,p.title)}</b> <em>${esc(p.sub)}</em>`))+
      section(t("Food & dining","グルメ"),foodList,f=>row(join([f.region,f.dish]),
        `${link(f.url,f.place)} <em>${join([f.transitText,f.note])}</em>`,f.tabelogUrl?link(f.tabelogUrl,"Tabelog"):""))+
      section(t("Transport","交通"),accessList,guide)+section(t("Travel guides","ガイド"),guidesList,guide)+
      section(t("Shopping","買い物"),shopList,i=>row(check(i.bought)+"　×"+esc(i.qty),
        `${link(i.url,i.name)} <em>${esc(i.store)}</em>`,yen(i.price*i.qty)));
  }

  window.preparePrint = function() {
    if (document.getElementById("printTrip")) return;
    const data=window.tripExportData();
    const sheet=document.createElement("main");
    sheet.id="printTrip";
    sheet.innerHTML=summary(data)+data.daysList.map(d=>dayPage(d,data)).join("")+reference(data);
    document.body.appendChild(sheet);
  };
  window.finishPrint = () => document.getElementById("printTrip")?.remove();
  window.addEventListener?.("beforeprint",window.preparePrint);
  window.addEventListener?.("afterprint",window.finishPrint);
})();
