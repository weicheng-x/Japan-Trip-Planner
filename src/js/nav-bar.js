// CSS chooses the visible tabs. Only measure them when opening More.
(function() {
  const by=id=>document.getElementById(id);
  const buttons=()=>Array.from(by("navTabList").querySelectorAll(".tab-btn"));

  window.updateMoreIndicator=function() {
    const current=document.querySelector("#navTabList .tab-btn.active");
    by("btnNavMoreActions").classList.toggle("current",!!current && !current.offsetWidth);
  };
  function renderMore() {
    const list=by("navTabList");
    const left=list.scrollLeft, right=left+list.clientWidth;
    const hidden=buttons().filter(b=>!b.offsetWidth || b.offsetLeft<left-2 || b.offsetLeft+b.offsetWidth>right+2);
    const section=by("navMoreTabsSection");
    section.classList.toggle("has-items",hidden.length>0);
    section.innerHTML=`<div class="nav-more-section-lbl">${window.isEn()?"More tools":"その他"}</div>`+
      hidden.map(b=>{
        const id=b.dataset.tab, current=id===state.activeTab;
        return `<button type="button" class="nav-more-tab-item ${current?"active":""}" data-tab="${window.escapeAttr(id)}"
          data-action="switch-tab"><span>${window.escapeHtml(b.textContent.trim())}</span>${current?"✓":""}</button>`;
      }).join("");
  }

  window.closeNavMoreMenu=function() {
    by("navMoreMenu").classList.remove("open");
    by("btnNavMoreActions").setAttribute("aria-expanded","false");
  };
  window.toggleNavMoreMenu=function(evt) {
    evt?.stopPropagation();
    const menu=by("navMoreMenu");
    if (menu.classList.contains("open")) return window.closeNavMoreMenu();
    renderMore();
    menu.classList.add("open");
    by("btnNavMoreActions").setAttribute("aria-expanded","true");
    if (evt?.detail===0) menu.querySelector("button")?.focus();
  };
  function dismissOutside(event) {
    if (by("navMoreMenu").classList.contains("open") &&
        !event.target.closest?.("#navMoreMenu,#btnNavMoreActions")) window.closeNavMoreMenu();
  }
  document.addEventListener("click",dismissOutside);
  document.addEventListener("focusin",dismissOutside);
  window.addEventListener?.("resize",()=>{
    window.closeNavMoreMenu();
    window.updateMoreIndicator();
  });
  document.addEventListener("keydown",event=>{
    if (event.key==="Escape" && by("navMoreMenu").classList.contains("open")) {
      window.closeNavMoreMenu();
      by("btnNavMoreActions").focus();
      return;
    }
    if (!event.target.matches?.("#navTabList .tab-btn")) return;
    const tabs=buttons().filter(b=>b.offsetWidth);
    const i=tabs.indexOf(event.target), n=tabs.length;
    const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
    if (!tabs[next]) return;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
})();
