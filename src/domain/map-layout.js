// Positions in the offline map are projected units. Labels and hit targets are in screen pixels.
window.routeGeometry = (function() {
  function coordinates(value) {
    const text = String(value || "").trim();
    const pair = text.match(/^(-?\d{1,3}(?:\.\d+)?)\s*[,，]\s*(-?\d{1,3}(?:\.\d+)?)$/);
    if (!pair) return null;
    const lat = Number(pair[1]), lng = Number(pair[2]);
    return lat >= 20 && lat <= 46.5 && lng >= 122 && lng <= 154 ? {lat,lng} : null;
  }
  function mapsUrl(value) {
    const point = coordinates(value);
    return point ? `https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}` : String(value || "").trim();
  }
  // A Maps @lat,lng camera position is not necessarily the requested place.
  function pointFromUrl(value) {
    if (!value) return null;
    const place = value.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/);
    const query = value.match(/[?&](?:query|q|destination)=([^&#]+)/i);
    return coordinates(place ? place[1]+","+place[2] : query?.[1].replace(/%2c/ig,",").replace(/%20|\+/g," "));
  }
  function viewport(box,w,h) {
    const unit = Math.max(box.vw/w,box.vh/h);
    const left = box.vx+(box.vw-w*unit)/2;
    const top = box.vy+(box.vh-h*unit)/2;
    return {unit,left,top,point:s=>({x:(s.x-left)/unit,y:(s.y-top)/unit})};
  }
  const intersects = (a,b) => a.x < b.x+b.w && b.x < a.x+a.w && a.y < b.y+b.h && b.y < a.y+a.h;

  // Group only nearby anchors, never move a stop to a synthetic centroid.
  // Try a short leader in each direction. If there isn't room, the list still names every stop.
  function layout(stops, box, w, h, measure, selectedId, muted = []) {
    const frame = viewport(box,w,h);
    const groups = [];
    const priority = s => (s.id===selectedId ? 1e6 : 0) + (s.exact ? 1000 : 0) + (s.days?.length || 0);
    for (const stop of stops.slice().sort((a,b)=>priority(b)-priority(a))) {
      const {x,y} = frame.point(stop);
      if (x<0 || y<0 || x>w || y>h) continue;
      const neighbor = groups.find(g => Math.hypot(x-g.x,y-g.y) < 25);
      if (neighbor) neighbor.members.push(stop);
      else groups.push({x,y,stop,members:[stop]});
    }
    const occupied = groups.map(({x,y})=>({x:x-9,y:y-9,w:18,h:18}));
    for (const group of groups) {
      const {x,y,stop,members} = group;
      const suffix = members.length > 1 ? ` +${members.length-1}` : "";
      let name = stop.label;
      const max = Math.min(w*.47,165);
      while (name.length>3 && measure(name+suffix)>max) name = name.slice(0,-1);
      const text = name+(name.length < stop.label.length ? "…" : "")+suffix;
      const width = Math.ceil(measure(text));
      const sign = x > w*.5 ? 1 : -1;
      for (const [dx,dy] of [[sign,0],[-sign,0],[0,-1],[0,1],[sign,-1],[-sign,1],[-sign,-1],[sign,1],[sign,-2],[-sign,-2],[sign,2],[-sign,2]]) {
        const tx=x+dx*(width/2+13), ty=y+dy*21;
        const rect = {x:tx-width/2-4,y:ty-10,w:width+8,h:20};
        if (rect.x<4 || rect.y<4 || rect.x+rect.w>w-4 || rect.y+rect.h>h-4 ||
            occupied.some(other=>intersects(rect,other))) continue;
        occupied.push(rect);
        group.label = {text,tx,ty,dx,dy};
        break;
      }
    }
    const context = [];
    for (const item of muted) {
      const {x,y} = frame.point(item);
      const width=measure(item.label)+20;
      const rect={x:x-width/2,y:y-11,w:width,h:22};
      if (x<width/2 || y<12 || x>w-width/2 || y>h-12 || occupied.some(other=>intersects(rect,other))) continue;
      occupied.push(rect);
      context.push({x,y,label:item.label});
    }
    return {frame,groups,context};
  }
  return {coordinates,mapsUrl,pointFromUrl,viewport,layout};
})();
