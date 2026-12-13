// Sticky Navigation Bar: Overflow Detection, More-Menu Dropdown & Momentum Horizontal Drag-Scroll

function updateNavTabFadeCues() {
  if (typeof document === "undefined") return;
  const vp = document.getElementById("navTabViewport");
  const list = document.getElementById("navTabList");
  if (!vp || !list || !vp.classList) return;
  const sw = Number(list.scrollWidth) || 0;
  const cw = Number(list.clientWidth) || 0;
  const sl = Number(list.scrollLeft) || 0;
  const canScroll = sw > cw + 2;
  vp.classList.toggle("can-scroll-left", canScroll && sl > 4);
  vp.classList.toggle("can-scroll-right", canScroll && (sl + cw < sw - 4));
}

let _navLayoutRaf = null;
window.scheduleNavBarLayout = function() {
  if (_navLayoutRaf !== null) return;
  if (typeof window.requestAnimationFrame === "function") {
    _navLayoutRaf = window.requestAnimationFrame(() => {
      _navLayoutRaf = null;
      window.updateNavBarLayout();
    });
  } else {
    window.updateNavBarLayout();
  }
};

window.updateNavBarLayout = function() {
  if (typeof document === "undefined") return;
  const navBar = document.getElementById("mainNavBar");
  const tabList = document.getElementById("navTabList");
  if (!navBar || !tabList || !navBar.classList) return;

  const barWidth = Number(navBar.clientWidth) || 0;
  const shouldCompactByWidth = barWidth > 0 && barWidth < 1580;
  navBar.classList.toggle("compact-actions", shouldCompactByWidth);

  let hasOverflow = (Number(tabList.scrollWidth) || 0) > (Number(tabList.clientWidth) || 0) + 2;
  if (hasOverflow && !shouldCompactByWidth) {
    navBar.classList.add("compact-actions");
    hasOverflow = (Number(tabList.scrollWidth) || 0) > (Number(tabList.clientWidth) || 0) + 2;
  }

  const isCompact = navBar.classList.contains("compact-actions");
  navBar.classList.toggle("has-tab-overflow", hasOverflow);
  navBar.classList.toggle("has-more-menu", isCompact || hasOverflow);
  if (tabList.classList) tabList.classList.toggle("no-overflow", !hasOverflow);
  if (!isCompact) window.closeNavMoreMenu();
  updateNavTabFadeCues();
};

window.renderNavMoreTabs = function() {
  if (typeof document === "undefined") return;
  const sec = document.getElementById("navMoreTabsSection");
  const tabList = document.getElementById("navTabList");
  if (!sec || !tabList) return;

  const btns = typeof tabList.querySelectorAll === "function" ? Array.from(tabList.querySelectorAll(".tab-btn")) : [];
  const sw = Number(tabList.scrollWidth) || 0;
  const cw = Number(tabList.clientWidth) || 0;
  const sl = Number(tabList.scrollLeft) || 0;
  const hasOverflow = sw > cw + 2;

  if (!hasOverflow || btns.length === 0) {
    sec.innerHTML = "";
    if (sec.classList) sec.classList.remove("has-items");
    return;
  }

  const en = window.isEn();
  const activeTab = (window.state && state.activeTab) || "overview";
  const items = btns.map(b => {
    const tabId = (b.dataset && b.dataset.tab) || (typeof b.getAttribute === "function" ? b.getAttribute("data-tab") : "") || "";
    const left = Number(b.offsetLeft) || 0;
    const width = Number(b.offsetWidth) || 0;
    const isHidden = cw > 0 && (left < sl + 2 || (left + width) > (sl + cw - 2));
    return { tabId, label: (b.textContent || "").trim(), isHidden, isActive: tabId === activeTab };
  }).filter(it => it.tabId);

  items.sort((a, b) => (b.isHidden ? 1 : 0) - (a.isHidden ? 1 : 0));

  sec.innerHTML = `<div class="nav-more-section-lbl">${en ? "Jump to Tab" : "タブへ移動"}</div>` + items.map(it => `
    <button type="button" class="nav-more-tab-item ${it.isActive ? "active" : ""}" data-tab="${window.escapeAttr(it.tabId)}"
      onclick="closeNavMoreMenu();switchTab(this.dataset.tab, null)">
      <span>${window.escapeHtml(it.label)}</span>
      ${it.isActive ? `<span>✓</span>` : (it.isHidden ? `<span class="nav-more-hidden-pill">${en ? "More" : "表示外"}</span>` : "")}
    </button>
  `).join("");
  if (sec.classList) sec.classList.add("has-items");
};

window.toggleNavMoreMenu = function(evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const menu = document.getElementById("navMoreMenu");
  const btn = document.getElementById("btnNavMoreActions");
  if (!menu) return;
  const willOpen = !menu.classList.contains("open");
  if (willOpen) {
    window.updateNavBarLayout();
    window.renderNavMoreTabs();
  }
  const isOpen = menu.classList.toggle("open", willOpen);
  if (btn && typeof btn.setAttribute === "function") {
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }
};

window.closeNavMoreMenu = function() {
  const menu = document.getElementById("navMoreMenu");
  const btn = document.getElementById("btnNavMoreActions");
  if (menu && menu.classList) menu.classList.remove("open");
  if (btn && typeof btn.setAttribute === "function") btn.setAttribute("aria-expanded", "false");
};

(function initNavBarInteractions() {
  if (typeof document === "undefined" || typeof document.addEventListener !== "function") return;

  document.addEventListener("click", function(e) {
    const menu = document.getElementById("navMoreMenu");
    if (!menu || !menu.classList || !menu.classList.contains("open")) return;
    if (e.target && e.target.closest && e.target.closest("#navMoreMenu, #btnNavMoreActions")) return;
    window.closeNavMoreMenu();
  });

  document.addEventListener("keydown", function(e) {
    if (e && e.key === "Escape") window.closeNavMoreMenu();
  });

  const tabList = document.getElementById("navTabList");
  if (!tabList || typeof tabList.addEventListener !== "function") return;

  let isDown = false;
  let moved = false;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let velocity = 0;
  let momentumRaf = null;
  let lastDragEndAt = 0;

  function stopMomentum() {
    if (momentumRaf !== null && typeof window.cancelAnimationFrame === "function") {
      window.cancelAnimationFrame(momentumRaf);
    }
    momentumRaf = null;
  }

  tabList.addEventListener("mousedown", function(e) {
    if (e.button !== 0) return;
    if (tabList.scrollWidth <= tabList.clientWidth + 2) return;
    stopMomentum();
    isDown = true;
    moved = false;
    startX = e.clientX;
    lastX = e.clientX;
    startScroll = tabList.scrollLeft;
    velocity = 0;
  });

  if (typeof window.addEventListener === "function") {
    window.addEventListener("mousemove", function(e) {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        if (tabList.classList) tabList.classList.add("is-dragging");
      }
      if (!moved) return;
      e.preventDefault();
      velocity = e.clientX - lastX;
      lastX = e.clientX;
      tabList.scrollLeft = startScroll - dx;
      updateNavTabFadeCues();
    });

    window.addEventListener("mouseup", function() {
      if (!isDown) return;
      isDown = false;
      if (tabList.classList) tabList.classList.remove("is-dragging");
      if (!moved) return;
      lastDragEndAt = Date.now();
      let v = velocity;
      const step = () => {
        if (Math.abs(v) < 0.4) {
          momentumRaf = null;
          updateNavTabFadeCues();
          return;
        }
        tabList.scrollLeft -= v;
        v *= 0.92;
        updateNavTabFadeCues();
        if (typeof window.requestAnimationFrame === "function") {
          momentumRaf = window.requestAnimationFrame(step);
        }
      };
      if (Math.abs(v) >= 0.8 && typeof window.requestAnimationFrame === "function") {
        momentumRaf = window.requestAnimationFrame(step);
      }
    });
  }

  tabList.addEventListener("click", function(e) {
    if (Date.now() - lastDragEndAt < 140) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  tabList.addEventListener("wheel", function(e) {
    if (tabList.scrollWidth <= tabList.clientWidth + 2) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      tabList.scrollLeft += e.deltaY;
      updateNavTabFadeCues();
    }
  }, { passive: false });

  tabList.addEventListener("scroll", updateNavTabFadeCues, { passive: true });

  if (typeof window.ResizeObserver === "function") {
    const navBar = document.getElementById("mainNavBar");
    if (navBar) {
      const ro = new window.ResizeObserver(() => window.scheduleNavBarLayout());
      ro.observe(navBar);
    }
  } else if (typeof window.addEventListener === "function") {
    window.addEventListener("resize", () => window.scheduleNavBarLayout());
  }
})();
