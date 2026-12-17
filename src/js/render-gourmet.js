// Tab 6: Regional Gourmet Guide Renderer & Actions

(function() {
  window.filterFoodKey = function(key) {
    state.activeFoodKey = key;
    window.renderGourmet();
  };

  window.toggleFoodTried = function(id) {
    window.pushUndoSnapshot("Toggle restaurant visit");
    const sid = String(id);
    [state.dataEn.food, state.dataJa.food].forEach(arr => {
      const item = (arr || []).find(f => String(f.id) === sid);
      if (item) item.tried = !item.tried;
    });
    window.saveState({ debounce: true });
    window.renderGourmet();
  };

  window.deleteFood = function(id) {
    window.pushUndoSnapshot("Delete gourmet spot");
    for (const data of [state.dataEn, state.dataJa]) window.removeCatalogEntry(data, "food", id);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Removed gourmet spot" : "🗑️ グルメカードを削除しました");
  };

  window.addCustomFood = function() {
    const en = window.isEn();
    const regVal = (document.getElementById("newFoodRegion")?.value || "").trim();
    const note = (document.getElementById("newFoodNote")?.value || "").trim();
    const dish = (document.getElementById("newFoodDish")?.value || "").trim();
    const place = (document.getElementById("newFoodPlace")?.value || "").trim();
    const rating = (document.getElementById("newFoodRating")?.value || "").trim();
    const access = (document.getElementById("newFoodAccess")?.value || "").trim();
    const rawHomeUrl = (document.getElementById("newFoodUrl")?.value || "").trim();
    const rawTbUrl = (document.getElementById("newFoodTabelogUrl")?.value || "").trim();
    if (!dish) {
      window.showToast(en ? "Please enter a specialty dish name" : "料理名を入力してください");
      return;
    }
    if ((rawHomeUrl && (!window.safeUrl(rawHomeUrl) || window.TABELOG_HOST_RE.test(rawHomeUrl))) ||
        (rawTbUrl && !window.TABELOG_HOST_RE.test(rawTbUrl))) {
      window.showToast(en ? "Check the website and Tabelog URLs." : "公式サイトと食べログのURLを確認してください。");
      return;
    }
    window.pushUndoSnapshot("Add gourmet spot");
    const resolvedPlace = place || dish;
    const newId = typeof window.makeNumericUid === "function" ? window.makeNumericUid() : Date.now();
    const entryEn = {
      id: newId, region: regVal, dish, place: resolvedPlace, url: rawHomeUrl,
      tabelogScore: rating ? `★${rating.replace(/^[★☆\s]+/,"")}` : "", tabelogUrl: rawTbUrl,
      transitLevel: document.getElementById("newFoodLevel")?.value || "unknown", transitText: access,
      sourceTag: "Custom Added", note, tried: false
    };
    const entryJa = { ...entryEn,sourceTag:"カスタム追加" };
    window.tripTools.follow("gourmet",newId);
    state.activeFoodKey = "ALL";
    state.dataEn.food.unshift(entryEn);
    state.dataJa.food.unshift(entryJa);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "Added new gourmet spot!" : "グルメ候補を追加しました！");
  };

  if (typeof window.registerDelegatedClick === "function") {
    window.registerDelegatedClick("filter-food", el => window.filterFoodKey(el.dataset.key));
    window.registerDelegatedClick("toggle-food-tried", el => window.toggleFoodTried(el.dataset.id));
    window.registerDelegatedClick("delete-food", el => window.deleteFood(el.dataset.id));
    window.registerDelegatedClick("add-custom-food", () => window.addCustomFood());
  }

  window.renderGourmet = () => window.renderLibrary("gourmet");
})();
