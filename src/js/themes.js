(function() {
  window.SEASON_ASSETS = {
    sakura: "assets/hero-spring.webp",
    summer: "assets/hero-summer.webp",
    autumn: "assets/hero-autumn.webp",
    winter: "assets/hero-winter.webp"
  };

  window.applySeasonThemeFromStartDate = function() {
    const startInp = document.getElementById("tripStartDate");
    const rawDate = (state && state.startDate !== undefined) ? state.startDate : (startInp ? startInp.value : "2026-10-21");
    const sInfo = window.getSeasonInfoFromDate(rawDate);
    document.body.setAttribute("data-season", sInfo.key);

    const imgEl = document.getElementById("heroSceneImg");
    if (imgEl && imgEl.getAttribute("data-season-src") !== sInfo.key) {
      imgEl.src = window.SEASON_ASSETS[sInfo.key];
      const preview = document.querySelector?.("#scenePreview img");
      if (preview) preview.src = imgEl.src;
      imgEl.setAttribute("data-season-src", sInfo.key);
    }

    window.applySeasonParticles(sInfo.key);
  };
})();
