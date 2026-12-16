(function() {
  window.SEASON_ASSETS = {
    sakura: "assets/hero-spring.webp",
    summer: "assets/hero-summer.webp",
    autumn: "assets/hero-autumn.webp",
    winter: "assets/hero-winter.webp"
  };

  window.getSeasonInfoFromDate = function(dateStr) {
    const clean = String(dateStr || "").trim();
    let month = 3; // Default to Spring Sakura when no start date is entered
    if (clean && clean.includes("-")) {
      const parsedM = parseInt(clean.split("-")[1], 10);
      if (!isNaN(parsedM) && parsedM >= 1 && parsedM <= 12) month = parsedM;
    }

    if (month >= 3 && month <= 5) {
      return {
        key: "sakura",
        heroIcon: "🌸",
        titlePrefixEn: "Spring",
        titlePrefixJa: "春",
        asset: (window.EMBEDDED_HERO_ASSETS && window.EMBEDDED_HERO_ASSETS.sakura) || window.SEASON_ASSETS.sakura
      };
    } else if (month >= 6 && month <= 8) {
      return {
        key: "summer",
        heroIcon: "🎆",
        titlePrefixEn: "Summer",
        titlePrefixJa: "夏",
        asset: (window.EMBEDDED_HERO_ASSETS && window.EMBEDDED_HERO_ASSETS.summer) || window.SEASON_ASSETS.summer
      };
    } else if (month >= 9 && month <= 11) {
      return {
        key: "autumn",
        heroIcon: "🍁",
        titlePrefixEn: "Autumn",
        titlePrefixJa: "秋",
        asset: (window.EMBEDDED_HERO_ASSETS && window.EMBEDDED_HERO_ASSETS.autumn) || window.SEASON_ASSETS.autumn
      };
    } else {
      return {
        key: "winter",
        heroIcon: "❄️",
        titlePrefixEn: "Winter",
        titlePrefixJa: "冬",
        asset: (window.EMBEDDED_HERO_ASSETS && window.EMBEDDED_HERO_ASSETS.winter) || window.SEASON_ASSETS.winter
      };
    }
  };

  window.applySeasonThemeFromStartDate = function() {
    const startInp = document.getElementById("tripStartDate");
    const rawDate = (state && state.startDate !== undefined) ? state.startDate : (startInp ? startInp.value : "2026-10-21");
    const sInfo = window.getSeasonInfoFromDate(rawDate);
    document.body.setAttribute("data-season", sInfo.key);

    const imgEl = document.getElementById("heroSceneImg");
    if (imgEl && imgEl.getAttribute("data-season-src") !== sInfo.key) {
      imgEl.src = sInfo.asset;
      const preview = document.querySelector?.("#scenePreview img");
      if (preview) preview.src = imgEl.src;
      imgEl.setAttribute("data-season-src", sInfo.key);
    }

    window.applySeasonParticles(sInfo.key);
  };
})();
