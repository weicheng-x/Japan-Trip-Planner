// Tabs 7 & 8: Metro PDFs & Bus Timetables + Sightseeing Guides Renderers & Actions

(function() {
  // --- TAB 7: ACCESS / METRO PDFs & BUSES ---
  window.filterAccessKey = function(key) {
    state.activeAccessKey = key;
    window.renderAccessTable();
  };

  window.updateAccessField = function(id, field, val) {
    if (!["area", "day", "place", "url", "note"].includes(field)) return;
    const item = (window.curData().access || []).find(a => a.id === id);
    if (item) item[field] = val;
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const other = (window.isEn() ? state.dataJa : state.dataEn).access || [];
      const otherItem = other.find(a => a.id === id);
      if (otherItem) otherItem[field] = val;
    }
    window.saveState({ debounce: true });
  };

  window.deleteAccessRow = function(id) {
    window.pushUndoSnapshot("Delete transit link");
    state.dataEn.access = (state.dataEn.access || []).filter(a => a.id !== id);
    state.dataJa.access = (state.dataJa.access || []).filter(a => a.id !== id);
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
    state.dataEn.access.unshift(Object.assign({}, obj));
    state.dataJa.access.unshift(Object.assign({}, obj));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "🚌 Added transit / metro PDF link!" : "🚌 路線図・時刻表リンクを追加しました！");
  };

  window.renderAccessTable = function() {
    const en = window.isEn();
    const accessList = (window.curData().access) || [];

    document.getElementById("accessTabTitle").textContent = en
      ? "🚌 Official City Metro PDFs, Ferries & Bus Timetables"
      : "🚌 主要都市 公式地下鉄路線図PDF＆バス・フェリー時刻表";
    document.getElementById("accessTabLead").textContent = en
      ? "Downloadable official city metro/bus route PDFs, expressway bus timetables, and island ferry schedules."
      : "大都市の公式地下鉄・バス路線図PDFおよび郊外観光バス・離島フェリー時刻表リンク集です。";

    const areaCounts = {};
    accessList.forEach(a => {
      const ar = String(a.area || "").trim();
      if (ar) areaCounts[ar] = (areaCounts[ar] || 0) + 1;
    });
    if (state.activeAccessKey !== "ALL" && !areaCounts[state.activeAccessKey]) {
      state.activeAccessKey = "ALL";
    }
    const pills = [{ key: "ALL", label: en ? `All Areas (${accessList.length})` : `全エリア (${accessList.length})` }];
    Object.entries(areaCounts).forEach(([aName, cnt]) => { pills.push({ key: aName, label: `${aName} (${cnt})` }); });

    const tipHtml = typeof window.buildCatalogDisclaimerIconHtml === "function" ? window.buildCatalogDisclaimerIconHtml(en) : "";
    document.getElementById("accessAreaPills").innerHTML = pills.map(ak => `
      <button type="button" class="pill ${state.activeAccessKey === ak.key ? "active" : ""}" data-action="filter-access" data-key="${window.escapeAttr(ak.key)}">${window.escapeHtml(ak.label)}</button>
    `).join("") + `<span style="display:inline-flex;align-items:center;gap:4px;margin-left:4px;"><button type="button" class="btn" style="padding:4px 10px;font-size:11.5px;" data-action="sync-catalogs">✨ ${en ? "Sync from Schedule" : "日程から自動追加"}</button>${tipHtml}</span>`;

    const defaultArea = Object.keys(areaCounts)[0] || (en ? "Tokyo" : "東京");
    document.getElementById("accessFormBar").innerHTML = `
      <input type="text" id="newAccessArea" class="search-input" value="${window.escapeAttr(defaultArea)}" placeholder="${en ? "Area" : "エリア名"}" style="min-width:160px;">
      <input type="text" id="newAccessPlace" class="search-input" placeholder="${en ? "Metro PDF / Bus / Ferry Name" : "路線図PDF・バス区間名"}" style="min-width:200px;">
      <input type="url" id="newAccessUrl" class="search-input" placeholder="https://..." style="flex:1;">
      <input type="text" id="newAccessNote" class="search-input" placeholder="${en ? "Notes" : "メモ"}" style="min-width:170px;">
      <button type="button" class="btn btn-primary" data-action="add-access-row">${en ? "+ Add Link" : "+ 追加"}</button>
    `;

    document.getElementById("accessTableHead").innerHTML = en ? `
      <tr><th>Area</th><th>Scope / Days</th><th>Route / PDF Name</th><th>Open Official Link</th><th>Notes</th><th>Type</th><th style="width:85px;">Action</th></tr>
    ` : `
      <tr><th>エリア</th><th>区分・対象日</th><th>路線図PDF・区間名</th><th>公式ページを開く</th><th>メモ</th><th>区分</th><th style="width:85px;">操作</th></tr>
    `;

    const revIdx = typeof window.buildReverseLinkIndex === "function" ? window.buildReverseLinkIndex(window.curData()) : { accessDays: {} };
    const list = accessList.filter(a => state.activeAccessKey === "ALL" || a.area === state.activeAccessKey);
    document.getElementById("accessTableBody").innerHTML = list.map(a => {
      const cleanUrl = window.safeUrl(a.url);
      const isPdf = String(a.url || "").toLowerCase().includes(".pdf") || String(a.place || "").toLowerCase().includes("pdf");
      const safeId = window.escapeAttr(a.id);
      const linkedDays = (revIdx.accessDays && revIdx.accessDays[String(a.id)]) || [];
      const dayChips = linkedDays.length > 0
        ? `<div class="rev-day-chips" style="margin-top:3px;">${linkedDays.slice(0, 4).map(dn => `<button type="button" class="rev-day-chip" data-action="open-day-detail" data-day-num="${dn}">D${dn}</button>`).join("")}</div>`
        : "";
      return `
        <tr id="access-row-${safeId}">
          <td><strong>${window.escapeHtml(a.area)}</strong></td>
          <td style="white-space:nowrap;font-size:12px;color:var(--ink-muted);">${window.escapeHtml(a.day)}${dayChips}</td>
          <td><input type="text" class="editable-text" style="font-weight:700;" value="${window.escapeAttr(a.place || "")}" data-id="${safeId}" data-field="place" data-change-action="update-access"></td>
          <td style="white-space:nowrap;">
            ${cleanUrl
              ? `<a href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${isPdf ? "btn-primary" : ""}" style="font-size:12px;${isPdf ? "color:#FFF;" : ""}">${isPdf ? (en ? "📄 Open PDF ↗" : "📄 PDFを開く ↗") : (en ? "🚌 Timetable ↗" : "🚌 時刻表を開く ↗")}</a>`
              : `<span class="no-site-badge">${en ? "No URL" : "URLなし"}</span>`}
          </td>
          <td><input type="text" class="editable-text" style="font-size:12px;color:var(--ink-muted);" value="${window.escapeAttr(a.note || "")}" data-id="${safeId}" data-field="note" data-change-action="update-access"></td>
          <td style="white-space:nowrap;">${isPdf ? `<span class="existing-badge">${en ? "📄 Official PDF" : "📄 公式PDF"}</span>` : `<span class="added-badge">${en ? "🚌 Transit Link" : "🚌 交通案内"}</span>`}</td>
          <td><button type="button" class="btn btn-danger" style="padding:4px 8px;font-size:11.5px;" data-action="delete-access-row" data-id="${safeId}">🗑️</button></td>
        </tr>
      `;
    }).join("");
  };

  // --- TAB 8: SIGHTSEEING GUIDES ---
  window.filterGuideKey = function(key) {
    state.activeGuideKey = key;
    window.renderGuidesTable();
  };

  window.updateGuideField = function(id, field, val) {
    if (!["area", "day", "location", "url", "note"].includes(field)) return;
    const item = (window.curData().guides || []).find(g => g.id === id);
    if (item) item[field] = val;
    if (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText()) {
      const other = (window.isEn() ? state.dataJa : state.dataEn).guides || [];
      const otherItem = other.find(g => g.id === id);
      if (otherItem) otherItem[field] = val;
    }
    window.saveState({ debounce: true });
  };

  window.deleteGuideRow = function(id) {
    window.pushUndoSnapshot("Delete sightseeing guide");
    state.dataEn.guides = (state.dataEn.guides || []).filter(g => g.id !== id);
    state.dataJa.guides = (state.dataJa.guides || []).filter(g => g.id !== id);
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
    state.dataEn.guides.unshift(Object.assign({}, obj));
    state.dataJa.guides.unshift(Object.assign({}, obj));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "📖 Added sightseeing guide!" : "📖 観光ガイドを追加しました！");
  };

  window.renderGuidesTable = function() {
    const en = window.isEn();
    const guidesList = (window.curData().guides) || [];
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
    } else {
      const curMeta = (window.PRESET_CATALOG_META || []).find(p => p.id === preset);
      const pTitle = curMeta ? (en ? curMeta.labelEn : curMeta.labelJa) : (en ? state.customTitleEn : state.customTitleJa);
      masterCard.innerHTML = `
        <h2>📖 ${en ? `Sightseeing Highlights: ${window.escapeHtml(pTitle)}` : `観光ガイド概要：${window.escapeHtml(pTitle)}`}</h2>
        <p class="lead" style="margin-bottom:0;">${en ? `Curated sightseeing guides for this preset (${guidesList.length} total). Edit, add, or remove links anytime.` : `この旅程に合わせた厳選観光ガイド（計${guidesList.length}件）です。自由に追加・編集可能です。`}</p>
      `;
    }

    document.getElementById("guidesTabTitle").textContent = en
      ? `📖 Sightseeing Guides (${guidesList.length})`
      : `📖 エリア別 観光ガイド一覧（全${guidesList.length}件）`;
    document.getElementById("guidesTabLead").textContent = en
      ? "Essential destination guides and walking courses tailored to your itinerary."
      : "各滞在地の公式ガイド・散策コース一覧です。";

    const areaCounts = {};
    guidesList.forEach(g => {
      const ar = String(g.area || "").trim();
      if (ar) areaCounts[ar] = (areaCounts[ar] || 0) + 1;
    });
    if (state.activeGuideKey !== "ALL" && !areaCounts[state.activeGuideKey]) {
      state.activeGuideKey = "ALL";
    }
    const pills = [{ key: "ALL", label: en ? `All Regions (${guidesList.length})` : `全エリア (${guidesList.length})` }];
    Object.entries(areaCounts).forEach(([aName, cnt]) => { pills.push({ key: aName, label: `${aName} (${cnt})` }); });

    const tipHtml = typeof window.buildCatalogDisclaimerIconHtml === "function" ? window.buildCatalogDisclaimerIconHtml(en) : "";
    document.getElementById("guideAreaPills").innerHTML = pills.map(gk => `
      <button type="button" class="pill ${state.activeGuideKey === gk.key ? "active" : ""}" data-action="filter-guide" data-key="${window.escapeAttr(gk.key)}">${window.escapeHtml(gk.label)}</button>
    `).join("") + `<span style="display:inline-flex;align-items:center;gap:4px;margin-left:4px;"><button type="button" class="btn" style="padding:4px 10px;font-size:11.5px;" data-action="sync-catalogs">✨ ${en ? "Sync from Schedule" : "日程から自動追加"}</button>${tipHtml}</span>`;

    const defaultArea = Object.keys(areaCounts)[0] || (en ? "Tokyo" : "東京");
    document.getElementById("guideFormBar").innerHTML = `
      <input type="text" id="newGuideArea" class="search-input" value="${window.escapeAttr(defaultArea)}" placeholder="${en ? "City / Region" : "都市・エリア"}" style="min-width:160px;">
      <input type="text" id="newGuideLocation" class="search-input" placeholder="${en ? "Destination / Guide Title" : "観光地・ガイド名"}" style="min-width:200px;">
      <input type="url" id="newGuideUrl" class="search-input" placeholder="https://..." style="flex:1;">
      <input type="text" id="newGuideNote" class="search-input" placeholder="${en ? "Highlights & notes" : "見どころメモ"}" style="min-width:180px;">
      <button type="button" class="btn btn-primary" data-action="add-guide-row">${en ? "+ Add Guide" : "+ 追加"}</button>
    `;

    document.getElementById("guidesTableHead").innerHTML = en ? `
      <tr><th>Region</th><th>Source / Days</th><th>Destination & Guide</th><th>Open Guide</th><th>Highlights & Walking Notes</th><th style="width:85px;">Action</th></tr>
    ` : `
      <tr><th>エリア</th><th>出典・対象日</th><th>観光地・ガイド名</th><th>ガイドを開く</th><th>見どころ・散策メモ</th><th style="width:85px;">操作</th></tr>
    `;

    const revIdx = typeof window.buildReverseLinkIndex === "function" ? window.buildReverseLinkIndex(window.curData()) : { guideDays: {} };
    const list = guidesList.filter(g => state.activeGuideKey === "ALL" || g.area === state.activeGuideKey);
    document.getElementById("guidesTableBody").innerHTML = list.map(g => {
      const cleanUrl = window.safeUrl(g.url);
      const safeId = window.escapeAttr(g.id);
      const linkedDays = (revIdx.guideDays && revIdx.guideDays[String(g.id)]) || [];
      const dayChips = linkedDays.length > 0
        ? `<div class="rev-day-chips" style="margin-top:3px;">${linkedDays.slice(0, 4).map(dn => `<button type="button" class="rev-day-chip" data-action="open-day-detail" data-day-num="${dn}">D${dn}</button>`).join("")}</div>`
        : "";
      return `
        <tr id="guide-row-${safeId}">
          <td><strong>${window.escapeHtml(g.area)}</strong></td>
          <td style="white-space:nowrap;font-size:12px;color:var(--ink-muted);">${window.escapeHtml(g.day)}${dayChips}</td>
          <td><input type="text" class="editable-text" style="font-weight:700;" value="${window.escapeAttr(g.location || "")}" data-id="${safeId}" data-field="location" data-change-action="update-guide"></td>
          <td style="white-space:nowrap;">${cleanUrl ? `<a href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="font-size:12px;">📖 ${en ? "Open Guide ↗" : "ガイドを開く ↗"}</a>` : `<span class="no-site-badge">No URL</span>`}</td>
          <td><input type="text" class="editable-text" style="font-size:12px;color:var(--ink-muted);" value="${window.escapeAttr(g.note || "")}" data-id="${safeId}" data-field="note" data-change-action="update-guide"></td>
          <td><button type="button" class="btn btn-danger" style="padding:4px 8px;font-size:11.5px;" data-action="delete-guide-row" data-id="${safeId}">🗑️</button></td>
        </tr>
      `;
    }).join("");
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
