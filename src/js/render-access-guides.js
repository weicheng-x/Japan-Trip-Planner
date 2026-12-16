// Tabs 7 & 8: Metro PDFs & Bus Timetables + Sightseeing Guides Renderers & Actions

(function() {
  // --- TAB 7: ACCESS / METRO PDFs & BUSES ---
  window.filterAccessKey = function(key) {
    state.activeAccessKey = key;
    window.renderAccessTable();
  };

  window.updateAccessField = function(id, field, val) {
    if (!["area", "day", "place", "url", "note"].includes(field)) return;
    const item = (window.curData().access || []).find(a => String(a.id) === String(id));
    if (!item || (field === "url" && val && !window.safeUrl(val))) return;
    window.pushUndoSnapshot("Edit resource");
    item[field] = val;
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const other = (window.isEn() ? state.dataJa : state.dataEn).access || [];
      const otherItem = other.find(a => String(a.id) === String(id));
      if (otherItem) otherItem[field] = val;
    }
    window.saveState({ debounce: true });
    window.renderTabById(state.activeTab);
  };

  window.deleteAccessRow = function(id) {
    window.pushUndoSnapshot("Delete transit link");
    state.dataEn.access = (state.dataEn.access || []).filter(a => String(a.id) !== String(id));
    state.dataJa.access = (state.dataJa.access || []).filter(a => String(a.id) !== String(id));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Removed transit link" : "🗑️ 時刻表リンクを削除しました");
  };

  window.addAccessRow = function() {
    const en = window.isEn();
    const area = (document.getElementById("newAccessArea")?.value || "").trim() || (en ? "Tokyo" : "東京");
    const place = (document.getElementById("newAccessPlace")?.value || "").trim();
    const url = (document.getElementById("newAccessUrl")?.value || "").trim();
    const note = (document.getElementById("newAccessNote")?.value || "").trim();
    if (!place || !url) {
      window.showToast(en ? "Enter both a route/PDF name and URL" : "名称とURLを入力してください");
      return;
    }
    const cleanUrl = window.safeUrl(url);
    if (!cleanUrl) {
      window.showToast(en ? "⚠️ URL must start with http:// or https://" : "⚠️ URLは http:// または https:// で始まる必要があります");
      return;
    }
    window.pushUndoSnapshot("Add transit link");
    const obj = { id: typeof window.makeUid === "function" ? window.makeUid("acc") : ("acc_" + Date.now()), area, day: en ? "Custom" : "カスタム", place, url: cleanUrl, note };
    state.activeAccessKey="ALL";
    window.tripTools.follow("access",obj.id);
    state.dataEn.access.unshift(Object.assign({}, obj));
    state.dataJa.access.unshift(Object.assign({}, obj));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "Added transit / metro PDF link!" : "路線図・時刻表リンクを追加しました！");
  };

  window.renderAccessTable = () => window.renderLibrary("access");
  window.filterGuideKey = function(key) {
    state.activeGuideKey = key;
    window.renderGuidesTable();
  };

  window.updateGuideField = function(id, field, val) {
    if (!["area", "day", "location", "url", "note"].includes(field)) return;
    const item = (window.curData().guides || []).find(g => String(g.id) === String(id));
    if (!item || (field === "url" && val && !window.safeUrl(val))) return;
    window.pushUndoSnapshot("Edit resource");
    item[field] = val;
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const other = (window.isEn() ? state.dataJa : state.dataEn).guides || [];
      const otherItem = other.find(g => String(g.id) === String(id));
      if (otherItem) otherItem[field] = val;
    }
    window.saveState({ debounce: true });
    window.renderTabById(state.activeTab);
  };

  window.deleteGuideRow = function(id) {
    window.pushUndoSnapshot("Delete sightseeing guide");
    state.dataEn.guides = (state.dataEn.guides || []).filter(g => String(g.id) !== String(id));
    state.dataJa.guides = (state.dataJa.guides || []).filter(g => String(g.id) !== String(id));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Removed sightseeing guide" : "🗑️ 観光ガイドを削除しました");
  };

  window.addGuideRow = function() {
    const en = window.isEn();
    const area = (document.getElementById("newGuideArea")?.value || "").trim() || (en ? "Tokyo" : "東京");
    const location = (document.getElementById("newGuideLocation")?.value || "").trim();
    const url = (document.getElementById("newGuideUrl")?.value || "").trim();
    const note = (document.getElementById("newGuideNote")?.value || "").trim();
    if (!location || !url) {
      window.showToast(en ? "Enter both a guide title and URL" : "観光地名とURLを入力してください");
      return;
    }
    const cleanUrl = window.safeUrl(url);
    if (!cleanUrl) {
      window.showToast(en ? "⚠️ URL must start with http:// or https://" : "⚠️ URLは http:// または https:// で始まる必要があります");
      return;
    }
    window.pushUndoSnapshot("Add sightseeing guide");
    const obj = { id: typeof window.makeUid === "function" ? window.makeUid("gd") : ("gd_" + Date.now()), area, day: en ? "Custom" : "カスタム", location, url: cleanUrl, note };
    state.activeGuideKey="ALL";
    window.tripTools.follow("guides",obj.id);
    state.dataEn.guides.unshift(Object.assign({}, obj));
    state.dataJa.guides.unshift(Object.assign({}, obj));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "Added sightseeing guide!" : "観光ガイドを追加しました！");
  };

  window.renderGuidesTable = function() {
    window.renderLibrary("guides");
    const en = window.isEn();
    const preset = state.activePreset || "tohoku22";
    const masterCard = document.getElementById("nikkoMasterplanCard");

    if (preset === "tohoku22") {
      masterCard.innerHTML = en ? `
        <h2>🍁 Nikko 2-Day Autumn Foliage & Tobu Bus Masterplan (World Heritage & Oku-Nikko)</h2>
        <p class="lead" style="margin-bottom:0;">Recommended 2-day bus & walking plan from <strong>Koga Station ↔ JR / Tobu Nikko Station</strong> (Days 16–17): Day 16 covers Toshogu Shrine, Rinnoji Shoyoen Garden & Shinkyo Bridge; Day 17 ascends Irohazaka Winding Road to Lake Chuzenji, Kegon Falls & Ryuzu Falls.</p>
      ` : `
        <h2>🍁 日光（世界遺産・いろは坂・中禅寺湖・奥日光）2日間 紅葉＆バス活用マスタープラン</h2>
        <p class="lead" style="margin-bottom:0;">Day 16・17は<strong>古河駅 ↔ 日光駅</strong>から東武バスで巡るのが最適：1日目は日光東照宮・輪王寺逍遥園・神橋、2日目は早朝バスでいろは坂・中禅寺湖・華厳ノ滝・竜頭ノ滝へ。</p>
      `;
    } else if (preset === "okinawa7") {
      masterCard.innerHTML = en ? `
        <h2>🌺 Okinawa & Yaeyama Island-Hopping Strategy (4d Main Island + 3d Ishigaki / Taketomi)</h2>
        <p class="lead" style="margin-bottom:0;"><strong>No JR Rail Pass needed:</strong> Days 1–4 base in Naha & Onna-son (Yui Rail + Yanbaru Express Bus or Rental Car), then fly Naha (OKA) → Ishigaki (ISG) on Day 5 with a 10-min high-speed ferry excursion to red-tile Taketomi Island on Day 6.</p>
      ` : `
        <h2>🌺 沖縄本島（4日間）＋ 石垣島・竹富島（3日間）島旅ベストルート解説</h2>
        <p class="lead" style="margin-bottom:0;"><strong>JRパス不要ルート：</strong> 前半4日間はゆいレール＆やんばる急行バス（またはレンタカー）で那覇・恩納村・美ら海水族館を満喫し、5日目に空路で石垣島へ渡り6日目は高速船10分で竹富島を巡ります。</p>
      `;
    } else masterCard.parentElement?.remove?.();
  };

  if (typeof window.registerDelegatedClick === "function") {
    window.registerDelegatedClick("filter-access", el => window.filterAccessKey(el.dataset.key));
    window.registerDelegatedClick("add-access-row", () => window.addAccessRow());
    window.registerDelegatedClick("delete-access-row", el => window.deleteAccessRow(el.dataset.id));
    window.registerDelegatedClick("filter-guide", el => window.filterGuideKey(el.dataset.key));
    window.registerDelegatedClick("add-guide-row", () => window.addGuideRow());
    window.registerDelegatedClick("delete-guide-row", el => window.deleteGuideRow(el.dataset.id));
  }
  if (typeof window.registerDelegatedChange === "function") {
    window.registerDelegatedChange("update-access", el => window.updateAccessField(el.dataset.id, el.dataset.field, el.value));
    window.registerDelegatedChange("update-guide", el => window.updateGuideField(el.dataset.id, el.dataset.field, el.value));
  }
})();
