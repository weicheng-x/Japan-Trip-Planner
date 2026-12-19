// Resource lists share browsing, filtering and day links. Each catalogue owns its mutations.
(function() {
  const {by,t,esc,attr,head,pair,chips,view,dayLinks,icon,link} = window.tripTools;
  const specs = {
    gourmet: {key:"food", filter:"activeFoodKey", group:"region", field:"dish", prefix:"Food", days:"foodDays",
      id:"food-card-", grid:"gourmetGrid", actions:"foodRegionPills", add:"add-custom-food", remove:"delete-food", art:"food"},
    access: {key:"access", filter:"activeAccessKey", group:"area", field:"place", prefix:"Access",days:"accessDays",
      id:"access-row-", grid:"accessTableBody", actions:"accessAreaPills", add:"add-access-row",remove:"delete-access-row",art:"transit"},
    guides: {key:"guides", filter:"activeGuideKey", group:"area", field:"location", prefix:"Guide",days:"guideDays",
      id:"guide-row-", grid:"guidesTableBody", actions:"guideAreaPills", add:"add-guide-row",remove:"delete-guide-row",art:"guide"}
  };
  function fields(s,area) {
    const input = (key,label,value="",type="text") => `<label>${label}<input type="${type}" id="new${s.prefix}${key}" value="${attr(value)}"></label>`;
    const fields = s.key==="food" ?
      input("Region",t("Area","エリア"),area)+input("Dish",t("Dish","料理名"))+input("Place",t("Restaurant","店名"))+
      input("Rating",t("Tabelog score","食べログ評価"))+input("Access",t("Getting there","アクセス"))+input("Note",t("Notes","メモ"))+
      `<label>${t("Access type","アクセスの種類")}<select id="newFoodLevel">
       <option value="unknown">${t("Unspecified","未指定")}</option>
       <option value="easy">${t("Near a station","駅チカ")}</option>
       <option value="bus">${t("Bus","バス")}</option>
       <option value="car">${t("By car","車")}</option>
      </select></label>`+
      input("Url",t("Website","公式サイト"),"","url")+input("TabelogUrl",t("Tabelog link","食べログURL"),"","url") :
      input("Area",t("Area","エリア"),area)+input("Day",t("Day or dates (optional)","日程（任意）"))+input(s.key==="access"?"Place":"Location",t("Title","名称"))+
      input("Url","URL","","url")+input("Note",t("Notes","メモ"));
    return fields+`<button class="btn btn-primary" data-action="${s.add}">${t("Add","追加")}</button>`;
  }
  function reviewUrl(item) {
    const url=window.resolveTabelogUrlForItem(item,!window.isEn());
    return window.TABELOG_HOST_RE.test(url) ? window.safeUrl(url) : "";
  }
  function rating(item) {
    const url = reviewUrl(item);
    if (!url || !item.tabelogScore) return "";
    const score=String(item.tabelogScore).trim();
    const primary=score.match(/^(?:★\s*)?\d(?:\.\d+)?(?=\s|$|[(/（])/u)?.[0] || score;
    const label=attr(t("Tabelog reviews","食べログ")+" · "+score);
    return `<span class="tabelog-badge"><a href="${attr(url)}" target="_blank" rel="noopener noreferrer" title="${label}" aria-label="${label}">${esc(primary)}</a></span>`;
  }
  function resourceEditor(s,x) {
    const shared = [["area",t("Area","エリア")],["day",t("Day or dates","日程")],[s.field,t("Title","名称")],["url","URL"],["note",t("Notes","メモ")]];
    return `<details class="resource-editor"><summary>${icon("edit")} ${t("Edit link","リンクを編集")}</summary>
      ${shared.map(([key,label])=>`<label>${label}<input data-field="${key}" value="${attr(x[key])}"></label>`).join("")}
      <button class="btn btn-primary" data-action="save-${s.prefix.toLowerCase()}" data-id="${attr(x.id)}">${t("Save changes","変更を保存")}</button>
    </details>`;
  }

  function panel(s,x,days) {
    const dining=s.key==="food", area=x[s.group];
    const official=dining && window.TABELOG_HOST_RE.test(x.url) ? "" : x.url;
    const site=dining?t("Website","公式サイト"):s.key==="guides"?t("Open guide","ガイドを開く"):/pdf/i.test(x.url+x.place)?t("Open PDF","PDFを開く"):t("Open transport link","交通情報を開く");
    return `${window.tripLandscape(area,s.art)}<div class="tool-inner">
      <div class="tool-bar"><small>${esc(area)}</small>
        <button class="text-btn" data-action="${s.remove}" data-id="${attr(x.id)}" aria-label="${t("Remove","削除")}">${icon("trash")}</button></div>
      <h2>${esc(dining?x.place:x[s.field])}</h2><p>${esc(dining?x.dish:x.day)}</p>
      <div class="tool-links">${dining?link(reviewUrl(x),t("Tabelog","食べログ")):""}${link(official,site)}</div>
      ${dining && x.tabelogScore ? `<p class="review-detail">${esc(x.tabelogScore)}</p>` : ""}
      ${dining ? `<div class="tool-note">${x.transitText?`<b>${t("Getting there","アクセス")}</b><p>${esc(x.transitText)}</p>`:""}
        ${link(window.buildGoogleMapsSearchUrl(x.place,area),t("Open map","地図"))}</div>`:""}
      ${x.note?`<div class="tool-note"><b>${t("Notes","メモ")}</b><p>${esc(x.note)}</p></div>`:""}
      ${dining ? `<button class="btn tool-wide" data-action="toggle-food-tried" data-id="${attr(x.id)}">${icon("check")} <span>${visitLabel(x)}</span></button>`:resourceEditor(s,x)}
      ${days.length?`<div class="tool-note"><small>${t("Itinerary","日程")}</small><div class="tool-links">${dayLinks(days)}</div></div>`:""}
      </div>`;
  }
  function diningCount(items) {
    const tried = items.filter(x=>x.tried).length;
    return t(items.length+" saved places · "+tried+" tried",items.length+"件 · 訪問済 "+tried+"件");
  }
  const visitLabel = x => x.tried ? t("Tried · Undo","訪問済みを解除") : t("Mark as tried","訪問済みにする");
  window.refreshFoodVisit = function(item) {
    const grid = by("gourmetGrid");
    if (!grid?.querySelector) return;
    if (view("gourmet").filter==="tried" && !item.tried) {
      window.renderGourmet();
      (grid.querySelector('[data-action="toggle-food-tried"]') || grid.querySelector('.tool-chips [aria-pressed="true"]'))?.focus();
      return;
    }
    const button = grid.querySelector('[data-action="toggle-food-tried"]');
    if (button?.dataset.id===String(item.id)) button.querySelector("span").textContent=visitLabel(item);
    const title = by(specs.gourmet.id+item.id)?.querySelector(".tool-subject b");
    if (title) title.innerHTML=esc(item.dish)+(item.tried?" "+icon("check"):"");
    const count=by("gourmetHead").querySelector("p");
    if (count) count.textContent=diningCount(window.curData().food);
  };
  function row(s,x,selected) {
    const dining=s.key==="food";
    return `<div class="resource-row" id="${s.id}${attr(x.id)}">
      <button class="tool-row ${selected?"picked":""}" data-action="tool-select" data-id="${attr(x.id)}">
        <span class="tool-subject"><b>${esc(x[s.field])} ${dining&&x.tried?icon("check"):""}</b>
        <small>${esc(dining?x.place:x.day || x.note)}</small></span>${icon("right")}</button>
      ${dining?rating(x):""}</div>`;
  }
  // Each live input owns its index and reusable rows. Full renders replace the
  // input on edits, undo, locale, trip or area changes.
  function searchText(s,x) {
    return [x[s.field],x[s.group],x.note,x.place,x.day,x.transitText].join(" ").toLowerCase();
  }
  function city(label,entries,days) {
    const nums=[...new Set(entries.flatMap(days))].sort((a,b)=>a-b);
    return `<div class="tool-city">${esc(label)}<span>${nums.map(n=>t("D"+Number(n),Number(n)+"日目")).join(" · ")}</span></div>`;
  }
  function connectSearch(input,s,v,candidates,days,group,chosen,empty) {
    if (!input?.closest) return;
    const root=input.closest(".tool-pair"), results=root.querySelector(".library-results");
    const nodes=new Map([...results.querySelectorAll(".resource-row")].map(node=>[node.id,node]));
    const records=candidates.map(x=>({item:x,area:group(x),text:searchText(s,x)}));
    const template=document.createElement("template");
    function element(html) {
      template.innerHTML=html;
      return template.content.firstElementChild;
    }
    function update(e) {
      if (e.isComposing || input.value===v.query) return;
      const query=input.value.trim().toLowerCase(), groups=new Map();
      v.query=input.value;
      let first, selected;
      for (const {item,area,text} of records) {
        if (!text.includes(query)) continue;
        if (!groups.has(area)) groups.set(area,[]);
        groups.get(area).push(item);
        first ??= item;
        if (String(item.id)===v.selected) selected=item;
      }
      selected ??= first;
      v.selected=String(selected?.id??"");
      const next=[];
      for (const [area,items] of groups) {
        next.push(element(city(area,items,days)));
        for (const item of items) {
          const key=s.id+item.id;
          if (!nodes.has(key)) nodes.set(key,element(row(s,item,false)));
          next.push(nodes.get(key));
        }
      }
      results.replaceChildren(...(next.length ? next : [element(empty)]));
      if (chosen === selected) return;
      if (chosen) nodes.get(s.id+chosen.id)?.querySelector("button").classList.remove("picked");
      chosen=selected;
      root.classList.toggle("empty-pair",!chosen);
      const detail=root.querySelector(".tool-detail");
      if (!chosen) { detail?.remove(); return; }
      nodes.get(s.id+chosen.id).querySelector("button").classList.add("picked");
      const content=panel(s,chosen,days(chosen));
      if (detail) {
        detail.querySelector(".tool-panel").innerHTML=content;
        detail.scrollTop=0;
      } else {
        root.insertAdjacentHTML("beforeend",window.tripTools.detail(input.dataset.library,content));
      }
    }
    input.addEventListener("input",update);
    input.addEventListener("compositionend",update);
  }
  window.renderLibrary=function(tab) {
    const s=specs[tab], v=view(tab), data=window.curData(), dining=s.key==="food";
    const items=data[s.key]||[], group=x=>String(x[s.group]||"").trim();
    const index=window.buildReverseLinkIndex(data)[s.days];
    const areas=[...new Set(items.map(group).filter(Boolean))];
    if (state[s.filter]==="EASY_ONLY" && dining) v.filter="walk";
    if (!areas.includes(state[s.filter])) state[s.filter]="ALL";
    const active=state[s.filter];
    const days=x=>Array.isArray(index[x.id]) ? index[x.id] : [];
    const query=v.query.toLowerCase().trim();
    const candidates = items.filter(x=>(active==="ALL"||active===group(x)) &&
      (v.filter==="all" || (v.filter==="walk" && x.transitLevel==="easy") ||
       (v.filter==="tried" && x.tried) || (v.filter==="linked" && days(x).length)));
    const matches=query ? candidates.filter(x=>searchText(s,x).includes(query)) : candidates;
    const chosen=matches.find(x=>String(x.id)===v.selected)||matches[0];
    v.selected=String(chosen?.id??"");
    const action=t("Add ","追加") + (window.isEn()?(dining?"restaurant":tab==="guides"?"guide":"link"):"");
    const form=s.prefix.toLowerCase()+"FormBar";
    const count = dining ? diningCount(items) :
      t(items.length+" saved · "+areas.length+" areas",items.length+"件 · "+areas.length+"エリア");
    head(tab,count,`<div id="${s.actions}"></div><details class="tool-add"><summary class="btn btn-primary">${icon("plus")} ${action}</summary><div id="${form}" class="tool-form"></div></details>`);
    by(s.actions).innerHTML=`<button class="text-btn" data-action="sync-catalogs">${t("Sync","日程から追加")}</button> ${window.buildCatalogDisclaimerIconHtml(window.isEn())}`;
    by(form).innerHTML=fields(s,active==="ALL"?"":active);
    const filters=`<div class="tool-search"><input id="${tab}Query" type="search" data-library="${tab}" placeholder="${t("Search","検索")}" value="${attr(v.query)}" aria-label="${t("Search","検索")}">
      <select data-change-action="library-area" aria-label="${t("Area","エリア")}"><option value="ALL">${t("All areas","全エリア")}</option>
      ${areas.map(a=>`<option value="${attr(a)}" ${active===a?"selected":""}>${esc(a)}</option>`).join("")}</select></div>`;
    const choices=dining?[["walk",t("Near a station","駅チカ")],["tried",t("Tried","訪問済")]]:[["linked",t("Linked to plans","予定に登録済")]];
    const groups = new Map();
    for(const x of matches) {
      const label=group(x);
      if(!groups.has(label)) groups.set(label,[]);
      groups.get(label).push(x);
    }
    const empty=`<p class="tool-empty">${t("No matches. Change the filter or add a place.","該当なし。条件を変更するか、新しく追加してください。")}</p>`;
    const list=[...groups].map(([label,entries])=>city(label,entries,days)+
      entries.map(x=>row(s,x,x===chosen)).join("")).join("") || empty;
    const guide=tab==="guides"?`<details class="route-note"><summary>${t("Trip highlights","旅の見どころ")}</summary><div id="nikkoMasterplanCard"></div></details>`:"";
    by(s.grid).innerHTML=pair(tab,filters+chips(tab,[["all",t("All","すべて")],...choices])+guide+`<div class="library-results">${list}</div>`,chosen?panel(s,chosen,days(chosen)):"");
    connectSearch(by(tab+"Query"),s,v,candidates,days,group,chosen,empty);
  };
  window.registerDelegatedChange("library-area",el=>{
    state[specs[state.activeTab].filter]=el.value;
    window.renderTabById(state.activeTab);
  });
})();
