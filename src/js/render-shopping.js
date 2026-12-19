// Tab 9: Shopping & Souvenir List Renderer & Actions

(function() {
  function valid(field,value) {
    if (field==="name" && !value) {
      window.showToast(t("Please enter an item name","商品名を入力してください"));
      return false;
    }
    if (field==="url" && value && !window.safeUrl(value)) {
      window.showToast(t("Enter an http or https product URL.","http または https の商品URLを入力してください。"));
      return false;
    }
    return true;
  }
  window.toggleTaxFreeShopping = function(checked) {
    window.pushUndoSnapshot("Change tax estimate");
    state.taxFreeEnabled = !!checked;
    window.saveState();
    refreshTotals();
  };

  window.addShoppingItem = function() {
    const en = window.isEn();
    if (!Array.isArray(state.shoppingList)) state.shoppingList = [];
    const name = (document.getElementById("newShopName")?.value || "").trim();
    const url = (document.getElementById("newShopUrl")?.value || "").trim();
    const store = (document.getElementById("newShopStore")?.value || "").trim();
    const price = Math.round(Math.max(0, parseFloat(document.getElementById("newShopPrice")?.value || "0") || 0));
    const qty = Math.max(1, parseInt(document.getElementById("newShopQty")?.value || "1", 10) || 1);

    if (!valid("name",name) || !valid("url",url)) return;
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
    const value = field === "price" ? Math.round(Math.max(0, +val || 0))
      : field === "qty" ? Math.max(1,parseInt(val,10) || 1)
      : field === "bought" ? !!val : String(val).trim();
    if (!valid(field,value) || value === item[field]) return item;
    window.pushUndoSnapshot("Edit shopping item");
    item[field]=value;
    window.saveState({ debounce:true });
    refreshTotals();
    return item;
  };

  window.deleteShoppingItem = function(id) {
    window.pushUndoSnapshot("Delete shopping item");
    state.shoppingList = (state.shoppingList || []).filter(x => String(x.id) !== String(id));
    window.saveState();
    window.refreshActiveViews();
    window.showToast(window.isEn() ? "🗑️ Deleted item from Shopping List" : "🗑️ 買い物リストから削除しました");
  };

  window.registerDelegatedClick("add-shopping-item", () => window.addShoppingItem());
  window.registerDelegatedClick("delete-shopping-item", el => window.deleteShoppingItem(el.dataset.id));
  window.registerDelegatedClick("start-shopping", el => {
    by("shoppingHead").querySelector(".tool-add").open=true;
    const input=by("newShopName");
    if (el.dataset.idea && !input.value) input.value=el.dataset.idea;
    input.focus();
  });
  window.registerDelegatedChange("shop-tax",el=>window.toggleTaxFreeShopping(el.checked));
  window.registerDelegatedChange("update-shopping-item", el => {
    const {field,id} = el.dataset;
    const item=window.updateShoppingItem(id,field,field==="bought"?el.checked:el.value);
    if (!item) return;
    if (field!=="bought") el.value=item[field];
    const row=el.closest(".shop-item");
    if (field==="bought" && view("shopping").filter!=="all") {
      const next=row.nextElementSibling || row.previousElementSibling;
      row.remove();
      if (!by("shoppingView").querySelector(".shop-item")) next.insertAdjacentHTML("afterend",emptyState());
      (next.querySelector("input") || next.querySelector("[aria-pressed=true]"))?.focus();
      return;
    }
    row.classList.toggle("bought",item.bought);
    row.querySelector("summary").innerHTML=itemSummary(item);
    row.querySelector("[type=checkbox]").setAttribute("aria-label",item.name);
    row.querySelector(".shop-fx").textContent=window.fmtSgd(subtotal(item));
    if (field==="url") row.querySelector(".shop-link").innerHTML=productLink(item);
  });

  const {t,by,attr,esc,view,head,icon,chips,line,link} = window.tripTools;
  const yen=window.fmtJpy;
  const productLink=item=>link(item.url,t("Product page","商品ページ"));
  function fields(item) {
    const input=(field,label,key,type="text")=>`<label>${label}<input type="${type}" ${item?
      `data-change-action="update-shopping-item" data-id="${attr(item.id)}" data-field="${field}"`:`id="newShop${key}"`}
      value="${attr(item?.[field]??(field==="qty"?1:""))}" ${type==="number"?`min="${field==="qty"?1:0}" step="1"`:""}></label>`;
    return input("name",t("Item","商品"),"Name")+input("store",t("Store or area","店舗・エリア"),"Store")+
      input("url",t("Product URL","商品URL"),"Url","url")+input("price",t("Price (¥)","単価（円）"),"Price","number")+
      input("qty",t("Quantity","数量"),"Qty","number")+(item?
      `<span class="shop-link">${productLink(item)}</span><button class="text-btn" data-action="delete-shopping-item" data-id="${attr(item.id)}">${icon("trash")} ${t("Remove","削除")}</button>`:
      `<button class="btn btn-primary" id="btnAddShoppingItem" data-action="add-shopping-item">${t("Add item","追加")}</button>`);
  }
  const subtotal=x=>Math.round(x.price)*x.qty;
  function itemSummary(x) {
    return `<span class="tool-subject"><b>${esc(x.name)}</b><small>${esc(x.store)}</small></span>
      <span class="tool-tail"><b>${yen(subtotal(x))}</b><small>${x.qty} × ${yen(x.price)}</small></span>${icon("edit")}`;
  }
  function itemRow(x) {
    return `<div class="shop-item ${x.bought?"bought":""}">
      <input type="checkbox" aria-label="${attr(x.name)}" data-change-action="update-shopping-item" data-field="bought" data-id="${attr(x.id)}" ${x.bought?"checked":""}>
      <details><summary class="tool-row">${itemSummary(x)}</summary>
        <div class="tool-form">${fields(x)}<b class="shop-fx">${window.fmtSgd(subtotal(x))}</b></div></details></div>`;
  }
  function emptyState() {
    if (state.shoppingList.length) return `<p class="tool-empty">${t("No items match this filter.","この条件に該当する商品はありません。")}</p>`;
    const ideas = [t("Matcha","抹茶"),t("Skincare","スキンケア"),t("Ekiben","駅弁"),t("Local crafts","工芸品")];
    return `<div class="tool-empty"><h3>${t("What would you like to bring home?","お土産に何を買いますか？")}</h3>
      <p>${t("Start with an idea or add your own item.","候補を選ぶか、商品を追加しましょう。")}</p>
      <div class="tool-links">${ideas.map(idea=>`<button class="day-tag" data-action="start-shopping" data-idea="${attr(idea)}">${idea}</button>`).join("")}
      <button class="text-btn" data-action="start-shopping">${icon("plus")} ${t("Add item","追加")}</button></div></div>`;
  }
  function receipt(b,paid) {
    return `
        <div class="tool-bar"><small>${t("Shopping estimate","買い物の見積り")}</small>${icon("bag")}</div>
        <div class="tool-big">${yen(b.shoppingNet)}</div><p>${window.fmtSgd(b.shoppingNet)}</p>
        <div class="tool-note">${line(t("Bought","購入済"),yen(paid))}${line(t("Still to buy","未購入"),yen(b.shoppingGross-paid))}</div>
        ${line(`<label><input id="chkTaxFreeToggle" type="checkbox" data-change-action="shop-tax" ${state.taxFreeEnabled?"checked":""}> ${t("Estimate tax savings","免税額の目安")}</label>`, "−"+yen(b.taxFreeDiscount),"tool-sum")}
        <p>${t("The budget includes every item. This estimate assumes 10% tax is included on purchases totalling ¥5,000 or more.","全商品を予算に含みます。免税の目安は合計5,000円以上、税込10%を想定。")}</p>
        <button class="btn tool-wide" data-action="switch-tab" data-tab="budget">${t("View budget","予算")} ${icon("right")}</button>
      `;
  }
  function totals() {
    const items=state.shoppingList, bought=items.filter(x=>x.bought);
    return {
      count:t(bought.length+" of "+items.length+" items bought",items.length+"件中 "+bought.length+"件を購入"),
      html:receipt(window.computeBudgetSummary(),bought.reduce((a,x)=>a+subtotal(x),0))
    };
  }
  function refreshTotals() {
    window.refreshAfterEdit("financial",true);
    const panel=by("shoppingView").querySelector?.(".receipt");
    if (!panel) return;
    const info=totals(), restore=document.activeElement===by("chkTaxFreeToggle");
    by("shoppingHead").querySelector("p").textContent=info.count;
    panel.innerHTML=info.html;
    if (restore) by("chkTaxFreeToggle").focus({preventScroll:true});
  }
  window.renderShoppingTab = function() {
    const info=totals(), v=view("shopping");
    head("shopping",info.count,`<details class="tool-add"><summary class="btn btn-primary">${icon("plus")} ${t("Add item","追加")}</summary><div class="tool-form" id="shoppingFormBar">${fields()}</div></details>`);
    const rows=state.shoppingList.filter(x=>v.filter==="all"||!!x.bought===(v.filter==="done")).map(itemRow).join("");
    by("shoppingView").innerHTML=`<div class="tool-pair shopping-pair"><div>
      ${chips("shopping",[["all",t("All items","すべて")],["need",t("To buy","未購入")],["done",t("Bought","購入済")]])}
      ${rows || emptyState()}</div>
      <div class="tool-panel tool-inner receipt">${info.html}</div></div>`;
  };
})();
