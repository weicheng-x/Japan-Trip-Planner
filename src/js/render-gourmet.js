// Tab 6: Regional Gourmet Guide Renderer & Actions

(function() {
  window.filterFoodKey = function(key) {
    state.activeFoodKey = key;
    window.renderGourmet();
  };

  window.toggleFoodTried = function(id) {
    const sid = String(id);
    [state.dataEn.food, state.dataJa.food].forEach(arr => {
      const item = (arr || []).find(f => String(f.id) === sid);
      if (item) item.tried = !item.tried;
    });
    window.saveState({ debounce: true });
    window.renderGourmet();
  };

  window.deleteFood = function(id) {
    const sid = String(id);
    window.pushUndoSnapshot("Delete gourmet spot");
    state.dataEn.food = (state.dataEn.food || []).filter(f => String(f.id) !== sid);
    state.dataJa.food = (state.dataJa.food || []).filter(f => String(f.id) !== sid);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Removed gourmet spot" : "🗑️ グルメカードを削除しました");
  };

  window.addCustomFood = function() {
    const en = window.isEn();
    const regVal = (document.getElementById("newFoodRegion")?.value || "").trim() || (en ? "Tokyo" : "東京");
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
    window.pushUndoSnapshot("Add gourmet spot");
    const resolvedPlace = place || "Custom Spot";
    const newId = typeof window.makeNumericUid === "function" ? window.makeNumericUid() : Date.now();
    const tbEn = typeof window.resolveTabelogUrlForItem === "function"
      ? window.resolveTabelogUrlForItem({ place: resolvedPlace, region: regVal, tabelogUrl: rawTbUrl }, false)
      : rawTbUrl;
    const tbJa = typeof window.resolveTabelogUrlForItem === "function"
      ? window.resolveTabelogUrlForItem({ place: resolvedPlace, region: regVal, tabelogUrl: rawTbUrl }, true)
      : rawTbUrl;
    const entryEn = {
      id: newId, region: regVal, dish, place: resolvedPlace, url: rawHomeUrl,
      tabelogScore: rating ? `★ ${rating}` : "★ 3.55", tabelogUrl: tbEn,
      transitLevel: "easy", transitText: access ? `🟢 ${access}` : "🟢 Public Transit Accessible",
      sourceTag: "Custom Added", note: "User-added gourmet spot.", tried: false
    };
    const entryJa = Object.assign({}, entryEn, {
      tabelogUrl: tbJa,
      sourceTag: "カスタム追加",
      note: "プランナー上で追加したグルメ候補です。"
    });
    state.dataEn.food.unshift(entryEn);
    state.dataJa.food.unshift(entryJa);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "🍜 Added new gourmet spot!" : "🍜 グルメ候補を追加しました！");
  };

  if (typeof window.registerDelegatedClick === "function") {
    window.registerDelegatedClick("filter-food", el => window.filterFoodKey(el.dataset.key));
    window.registerDelegatedClick("toggle-food-tried", el => window.toggleFoodTried(el.dataset.id));
    window.registerDelegatedClick("delete-food", el => window.deleteFood(el.dataset.id));
    window.registerDelegatedClick("add-custom-food", () => window.addCustomFood());
  }

  window.renderGourmet = function() {
    const en = window.isEn();
    const foodList = (window.curData().food) || [];
    const tabelogRe = window.TABELOG_HOST_RE || /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i;

    document.getElementById("gourmetTabTitle").textContent = en
      ? `🍜 Regional Gourmet Guide (${foodList.length} Curated Spots)`
      : `🍜 ご当地グルメガイド（全${foodList.length}選）`;
    document.getElementById("gourmetTabLead").textContent = en
      ? "Curated regional specialties — click the restaurant name for its official homepage, or click the Rating badge for Tabelog reviews."
      : "訪問エリアごとの必食グルメを厳選（店名クリックで公式HP、評価バッジクリックで食べログへ遷移）。";

    const regCounts = {};
    foodList.forEach(f => {
      const r = String(f.region || "").trim();
      if (r) regCounts[r] = (regCounts[r] || 0) + 1;
    });
    if (state.activeFoodKey !== "ALL" && state.activeFoodKey !== "EASY_ONLY" && !regCounts[state.activeFoodKey]) {
      state.activeFoodKey = "ALL";
    }
    const dynamicPills = [{ key: "ALL", label: en ? `All Spots (${foodList.length})` : `すべて (${foodList.length})` }];
    Object.entries(regCounts).forEach(([rName, cnt]) => { dynamicPills.push({ key: rName, label: `${rName} (${cnt})` }); });
    dynamicPills.push({ key: "EASY_ONLY", label: en ? "🟢 Station Walkable" : "🟢 駅チカ徒歩圏" });

    const tipHtml = typeof window.buildCatalogDisclaimerIconHtml === "function" ? window.buildCatalogDisclaimerIconHtml(en) : "";
    document.getElementById("foodRegionPills").innerHTML = dynamicPills.map(rk => `
      <button type="button" class="pill ${state.activeFoodKey === rk.key ? "active" : ""}" data-action="filter-food" data-key="${window.escapeAttr(rk.key)}">${window.escapeHtml(rk.label)}</button>
    `).join("") + `<span style="display:inline-flex;align-items:center;gap:4px;margin-left:4px;"><button type="button" class="btn" style="padding:4px 10px;font-size:11.5px;" data-action="sync-catalogs">✨ ${en ? "Sync from Schedule" : "日程から自動追加"}</button>${tipHtml}</span>`;

    const regionOptions = Object.keys(regCounts).length > 0 ? Object.keys(regCounts) : [en ? "Tokyo" : "東京"];
    document.getElementById("foodFormBar").innerHTML = `
      <input type="text" id="newFoodRegion" class="search-input" list="foodRegionDatalist" placeholder="${en ? "City / Region" : "エリア名"}" value="${window.escapeAttr(regionOptions[0] || "")}" style="min-width:140px;">
      <datalist id="foodRegionDatalist">${regionOptions.map(r => `<option value="${window.escapeAttr(r)}"></option>`).join("")}</datalist>
      <input type="text" id="newFoodDish" class="search-input" placeholder="${en ? "Specialty Dish" : "料理名"}">
      <input type="text" id="newFoodPlace" class="search-input" placeholder="${en ? "Restaurant Name" : "店名"}">
      <input type="text" id="newFoodRating" class="search-input" placeholder="${en ? "Score (e.g. 3.65)" : "評価 (例: 3.65)"}" style="min-width:110px;">
      <input type="text" id="newFoodAccess" class="search-input" placeholder="${en ? "Transit Access" : "駅アクセス"}" style="min-width:140px;">
      <input type="url" id="newFoodUrl" class="search-input" placeholder="${en ? "Restaurant URL (optional)" : "公式サイトURL（任意）"}" style="min-width:160px;">
      <input type="url" id="newFoodTabelogUrl" class="search-input" placeholder="${en ? "Tabelog URL (optional)" : "食べログURL（任意）"}" style="min-width:160px;">
      <button type="button" class="btn btn-primary" data-action="add-custom-food">${en ? "+ Add Gourmet" : "+ グルメ追加"}</button>
    `;

    const list = foodList.filter(f => {
      if (state.activeFoodKey === "ALL") return true;
      if (state.activeFoodKey === "EASY_ONLY") return f.transitLevel === "easy";
      return f.region === state.activeFoodKey;
    });

    const revIdx = typeof window.buildReverseLinkIndex === "function" ? window.buildReverseLinkIndex(window.curData()) : { foodDays: {} };
    document.getElementById("gourmetGrid").innerHTML = list.map(f => {
      const tClass = f.transitLevel === "easy" ? "transit-easy" : (f.transitLevel === "bus" ? "transit-bus" : "transit-far");
      const m = String(f.tabelogScore || "").match(/(\d+\.\d+)/);
      const numScore = m ? parseFloat(m[1]) : 3.5;
      const barPct = Math.min(100, Math.max(40, Math.round(((numScore - 3.0) / 1.1) * 100)));
      const rawHome = window.safeUrl(f.url);
      const pUrl = (rawHome && !tabelogRe.test(rawHome)) ? rawHome : "";
      const resolvedTb = typeof window.resolveTabelogUrlForItem === "function" ? window.resolveTabelogUrlForItem(f, !en) : (f.tabelogUrl || "");
      const tUrl = window.safeUrl(resolvedTb);
      const mapsUrl = typeof window.buildGoogleMapsSearchUrl === "function" ? window.buildGoogleMapsSearchUrl(f.place, f.region) : "";
      const safeFid = window.escapeAttr(String(f.id));
      const linkedDays = (revIdx.foodDays && revIdx.foodDays[String(f.id)]) || [];
      const dayChipsHtml = linkedDays.length > 0
        ? `<div class="rev-day-chips" style="margin-top:6px;">${linkedDays.slice(0, 5).map(dn => `<button type="button" class="rev-day-chip" data-action="open-day-detail" data-day-num="${dn}">🗓️ D${dn}</button>`).join("")}</div>`
        : "";

      return `
        <div class="food-card ${f.tried ? "tried" : ""}" id="food-card-${safeFid}">
          <div>
            <div class="food-header">
              <span class="region-tag">${window.escapeHtml(f.region)}</span>
              <span class="tabelog-badge">🍽️ ${en ? "Tabelog" : "食べログ"} ${tUrl ? `<a href="${window.escapeAttr(tUrl)}" target="_blank" rel="noopener noreferrer" title="${window.escapeAttr(en ? "View ratings & reviews on Tabelog" : "食べログで評価・口コミを見る")}">${window.escapeHtml(f.tabelogScore)} ↗</a>` : window.escapeHtml(f.tabelogScore)}</span>
            </div>
            <div class="score-bar-track"><div class="score-bar-fill" style="width:${barPct}%;"></div></div>
            <div class="food-title" style="margin-top:9px;">${window.escapeHtml(f.dish)}</div>
            <div style="font-size:13px;font-weight:800;margin:4px 0;">
              📍 ${pUrl ? `<a href="${window.escapeAttr(pUrl)}" target="_blank" rel="noopener noreferrer" title="${window.escapeAttr(en ? "Open restaurant homepage" : "店舗公式サイトを開く")}">${window.escapeHtml(f.place)} ↗</a>` : window.escapeHtml(f.place)}
              <span class="food-origin-tag" style="margin-left:5px;">${window.escapeHtml(f.sourceTag)}</span>
            </div>
            <div class="transit-badge ${tClass}">${window.escapeHtml(f.transitText)}</div>
            <p style="font-size:12.5px;color:var(--ink-muted);margin-top:8px;">${window.escapeHtml(f.note)}</p>
            ${dayChipsHtml}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:9px;border-top:1px solid var(--border);gap:6px;flex-wrap:wrap;">
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="btn" style="padding:4px 10px;font-size:12px;" data-action="toggle-food-tried" data-id="${safeFid}">
                ${f.tried ? (en ? "✅ Visited" : "✅ 訪問済") : (en ? "☐ Wishlist / Visited" : "☐ 行きたい / 訪問済")}
              </button>
              ${mapsUrl ? `<a href="${window.escapeAttr(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="padding:4px 9px;font-size:11.5px;">📍 ${en ? "Maps" : "地図"}</a>` : ""}
            </div>
            <button type="button" class="btn btn-danger" style="padding:4px 8px;font-size:11.5px;" data-action="delete-food" data-id="${safeFid}">🗑️</button>
          </div>
        </div>
      `;
    }).join("");
  };
})();
