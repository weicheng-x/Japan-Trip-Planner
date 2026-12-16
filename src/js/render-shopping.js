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
    window.tripTools.view("shopping").filter = "all";
    state.shoppingList.push({ id: newShopId, name, url, store, price, qty, bought: false });
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? `Added "${name}" to Shopping List` : `「${name}」を買い物リストに追加しました`);
  };

  window.updateShoppingItem = function(id, field, val) {
    if (!["name", "store", "url", "price", "qty", "bought"].includes(field)) return;
    const item = (state.shoppingList || []).find(x => String(x.id) === String(id));
    if (!item) return;
    window.tripTools.view("shopping").editing = field==="bought"?"":String(id);
    window.pushUndoSnapshot("Edit shopping item");
    if (field === "price") item.price = Math.round(Math.max(0, parseFloat(val) || 0));
    else if (field === "qty") item.qty = Math.max(1, parseInt(val, 10) || 1);
    else if (field === "bought") item.bought = !!val;
    else item[field] = val;
    window.saveState({ debounce: true });
    window.refreshActiveViews();
  };

  window.deleteShoppingItem = function(id) {
    window.pushUndoSnapshot("Delete shopping item");
    state.shoppingList = (state.shoppingList || []).filter(x => String(x.id) !== String(id));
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

  const {t,by,attr,esc,view,head,icon,chips,line,link} = window.tripTools;
  const yen=window.fmtJpy;
  function fields(item) {
    const input=(field,label,key,type="text")=>`<label>${label}<input type="${type}" ${item?
      `data-change-action="update-shopping-item" data-id="${attr(item.id)}" data-field="${field}"`:`id="newShop${key}"`}
      value="${attr(item?.[field]??(field==="qty"?1:""))}" ${type==="number"?`min="${field==="qty"?1:0}" step="1"`:""}></label>`;
    return input("name",t("Item","商品"),"Name")+input("store",t("Store or area","店舗・エリア"),"Store")+
      input("url",t("Product URL","商品URL"),"Url","url")+input("price",t("Price (¥)","単価（円）"),"Price","number")+
      input("qty",t("Quantity","数量"),"Qty","number")+(item?
      `${link(item.url,t("Product page","商品ページ"))}<button class="text-btn" data-action="delete-shopping-item" data-id="${attr(item.id)}">${icon("trash")} ${t("Remove","削除")}</button>`:
      `<button class="btn btn-primary" id="btnAddShoppingItem" data-action="add-shopping-item">${t("Add item","追加")}</button>`);
  }
  const subtotal=x=>Math.round(x.price)*x.qty;
  function itemRow(x) {
    return `<div class="shop-item ${x.bought?"bought":""}">
      <input type="checkbox" aria-label="${attr(x.name)}" data-change-action="update-shopping-item" data-field="bought" data-id="${attr(x.id)}" ${x.bought?"checked":""}>
      <details ${view("shopping").editing===String(x.id)?"open":""}><summary class="tool-row">
        <span class="tool-subject"><b>${esc(x.name)}</b><small>${esc(x.store)}</small></span>
        <span class="tool-tail"><b>${yen(subtotal(x))}</b><small>${x.qty} × ${yen(x.price)}</small></span>${icon("edit")}</summary>
        <div class="tool-form">${fields(x)}<b>${window.fmtSgd(subtotal(x))}</b></div></details></div>`;
  }
  window.renderShoppingTab = function() {
    const items=state.shoppingList || [], bought=items.filter(x=>x.bought);
    const b=window.computeBudgetSummary(),paid=bought.reduce((a,x)=>a+subtotal(x),0);
    const v=view("shopping");
    head("shopping",t(bought.length+" of "+items.length+" items bought",items.length+"件中 "+bought.length+"件を購入"),
      `<details class="tool-add"><summary class="btn btn-primary">${icon("plus")} ${t("Add item","追加")}</summary><div class="tool-form" id="shoppingFormBar">${fields()}</div></details>`);
    const rows=items.filter(x=>v.filter==="all"||!!x.bought===(v.filter==="done")).map(itemRow).join("");
    by("shoppingView").innerHTML=`<div class="tool-pair shopping-pair"><div>
      ${chips("shopping",[["all",t("All items","すべて")],["need",t("To buy","未購入")],["done",t("Bought","購入済")]])}
      ${rows || `<p class="tool-empty">${t("No items here yet.","商品がありません。")}</p>`}</div>
      <div class="tool-panel tool-inner receipt">
        <div class="tool-bar"><small>${t("Shopping estimate","買い物の見積り")}</small>${icon("bag")}</div>
        <div class="tool-big">${yen(b.shoppingNet)}</div><p>${window.fmtSgd(b.shoppingNet)}</p>
        <div class="tool-note">${line(t("Bought","購入済"),yen(paid))}${line(t("Still to buy","未購入"),yen(b.shoppingGross-paid))}</div>
        ${line(`<label><input id="chkTaxFreeToggle" type="checkbox" onchange="toggleTaxFreeShopping(this.checked)" ${state.taxFreeEnabled?"checked":""}> ${t("Estimate tax savings","免税額の目安")}</label>`, "−"+yen(b.taxFreeDiscount),"tool-sum")}
        <p>${t("The budget includes every item. This estimate assumes 10% tax is included on purchases totalling ¥5,000 or more.","全商品を予算に含みます。免税の目安は合計5,000円以上、税込10%を想定。")}</p>
        <button class="btn tool-wide" data-action="switch-tab" data-tab="budget">${t("View budget","予算")} ${icon("right")}</button>
      </div></div>`;
  };
})();
