// Transit resources and guides share the same editor, validation and undo behavior.
(function() {
  const {by,t,follow}=window.tripTools;
  function resources(tab,prefix,field,filter,uid) {
    const action=prefix.toLowerCase();
    function edit(id,patch) {
      const item=window.curData()[tab].find(x=>String(x.id)===String(id));
      if (!item || !Object.keys(patch).every(k=>[field,"area","day","url","note"].includes(k))) return;
      if (patch.url!==undefined && !window.safeUrl(patch.url)) return window.showToast(t("Enter a valid link.","正しいURLを入力してください。"));
      if (patch[field]==="") return window.showToast(t("Enter a title.","タイトルを入力してください。"));
      window.pushUndoSnapshot("Edit resource");
      const other=(window.isEn()?state.dataJa:state.dataEn)[tab].find(x=>String(x.id)===String(id));
      if (other) {
        for (const [key,val] of Object.entries(patch)) {
          if (other[key]===item[key] || window.shouldMirrorCustomText()) other[key]=val;
        }
      }
      Object.assign(item,patch);
      window.saveState({debounce:true});
      window.renderTabById(tab);
    }
    function add() {
      const read=key=>(by("new"+prefix+key)?.value||"").trim();
      const title=read(field==="place"?"Place":"Location"), url=read("Url");
      if (!title || !window.safeUrl(url)) return window.showToast(t("Enter a title and a valid web address.","タイトルとURLを入力してください。"));
      const item={id:window.makeUid(uid),area:read("Area"),day:read("Day"),[field]:title,url,note:read("Note")};
      window.pushUndoSnapshot("Add resource");
      for (const data of [state.dataEn,state.dataJa]) data[tab].unshift({...item});
      state[filter]="ALL";
      follow(tab,item.id);
      window.saveState();
      window.refreshActiveViews();
      window.showToast(t("Link added","リンクを追加しました"));
    }
    function remove(id) {
      window.pushUndoSnapshot("Delete resource");
      for (const data of [state.dataEn,state.dataJa]) window.removeCatalogEntry(data,tab,id);
      window.saveState();
      window.refreshActiveViews();
      window.showToast(t("Link removed","リンクを削除しました"));
    }
    window.registerDelegatedClick("add-"+action+"-row",add);
    window.registerDelegatedClick("delete-"+action+"-row",el=>remove(el.dataset.id));
    window.registerDelegatedClick("save-"+action,el=>{
      const inputs=el.closest("details").querySelectorAll("[data-field]");
      edit(el.dataset.id,Object.fromEntries(Array.from(inputs,i=>[i.dataset.field,i.value.trim()])));
    });
    return {add,update:(id,key,value)=>edit(id,{[key]:value}),filter:key=>{
      state[filter]=key;
      window.renderTabById(tab);
    }};
  }
  const access=resources("access","Access","place","activeAccessKey","acc");
  const guide=resources("guides","Guide","location","activeGuideKey","gd");
  window.addAccessRow=access.add;
  window.updateAccessField=access.update;
  window.filterAccessKey=access.filter;
  window.filterGuideKey=guide.filter;
  window.renderAccessTable=()=>window.renderLibrary("access");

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

})();
