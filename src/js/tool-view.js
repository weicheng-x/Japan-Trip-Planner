// Shared presentation and temporary selection. Nothing here belongs in a saved trip.
window.tripTools = (function() {
  const by = id => document.getElementById(id);
  const t = (en,ja) => window.isEn() ? en : ja;
  const esc = window.escapeHtml, attr = window.escapeAttr;
  const icon = name => window.tripIcon(name);
  const narrow = () => !!window.matchMedia?.("(max-width: 900px)").matches;
  const tabs = {
    overview:["Overview","概要","view"], itinerary:["Itinerary","日程","clock"], hotels:["Stays","宿泊","bed"],
    budget:["Budget","予算","wallet"], rail:["Rail passes","鉄道パス","train"], gourmet:["Food & dining","グルメ","meal"],
    access:["Metro & bus","地下鉄・バス","bus"], guides:["Travel guides","観光ガイド","book"], shopping:["Shopping","買い物","bag"]
  };
  const name = tab => t(...tabs[tab]);
  let data, views;
  function view(tab) {
    if (data !== state.dataEn || !views) {
      data = state.dataEn;
      views = Object.create(null);
    }
    return views[tab] ??= { selected:"", filter:"all", query:"", detail:false, scroll:0 };
  }
  function isDetail(tab) { return tabs[tab] && narrow() && view(tab).detail; }
  function follow(tab,id) {
    if (!["hotels","gourmet","guides","access"].includes(tab)) return;
    const selected = String(id ?? "");
    Object.assign(view(tab), {selected,filter:"all",query:"",detail:!!selected && narrow(),scroll:0});
  }
  function head(tab,sub,actions="") {
    by(tab+"Head").innerHTML = `<div><h1 id="${tab}Heading">${name(tab)}</h1><p>${sub}</p></div><div class="tool-actions">${actions}</div>`;
  }
  function detail(tab,content) {
    return `<div class="tool-detail"><button class="tool-back text-btn" data-action="tool-back">${icon("left")} ${name(tab)}</button>
      <div class="tool-panel">${content}</div></div>`;
  }
  function pair(tab,list,content) {
    const open = !!content && view(tab).detail;
    by("tab-"+tab).classList.toggle("inspecting",open);
    return `<div class="tool-pair${content ? "" : " empty-pair"}"><div class="tool-list">${list}</div>
      ${content ? detail(tab,content) : ""}</div>`;
  }
  function date(iso,day,opts={day:"numeric",month:"short"}) {
    const parsed = iso && window.parseDateLocal(iso);
    return parsed ? parsed.toLocaleDateString(t("en-GB","ja-JP"),opts) : t("Day "+day,day+"日目");
  }
  function chips(tab,options) {
    return `<div class="tool-chips">${options.map(([key,label])=>
      `<button data-action="tool-filter" data-key="${attr(key)}" aria-pressed="${view(tab).filter === key}">${label}</button>`).join("")}</div>`;
  }
  function link(url,label) {
    const safe = window.safeUrl(url);
    return safe ? `<a href="${attr(safe)}" class="text-btn" target="_blank" rel="noopener noreferrer">${label} ${icon("upRight")}</a>` : "";
  }
  const line = (label,value,cls="") => `<div class="tool-line ${cls}"><span>${label}</span><b>${value}</b></div>`;
  const dayLinks = days => days.map(n=>`<button class="day-tag" data-action="open-day-detail" data-day-num="${Number(n)}">${t("Day "+Number(n),Number(n)+"日目")}</button>`).join("");
  function choose(tab,id) {
    Object.assign(view(tab), { selected:String(id),detail:narrow(),scroll:window.scrollY || 0 });
    window.renderTabById(tab);
    if (isDetail(tab)) {
      window.scrollTo?.(0,0);
      by("tab-"+tab).querySelector?.(".tool-back")?.focus?.({preventScroll:true});
    } else {
      const root = by("tab-"+tab);
      root.querySelector?.(".tool-row.picked")?.focus?.({preventScroll:true});
      const panel = root.querySelector?.(".tool-detail");
      if (panel) panel.scrollTop = 0;
    }
  }
  function back() {
    const tab = state.activeTab, v = view(tab);
    v.detail = false;
    by("tab-"+tab).classList.remove("inspecting");
    window.scrollTo?.(0,v.scroll);
    by("tab-"+tab).querySelector?.(".tool-row.picked")?.focus?.({preventScroll:true});
  }
  window.registerDelegatedClick("tool-back",back);
  window.registerDelegatedClick("tool-select", el => choose(state.activeTab,el.dataset.id));
  window.registerDelegatedClick("tool-filter", el => {
    view(state.activeTab).filter = el.dataset.key;
    window.renderTabById(state.activeTab);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isDetail(state.activeTab) && !document.querySelector(".modal-backdrop.open,dialog[open]")) back();
  });
  // Drag handlers read indices from the row so compact and timeline views stay in sync.
  const dayDrag = `ondragstart="handleDayDragStart(+this.dataset.dayIdx, event)"
    ondragover="handleDayDragOver(+this.dataset.dayIdx, event)"
    ondragleave="handleDayDragLeave(event)"
    ondrop="handleDayDrop(+this.dataset.dayIdx, event)"
    ondragend="handleDayDragEnd()"`;
  const slotDrag = `ondragstart="handleSlotDragStart(+this.dataset.dayIdx, +this.dataset.slotIdx, event)"
    ondragover="handleSlotDragOver(+this.dataset.slotIdx, event)"
    ondragleave="handleSlotDragLeave(event)"
    ondrop="handleSlotDrop(+this.dataset.dayIdx, +this.dataset.slotIdx, event)"
    ondragend="handleSlotDragEnd()"`;
  return {tabs:Object.keys(tabs),dayDrag,slotDrag,t,esc,attr,icon,by,name,view,isDetail,follow,head,pair,detail,date,chips,link,line,dayLinks,choose,narrow};
})();
