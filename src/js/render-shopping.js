// Tab 9: Shopping & Souvenir List Renderer & Actions

(function() {
  window.toggleTaxFreeShopping = function(checked) {
    state.taxFreeEnabled = !!checked;
    window.saveState();
    window.refreshActiveViews();
  };

  window.addShoppingItem = function() {
    const en = window.isEn();
    if (!Array.isArray(state.shoppingList)) state.shoppingList = [];
    const name = (document.getElementById("newShopName")?.value || "").trim();
    const url = (document.getElementById("newShopUrl")?.value || "").trim();
    const store = (document.getElementById("newShopStore")?.value || "").trim();
    const price = Math.round(Math.max(0, parseFloat(document.getElementById("newShopPrice")?.value || "0") || 0));
    const qty = Math.max(1, parseInt(document.getElementById("newShopQty")?.value || "1", 10) || 1);

    if (!name) {
      window.showToast(en ? "Please enter an item name" : "商品名を入力してください");
      return;
    }
    window.pushUndoSnapshot("Add shopping item");
    const newShopId = typeof window.makeUid === "function" ? window.makeUid("shop") : ("shop_" + Date.now());
    state.shoppingList.push({ id: newShopId, name, url, store, price, qty, bought: false });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? `🛍️ Added "${name}" to Shopping List` : `🛍️ 「${name}」を買い物リストに追加しました`);
  };

  window.updateShoppingItem = function(id, field, val) {
    if (!["name", "store", "url", "price", "qty", "bought"].includes(field)) return;
    const item = (state.shoppingList || []).find(x => x.id === id);
    if (!item) return;
    if (field === "price") item.price = Math.round(Math.max(0, parseFloat(val) || 0));
    else if (field === "qty") item.qty = Math.max(1, parseInt(val, 10) || 1);
    else if (field === "bought") item.bought = !!val;
    else item[field] = val;
    window.saveState({ debounce: true });
    window.refreshActiveViews();
  };

  window.deleteShoppingItem = function(id) {
    window.pushUndoSnapshot("Delete shopping item");
    state.shoppingList = (state.shoppingList || []).filter(x => x.id !== id);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Deleted item from Shopping List" : "🗑️ 買い物リストから削除しました");
  };

  if (typeof window.registerDelegatedClick === "function") {
    window.registerDelegatedClick("add-shopping-item", () => window.addShoppingItem());
    window.registerDelegatedClick("delete-shopping-item", el => window.deleteShoppingItem(el.dataset.id));
  }
  if (typeof window.registerDelegatedChange === "function") {
    window.registerDelegatedChange("update-shopping-item", el => {
      const val = el.dataset.field === "bought" ? el.checked : el.value;
      window.updateShoppingItem(el.dataset.id, el.dataset.field, val);
    });
  }

  window.renderShoppingTab = function() {
    const en = window.isEn();
    if (!Array.isArray(state.shoppingList)) state.shoppingList = [];
    const items = state.shoppingList;
    const b = window.computeBudgetSummary();
    const totalQty = items.reduce((s, x) => s + Math.max(1, parseInt(x.qty, 10) || 1), 0);
    const cCode = state.currencyCode || "SGD";

    document.getElementById("shoppingTabTitle").textContent = en ? "🛍️ Japan Shopping & Souvenir List" : "🛍️ 買い物＆お土産リスト";
    document.getElementById("lblTaxFreeToggle").textContent = en ? "🇯🇵 Est. 10% Tax-Free (≥¥5,000)" : "🇯🇵 観光客免税 10%適用目安 (¥5,000以上)";
    const chkTf = document.getElementById("chkTaxFreeToggle");
    if (chkTf) chkTf.checked = !!state.taxFreeEnabled;

    document.getElementById("shoppingTotalHeaderBadge").textContent = en
      ? `Net Total: ${window.fmtJpy(b.shoppingNet)} (${window.fmtSgd(b.shoppingNet)})`
      : `実質合計：${window.fmtJpy(b.shoppingNet)} (${window.fmtSgd(b.shoppingNet)})`;

    document.getElementById("shoppingTabLead").textContent = en
      ? "Track souvenirs, cosmetics, electronics, or snacks to buy in Japan. Items automatically flow into Tab 4's Final Grand Total (toggle Tax-Free above if shopping ≥¥5,000 at tax-free counters)."
      : "日本で購入したいお土産・コスメ・家電・お菓子を管理できます。合計額はタブ4の最終総合計に自動反映されます（¥5,000以上で免税チェック可）。";

    document.getElementById("shoppingFormBar").innerHTML = `
      <input type="text" id="newShopName" class="search-input" placeholder="${en ? "Item Name (e.g., Shiseido, Matcha, Royce)" : "商品名（例：ロイズ生チョコ、資生堂、抹茶菓子）"}" style="min-width:190px;flex:1;">
      <input type="text" id="newShopStore" class="search-input" placeholder="${en ? "Store / Area (e.g., Ginza / Donki)" : "購入店舗・エリア（例：銀座・ドンキ）"}" style="min-width:150px;">
      <input type="url" id="newShopUrl" class="search-input" placeholder="${en ? "Product URL (https://...)" : "商品URL (https://...)"}" style="min-width:170px;flex:1;">
      <input type="number" id="newShopPrice" class="editable-num" placeholder="${en ? "Price (¥)" : "単価 (¥)"}" min="0" step="100" style="width:95px;">
      <input type="number" id="newShopQty" class="editable-num" value="1" min="1" max="999" style="width:65px;">
      <button type="button" class="btn btn-primary" id="btnAddShoppingItem" data-action="add-shopping-item">${en ? "+ Add Item" : "+ アイテム追加"}</button>
    `;

    document.getElementById("shoppingTableHead").innerHTML = en ? `
      <tr>
        <th>Bought</th><th>Item Name</th><th>Store / Area</th><th>Link</th>
        <th class="num-col">Unit (¥)</th><th class="num-col">Qty</th>
        <th class="num-col">Subtotal (¥)</th><th class="num-col">Subtotal (${window.escapeHtml(cCode)})</th><th style="width:70px;">Del</th>
      </tr>
    ` : `
      <tr>
        <th>購入済</th><th>商品名</th><th>購入場所</th><th>リンク</th>
        <th class="num-col">単価 (¥)</th><th class="num-col">数量</th>
        <th class="num-col">小計 (¥)</th><th class="num-col">小計 (${window.escapeHtml(cCode)})</th><th style="width:70px;">削除</th>
      </tr>
    `;

    const tbody = document.getElementById("shoppingTableBody");
    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:20px;color:var(--ink-muted);font-weight:700;">${en ? "No shopping items added yet." : "買い物アイテムはまだありません。"}</td></tr>`;
    } else {
      tbody.innerHTML = items.map(it => {
        const p = Math.max(0, Number(it.price) || 0);
        const q = Math.max(1, parseInt(it.qty, 10) || 1);
        const sub = p * q;
        const cleanUrl = window.safeUrl(it.url);
        const safeId = window.escapeAttr(it.id);
        return `
          <tr style="${it.bought ? "opacity:0.65;" : ""}">
            <td style="text-align:center;"><input type="checkbox" ${it.bought ? "checked" : ""} data-id="${safeId}" data-field="bought" data-change-action="update-shopping-item"></td>
            <td><input type="text" class="editable-text" style="font-weight:700;${it.bought ? "text-decoration:line-through;" : ""}" value="${window.escapeAttr(it.name || "")}" data-id="${safeId}" data-field="name" data-change-action="update-shopping-item"></td>
            <td><input type="text" class="editable-text" style="font-size:12px;" value="${window.escapeAttr(it.store || "")}" placeholder="${en ? "Store..." : "店舗..."}" data-id="${safeId}" data-field="store" data-change-action="update-shopping-item"></td>
            <td>${cleanUrl ? `<a href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="font-size:11.5px;">🔗 ${en ? "Open ↗" : "開く ↗"}</a>` : `<span class="no-site-badge">—</span>`}</td>
            <td class="num-col"><input type="number" class="editable-num" value="${p}" min="0" step="100" data-id="${safeId}" data-field="price" data-change-action="update-shopping-item"></td>
            <td class="num-col"><input type="number" class="editable-num" style="width:62px;" value="${q}" min="1" max="999" data-id="${safeId}" data-field="qty" data-change-action="update-shopping-item"></td>
            <td class="num-col"><strong>${window.fmtJpy(sub)}</strong></td>
            <td class="num-col" style="color:var(--ink-muted);">${window.fmtSgd(sub)}</td>
            <td><button type="button" class="btn btn-danger" style="padding:3px 7px;font-size:11px;" data-action="delete-shopping-item" data-id="${safeId}">🗑️</button></td>
          </tr>
        `;
      }).join("");
    }

    const tfRow = b.taxFreeDiscount > 0 ? `
      <tr style="background:var(--forest-soft);color:var(--forest);font-weight:800;">
        <td colspan="6">🇯🇵 ${en ? "Estimated Japan Tax-Free Savings (~9.1% off gross ≥¥5,000)" : "免税割引見込（税込¥5,000以上対象・約9.1%OFF）"}</td>
        <td class="num-col">−${window.fmtJpy(b.taxFreeDiscount)}</td>
        <td class="num-col">−${window.fmtSgd(b.taxFreeDiscount)}</td>
        <td></td>
      </tr>
    ` : "";

    document.getElementById("shoppingTableFoot").innerHTML = `
      <tr style="background:var(--surface-alt);font-weight:800;">
        <td colspan="5">${en ? `Gross Shopping Total (${items.length} items)` : `買い物小計（${items.length}品目）`}</td>
        <td class="num-col">${totalQty}</td>
        <td class="num-col">${window.fmtJpy(b.shoppingGross)}</td>
        <td class="num-col">${window.fmtSgd(b.shoppingGross)}</td>
        <td></td>
      </tr>
      ${tfRow}
      <tr style="background:var(--accent-soft);font-weight:800;">
        <td colspan="6">🛍️ ${en ? "Net Shopping Total (Synced to Tab 4)" : "実質買い物合計（タブ4へ自動連動）"}</td>
        <td class="num-col" style="color:var(--accent);">${window.fmtJpy(b.shoppingNet)}</td>
        <td class="num-col" style="color:var(--accent);">${window.fmtSgd(b.shoppingNet)}</td>
        <td></td>
      </tr>
    `;
  };
})();
