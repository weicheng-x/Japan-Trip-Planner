// One lightweight overlay for itinerary stops, secondary city names and the route.
window.routeLayer = (function() {
  const {esc,attr,t,icon} = window.tripTools;
  let model, observer, pen;
  function lines(path) {
    const drawn = new Set();
    let d="";
    for (let i=1;i<path.length;i++) {
      const a=path[i-1], b=path[i];
      if (!a || !b || a===b) continue;
      const dx=b.x-a.x, dy=b.y-a.y;
      const long = Math.hypot(dx,dy)>95;
      const pair = [a.id,b.id];
      const key = (long ? pair : pair.sort()).join("|");
      if (drawn.has(key)) continue;
      drawn.add(key);
      const bend = long ? `Q${a.x+dx/2+dy*.13} ${a.y+dy/2-dx*.13}` : "L";
      d+=`M${a.x} ${a.y}${bend} ${b.x} ${b.y}`;
    }
    return d ? `<path class="route-base" d="${d}"/><path class="route-ink" d="${d}"/>` : "";
  }
  function marker({x,y,stop,members,label}) {
    const selected = stop.id===state.selectedMapStopId, cluster = members.length>1;
    const title = members.map(s=>s.label).join(" · ");
    const cx = label?.dx || 0, cy = label?.dy || 0;
    return `<g class="map-node${selected?" selected":""}${cluster?" cluster":""}" data-loc-id="${attr(stop.id)}" data-action="map-stop">
      <title>${esc(title)}</title>
      ${cx && cy ? `<path class="route-leader" d="M${x},${y}l${cx*12},${cy*17}"/>` : ""}
      ${label ? `<text class="route-label" x="${label.tx}" y="${label.ty}">${esc(label.text)}</text>` : ""}
      <circle cx="${x}" cy="${y}" r="12" fill="transparent"/>
      ${cluster || selected ? `<circle class="route-halo" cx="${x}" cy="${y}" r="8"/>` : ""}
      <circle class="route-dot" cx="${x}" cy="${y}" r="${selected?5:3.8}"/>
    </g>`;
  }
  function draw(svg,box,labels=[]) {
    const layer = svg.querySelector?.("#mapRouteMarks");
    if (!layer || !svg.clientWidth || !svg.clientHeight || !model) return;
    if (!pen) {
      pen = document.createElement("canvas").getContext("2d");
      pen.font = '600 13px "Segoe UI", system-ui, sans-serif';
    }
    const {frame,groups,context} = window.routeGeometry.layout(model.stops,box,svg.clientWidth,svg.clientHeight,
      text=>pen.measureText(text).width,state.selectedMapStopId,labels);
    layer.setAttribute("transform",`translate(${frame.left} ${frame.top}) scale(${frame.unit})`);
    layer.innerHTML = context.map(p=>`<text class="route-town" x="${p.x}" y="${p.y}">${esc(p.label)}</text>`).join("") +
      groups.map(marker).join("");
    // When collapsed, a route should meet the visible group, without spurs to hidden points.
    const center=new Map();
    for (const group of groups) {
      for (const member of group.members) if (member!==group.stop) center.set(member,group.stop);
    }
    const ink=svg.querySelector(".gmaps-route-layer");
    if (center.size || model.collapsed) {
      const route=lines(model.path.map(stop=>center.get(stop) || stop));
      if (ink && model.ink!==route) ink.innerHTML=route;
      model.ink=route;
    }
    model.collapsed=center.size>0;
    model.groups=groups;
  }
  function mount(route) {
    model=route;
    if (typeof ResizeObserver==="undefined") return;
    observer ??= new ResizeObserver(entries=>{
      for (const {target} of entries) if (target.isConnected) window.updateDynamicCityLayerForViewBox(target);
    });
    observer.disconnect();
    const svg=document.getElementById("dynamicJapanMapSvg");
    if (svg) observer.observe(svg);
  }
  function list(stops) {
    if (!stops.length) return "";
    return `<details class="route-index"><summary>${icon("pin")}${t(`${stops.length} ${stops.length===1?"place":"places"}`,`${stops.length}地点`)}${icon("down")}</summary>
      <div>${stops.map(stop=>`<button data-action="map-stop" data-loc-id="${attr(stop.id)}">
        <span>${esc(stop.label)}</span>
        <small>${stop.days.length ? esc(stop.days.map(n=>"D"+n).join(", ")) : ""}</small></button>`).join("")}</div>
    </details>`;
  }
  window.registerDelegatedClick("map-stop",el=>{
    const id=el.dataset.locId;
    const stop=model.stops.find(s=>s.id===id);
    if (!stop) return;
    const group=el.matches(".cluster") && model.groups?.find(g=>g.stop===stop);
    if (group) {
      const xs=group.members.map(s=>s.x),ys=group.members.map(s=>s.y);
      const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
      const span=Math.max(dx,dy)*1.75;
      const svg=document.getElementById("dynamicJapanMapSvg");
      if (span>0 && window.parseSvgViewBox(svg).vw>2.01) {
        window.zoomToMapBox({vx:Math.min(...xs)+dx/2-Math.max(span,2)/2,vy:Math.min(...ys)+dy/2-Math.max(span,2)/2,
          vw:Math.max(span,2),vh:Math.max(span,2)});
        return;
      }
      // Even coincident pins must be reachable once zoom can no longer separate them.
      const list=document.querySelector("#overviewMapCard .route-index");
      list.open=true;
      const choices=[...list.querySelectorAll("button")];
      for (const button of choices) button.hidden=!group.members.some(s=>s.id===button.dataset.locId);
      list.addEventListener("toggle",function restore() {
        if (!list.open) {
          for (const button of choices) button.hidden=false;
          list.removeEventListener("toggle",restore);
        }
      });
      choices.find(b=>!b.hidden)?.focus();
      return;
    }
    if (id===state.selectedMapStopId && stop.days.length && !state.mapPopupDismissed) {
      window.closeMapViewer();
      return window.openScheduleDayDetail(stop.days[0]);
    }
    window.selectMapLocationPin(id,stop.prefId ? "PREF:"+stop.prefId : "ALL");
  });
  return {draw,lines,list,mount};
})();
