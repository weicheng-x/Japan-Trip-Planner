// Stays are derived from nights. Applying a quoted total is an explicit edit to those nights.
window.applyStayTotal = function(stayKey, total) {
  const stay = window.getDerivedHotelStays(window.curData()).find(h => h.stayKey === stayKey);
  if (!stay || String(total ?? "").trim() === "") return false;
  const rates = window.splitStayTotal(total, stay.nights);
  if (!rates.length) return false;
  window.pushUndoSnapshot("Allocate hotel total");
  stay.dayNums.forEach((n, i) => {
    for (const dataset of [state.dataEn, state.dataJa]) Object.assign(dataset.days[n - 1], {stay:rates[i], _hotelManual:true});
  });
  window.saveState();
  window.refreshActiveViews();
  window.showToast(window.isEn() ? "Nightly rates updated" : "宿泊費を各日に配分しました");
  return true;
};

window.updateHotelMetaField = function(hotelKey, field, val) {
  const key = typeof window.normalizeHotelKey === "function" ? window.normalizeHotelKey(hotelKey) : String(hotelKey || "").trim().toLowerCase();
  if (!key || !["url", "access", "highlights"].includes(field)) return;
  const cleanVal = String(val == null ? "" : val).trim();
  if (field==="url" && cleanVal && !window.safeUrl(cleanVal)) {
    window.showToast(window.isEn()?"Enter a valid hotel website.":"正しい宿泊施設のURLを入力してください。");
    return;
  }
  window.pushUndoSnapshot("Edit hotel details");
  const mirror = field === "url" || (typeof window.shouldMirrorCustomText === "function" && window.shouldMirrorCustomText());
  const targets = mirror ? [state.dataEn, state.dataJa] : [window.curData()];

  targets.forEach(ds => {
    if (!ds || typeof ds !== "object") return;
    if (!ds.hotelMeta || typeof ds.hotelMeta !== "object") ds.hotelMeta = {};
    if (!Object.hasOwn(ds.hotelMeta,key)) Object.defineProperty(ds.hotelMeta,key,{ value:{url:"",access:"",highlights:""}, writable:true,enumerable:true,configurable:true });
    ds.hotelMeta[key][field] = cleanVal;
    if (field === "url" && Array.isArray(ds.days)) {
      ds.days.forEach(d => {
        if (d && window.normalizeHotelKey(d.hotel) === key) {
          d.hotelUrl = cleanVal;
        }
      });
    }
  });
  window.saveState({ debounce: true });
  window.refreshAfterEdit("slots", true);
  return true;
};

window.updateStayBookingNote = function(stayKey, val) {
  const key = String(stayKey || "").trim();
  if (!key) return;
  const cleanVal = String(val == null ? "" : val).trim();
  const stay = window.getDerivedHotelStays(window.curData()).find(st => st.stayKey === key);
  if (!stay) return;
  window.pushUndoSnapshot("Edit booking note");
  for (const n of stay.dayNums) {
    for (const ds of [state.dataEn, state.dataJa]) {
      const d = ds.days[n - 1];
      if (!d) continue;
      if (cleanVal) d.bookingRef = cleanVal;
      else delete d.bookingRef;
    }
  }
  window.indexNightBookings(state.dataEn, state.dataJa);
  window.saveState({ debounce: true });
};

(function() {
  const { t, by, view, head, chips, pair, attr, esc, icon, date, link, line, dayLinks } = window.tripTools;
  const yen = window.fmtJpy;
  const nights = n => t(n + (n === 1 ? " night" : " nights"), n+"泊");
  const label = h => window.formatRegionLabel(h.region,window.isEn()) || t("Japan","日本");
  const noteLabel = () => t("Booking note (optional)","予約メモ（任意）");
  const quoteLabel = mult => mult > 1 ? t("Total per person","1人あたりの合計") : t("Total","合計");
  function record(h,v,mult) {
    const n = h.dayNums[0];
    const note = t("Booking note saved","予約メモあり");
    const checkIn = window.parseDateLocal(h.checkIn);
    const badge = checkIn ? `<small>${date(h.checkIn,n,{month:"short"})}</small>${checkIn.getDate()}` : "D"+n;
    return `<button class="tool-row ${String(h.stayIndex)===v.selected?"picked":""}" id="hotel-card-${h.stayIndex}" data-action="tool-select" data-id="${h.stayIndex}">
      <span class="tool-date">${badge}</span>
      <span class="tool-subject"><b>${esc(label(h))}
        <span class="stay-note" role="img" aria-label="${note}" title="${note}" ${h.bookingNote?"":"hidden"}>${icon("note")}</span></b>
      <small>${h.occurrenceNum>1?t("Return · ","再訪 · "):""}${esc(h.name)}</small></span>
      <span class="tool-tail"><b>${yen(h.totalJpy*mult)}</b><small>${nights(h.nights)}</small></span>${icon("right")}</button>`;
  }
  function staySummary(h,ds,mult) {
    const total = h.totalJpy * mult;
    const n = h.dayNums[0];
    const dates = [[t("Check-in","チェックイン"),h.checkIn,n],[t("Check-out","チェックアウト"),h.checkOut,n+h.nights]];
    return `<div class="tool-bar"><small>${esc(label(h))}</small><button class="text-btn" data-action="edit-stay">${icon("edit")} ${t("Edit","編集")}</button></div>
      <h2>${esc(h.name)}</h2>
      <div class="tool-links">${link(window.buildGoogleMapsSearchUrl(h.name,h.region),t("Map","地図"))}${link(h.url,t("Hotel website","公式サイト"))}</div>
      <div class="tool-dates">${dates.map(([title,iso,day])=>`<div><small>${title}</small>${date(iso,day,{day:"numeric",month:"short",weekday:"short"})}</div>`).join(icon("right"))}</div>
      ${line(noteLabel(),`<button class="text-btn" data-action="edit-stay">${esc(h.bookingNote || t("Add note","メモを追加"))}</button>`)}
      ${line(nights(h.nights)+" · "+t("Avg ","平均 ")+yen(Math.round(total/h.nights)),yen(total))}
      <div class="tool-links">${ds.days.length>1?`<button class="day-tag" data-action="copy-days" data-stay="1" data-index="${n-1}">${t("Copy first night","初日をコピー")}</button>`:""}${dayLinks(h.dayNums)}<button class="day-tag" data-action="jump-budget-day" data-day-num="${n}">${t("Budget","予算")}</button></div>
      ${h.highlights ? `<div class="tool-note"><b>${t("Notes","メモ")}</b><p>${esc(h.highlights)}</p></div>` : ""}
      ${h.access ? `<div class="tool-note"><b>${icon("train")} ${t("Getting there","アクセス")}</b><p>${esc(h.access)}</p></div>` : ""}`;
  }
  function details(h,ds,expanded,mult) {
    const n = h.dayNums[0], key = attr(h.stayKey);
    const fields = [["access",t("Getting there","アクセス")],["highlights",t("Notes","メモ")],["url",t("Hotel website","公式サイト")]];
    return `${window.tripLandscape(label(h))}<div class="tool-inner">
      <div class="stay-summary">${staySummary(h,ds,mult)}</div>
      <details class="stay-editor" data-key="${key}" ontoggle="if(!this.open && this.dataset.edited) renderHotelsTab()" ${expanded?"open":""}><summary>${t("Booking & nightly rates","予約情報と宿泊費")}</summary>
      <div class="stay-quote"><label>${quoteLabel(mult)} (¥)<input type="number" min="0" required step="1" value="${h.totalJpy}"></label>
        <button class="btn" data-action="split-stay" data-stay="${key}">${t("Split","分配")}</button></div>
      <div class="night-prices">${h.dayNums.map(day=>`<button class="day-tag" data-action="jump-budget-day" data-day-num="${day}" title="${t("Group cost","グループ合計")}">${t("Day "+day,day+"日目")} · ${yen(ds.days[day-1].stay*mult)}</button>`).join("")}</div>
      <label>${noteLabel()}<input data-change-action="stay-booking" data-skey="${key}" placeholder="${t("Confirmation number or reminder for this stay","この宿泊の予約番号や覚え書き")}" value="${attr(h.bookingNote)}"></label>
      ${fields.map(([field,title])=>`<label>${title}<input value="${attr(h[field])}" data-hkey="${attr(h.hotelKey)}" data-field="${field}" data-change-action="hotel-meta"></label>`).join("")}
      <button class="btn btn-primary" data-action="finish-stay">${t("Done","完了")}</button>
      <button class="text-btn" data-action="open-day-detail" data-day-num="${n}">${t("Edit hotel in itinerary","日程でホテルを編集")} ${icon("right")}</button></details>
      </div>`;
  }
  function addStay(days,first,mult) {
    if (days.length<2) return "";
    const select = (start) => days.map((d,i)=>i<(start?0:1)||i>=days.length-(start?1:0)?"":`<option value="${i}" ${i===first+(start?0:1)?"selected":""}>D${i+1} · ${date(d.date,i+1)}</option>`).join("");
    return `<details class="tool-add"><summary class="text-btn">${icon("plus")} ${t("Add stay","宿泊追加")}</summary>
      <div class="tool-form" id="stayForm"><label>${t("Hotel","ホテル")}<input name="hotel" required></label>
      <label>${quoteLabel(mult)} (¥)<input name="cost" type="number" value="0" min="0" required></label>
      <label>${t("Check-in","到着")}<select name="from">${select(true)}</select></label>
      <label>${t("Check-out","出発")}<select name="to">${select(false)}</select></label>
      <button class="btn btn-primary" data-action="assign-stay">${t("Assign nights","宿泊日を設定")}</button></div></details>`;
  }
  window.registerDelegatedClick("assign-stay",()=>{
    const get = key=>by("stayForm").querySelector('[name="'+key+'"]');
    const hotel=get("hotel").value.trim(), from=+get("from").value, to=+get("to").value;
    const rates=window.splitStayTotal(get("cost").value,to-from);
    if (!hotel || !rates.length || !get("cost").reportValidity()) return window.showToast(t("Enter a hotel, total and a later check-out.","ホテル、料金、正しい日程を入力してください。"));
    const assign=()=>{
      window.pushUndoSnapshot("Assign nights");
      for (const ds of [state.dataEn,state.dataJa]) rates.forEach((stay,i)=>{
        const d=ds.days[from+i];
        Object.assign(d,{stay,hotel,hotelUrl:"",_hotelManual:true});
        delete d.bookingRef;
      });
      window.indexNightBookings(state.dataEn,state.dataJa);
      const h=window.getDerivedHotelStays(window.curData()).find(x=>x.dayNums.includes(from+1));
      window.tripTools.follow("hotels",h?.stayIndex);
      window.saveState();
      window.refreshActiveViews();
    };
    if (state.dataEn.days.slice(from,to).some(d=>d.hotel||d.stay||d.bookingRef))
      window.showConfirmModal(t("Replace these nights?","宿泊を変更しますか？"),t("This replaces the hotel, rates and booking notes for the selected nights.","選択した宿泊日のホテル、金額、予約メモを置き換えます。"),assign);
    else assign();
  });
  window.registerDelegatedClick("edit-stay",()=>{
    const el = by("hotelGrid").querySelector(".stay-editor");
    el.open = true;
    el.querySelector("[data-change-action=stay-booking]").focus();
  });
  window.registerDelegatedClick("split-stay",el=>{
    const input=el.closest(".stay-quote").querySelector("input");
    if (input.reportValidity()) window.applyStayTotal(el.dataset.stay,input.value);
  });
  // Keep the live form in place while tabbing. Re-filter the list only on close.
  function refreshSummary(input) {
    const form = input.closest(".stay-editor"), ds = window.curData();
    const h = window.getDerivedHotelStays(ds).find(stay=>stay.stayKey===form.dataset.key);
    if (!h) return;
    form.dataset.edited="1";
    form.previousElementSibling.innerHTML=staySummary(h,ds,window.computeBudgetSummary().stayMult);
    const badge=by("hotel-card-"+h.stayIndex)?.querySelector(".stay-note");
    if (badge) badge.hidden=!h.bookingNote;
  }
  window.registerDelegatedClick("finish-stay",el=>{
    const form=el.closest(".stay-editor");
    form.open=false;
    form.querySelector("summary").focus();
  });
  window.registerDelegatedChange("stay-booking",el=>{
    window.updateStayBookingNote(el.dataset.skey,el.value);
    refreshSummary(el);
  });
  window.registerDelegatedChange("hotel-meta",el=>{
    if (window.updateHotelMetaField(el.dataset.hkey,el.dataset.field,el.value)) {
      el.defaultValue=el.value;
      refreshSummary(el);
    } else el.value=el.defaultValue;
  });

  window.renderHotelsTab = function() {
    const ds = window.curData(), stays = window.getDerivedHotelStays(ds), v = view("hotels");
    const covered = new Set(stays.flatMap(h=>h.dayNums)), needed = Math.max(0,ds.days.length-1);
    const withoutNote = stays.filter(h=>!h.bookingNote);
    const canFilter = withoutNote.length && withoutNote.length < stays.length;
    if (!canFilter) v.filter="all";
    const list = v.filter==="all"?stays:withoutNote;
    const h = list.find(x=>String(x.stayIndex)===v.selected) || list[0];
    const open = v.rendered && by("hotelGrid").querySelector?.(".stay-editor[open]")?.dataset.key===h?.stayKey;
    v.rendered=true;
    v.selected=String(h?.stayIndex ?? "");
    const {stayMult, stayGroup:total, pax}=window.computeBudgetSummary();
    const first=ds.days.slice(0,-1).findIndex(d=>!covered.has(d.day));
    head("hotels",t(stays.length+" stays","宿泊 "+stays.length+"件")+" · "+t(covered.size+" of "+needed+" nights",needed+"泊中 "+covered.size+"泊")+
      (pax>1?t(` · Group of ${pax}`,` · ${pax}名合計`):"")+
      (first<0?"":` · <button class="text-btn" data-action="open-day-detail" data-day-num="${first+1}">${t("Missing stay","未設定")} D${first+1}</button>`),
      `<button class="tool-amount" data-action="switch-tab" data-tab="budget">${yen(total)}<small>${window.fmtSgd(total)}</small></button>`);
    const filters = canFilter ? chips("hotels",[
      ["all",t("All stays","すべて")],["missing",t("No booking note","予約メモなし")+" ("+withoutNote.length+")"]
    ]) : "";
    const toolbar=`<div class="tool-bar">${filters}${addStay(ds.days,Math.max(first,0),stayMult)}</div>`;
    const rows=list.map(x=>record(x,v,stayMult)).join("")||`<p class="tool-empty">${t("Add your first stay here or in the itinerary.","ここか日程で宿泊を追加できます。")}</p>`;
    by("hotelGrid").innerHTML=pair("hotels",toolbar+rows,h?details(h,ds,open,stayMult):"");
  };
})();
