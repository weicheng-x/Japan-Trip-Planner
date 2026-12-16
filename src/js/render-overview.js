// Tab 1: Overview, Dynamic Route Phases, Map Card & Pre-Trip Checklist

(function() {
  let _prepFormOpen = false;
  let _prepLastErrorKey = null;

  function buildDynamicPhasesHtml() {
    const en = window.isEn();
    const days = (window.curData().days) || [];
    if (days.length === 0) return "";
    if (days.every(d => !d.region && !d.routeJp && !d.hotel)) {
      return `<button class="btn" data-action="open-day-detail" data-day-num="1">${en ? "Plan Day 1" : "1日目を計画"}</button>`;
    }
    const phases = [];
    days.forEach(d => {
      const last = phases[phases.length - 1];
      if (last && last.region === (d.region || "")) {
        last.endDay = d.day;
        last.endDate = d.date;
        last.routes.push(d.routeJp);
        if (d.hotel && !last.hotels.includes(d.hotel)) last.hotels.push(d.hotel);
      } else {
        phases.push({
          region: d.region || "",
          startDay: d.day,
          endDay: d.day,
          startDate: d.date,
          endDate: d.date,
          routes: [d.routeJp],
          hotels: d.hotel ? [d.hotel] : []
        });
      }
    });

    const colors = ["#1E40AF", "#166534", "#991B1B", "#D97706", "#6B21A8", "#9A3412", "#0284C7", "#334155"];
    return phases.map((p, idx) => {
      const col = colors[idx % colors.length];
      const daySpan = p.startDay === p.endDay ? `Day ${p.startDay}` : `Days ${p.startDay}–${p.endDay}`;
      const d1 = String(p.startDate || "").slice(5);
      const d2 = String(p.endDate || "").slice(5);
      const dateSpan = d1 === d2 ? d1 : `${d1} → ${d2}`;
      const dayCnt = p.endDay - p.startDay + 1;
      const summaryRoutes = p.routes.slice(0, 3).map(r => window.escapeHtml(r)).join(" • ") + (p.routes.length > 3 ? " …" : "");
      const safeReg = window.escapeAttr(p.region);
      const prefMatch = typeof window.getPrimaryPrefectureForDay === "function"
        ? window.getPrimaryPrefectureForDay({ region: p.region, routeJp: p.routes.join(" "), title: "", hotel: p.hotels.join(" "), highlights: [] })
        : null;
      const jumpKey = window.escapeAttr(prefMatch ? `PREF:${prefMatch.id}` : p.region || "ALL");
      return `
        <div class="phase-card" style="border-left-color:${col};" data-region="${safeReg}" data-jump-key="${jumpKey}" onclick="jumpToRegionSchedule(this.dataset.jumpKey || this.dataset.region)">
          <div class="phase-days">${daySpan}<br><small>${window.escapeHtml(dateSpan)} (${dayCnt}${en ? "d" : "日"})</small></div>
          <div class="phase-info">
            <h4>${idx + 1}. ${window.escapeHtml(window.formatRegionLabel(p.region, en) || (en ? "Open day" : "未定"))} ${p.hotels[0] ? `— ${window.escapeHtml(p.hotels[0])}` : ""}</h4>
            <p>${summaryRoutes}</p>
          </div>
          <span class="btn" style="font-size:11.5px;">${en ? "View →" : "詳細 →"}</span>
        </div>
      `;
    }).join("");
  }

  window.renderOverviewTab = function() {
    const en = window.isEn();
    const leftCol = document.getElementById("overviewLeftCol");
    const mapCard = document.getElementById("overviewMapCard");
    const d = window.curData();
    const daysLen = (d.days || []).length;

    const howToCardHtml = en ? `
      <div class="section-card" id="plannerHowToCard">
        <h2><span>💡 How to Use This Planner & Linked Logic</span></h2>
        <p class="lead" style="margin-bottom:8px;">
          Every tab is connected—updating dates, presets, stops, or shopping items recalculates your map, passes, hotels, and totals live:
        </p>
        <div class="logic-flow-grid">
          <div class="logic-step-box">
            <strong>1. Dates & Scenic Seasons</strong>
            Change the dates in Trip settings to resize days, shift hotel check-ins, and switch seasonal Japan scenery (defaults to Spring Sakura if blank).
          </div>
          <div class="logic-step-box">
            <strong>2. Smart Map & ❗ Fallback</strong>
            Scans daily routes and custom stops across all 47 prefectures &amp; 1,747 municipalities and auto-frames the SVG map. Unrecognised places default to <strong>Tokyo</strong> with <strong>❗</strong>.
          </div>
          <div class="logic-step-box">
            <strong>3. Pass Optimizer & Hotels</strong>
            Compare tickets and passes in Rail passes. Sync fares when you’re ready. Stays groups consecutive nights at the same hotel.
          </div>
          <div class="logic-step-box">
            <strong>4. Group / Pax & Shopping</strong>
            Choose group or per-person costs in Budget. Shopping updates your trip total automatically. Back up your trip in Share / Export.
          </div>
        </div>
      </div>
    ` : `
      <div class="section-card" id="plannerHowToCard">
        <h2><span>💡 プランナーの使い方＆全タブ連動ロジック</span></h2>
        <p class="lead" style="margin-bottom:8px;">
          日付・プリセット・訪問地・買い物リストを編集すると、全国マップ・鉄道パス・ホテル・予算台帳がリアルタイムで連動更新されます：
        </p>
        <div class="logic-flow-grid">
          <div class="logic-step-box">
            <strong>① 出発日・終了日と季節背景</strong>
            「出発日」「終了日」を変更すると日程数とホテル泊日が連動し、出発月に応じて春夏秋冬の風景と演出が自動で切り替わります。
          </div>
          <div class="logic-step-box">
            <strong>② 全国マップ＆❗未認識警告</strong>
            全47都道府県・1,747市区町村を自動認識してズーム表示します。日本の地名として認識できない文字列は <strong>❗ マーク付きで東京</strong> に設定されます。
          </div>
          <div class="logic-step-box">
            <strong>③ 鉄道パス最適化＆ホテル連動</strong>
            鉄道パスと個別運賃を比較して予算に反映できます。宿泊先は日程・予算から自動でまとめます。
          </div>
          <div class="logic-step-box">
            <strong>④ 買い物免税＆JSON保存</strong>
            買い物リストは予算に合算されます。共有・書出から旅程を保存できます。
          </div>
        </div>
      </div>
    `;

    leftCol.innerHTML = `
      <div class="section-card">
        <h2>
          <span>${en ? `${daysLen}-day route` : `${daysLen}日間 ルート全体像（フェーズ一覧）`}</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span style="display:inline-flex;align-items:center;gap:4px;"><button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" onclick="syncRegionalCatalogsFromSchedule()">${en ? "Sync food & guides" : "グルメ・ガイド自動追加"}</button>${typeof window.buildCatalogDisclaimerIconHtml === "function" ? window.buildCatalogDisclaimerIconHtml(en) : ""}</span>
            <button type="button" class="btn btn-primary" style="font-size:11.5px;padding:5px 10px;" onclick="addItineraryDay()">${en ? "+ Add Day" : "+ 日程追加"}</button>
            <button type="button" class="btn" style="font-size:11.5px;padding:5px 10px;" onclick="removeLastItineraryDay()">${en ? "− Remove Last" : "− 最終日削除"}</button>
          </div>
        </h2>
        <p class="lead">
          ${en
            ? "Choose a region to see its days."
            : "エリアを選ぶと該当する日程に移動します。"}
        </p>
        <div class="phase-timeline">
          ${buildDynamicPhasesHtml()}
        </div>
      </div>
    `;

    leftCol.innerHTML += `<details class="howto"><summary>${en ? "Using the planner" : "使い方"}</summary>${howToCardHtml}</details>`;
    if (!window.routeMapDay) mapCard.innerHTML = window.buildInteractiveJapanMapHtml();
    window.renderPrepChecklist();
  };

  window.togglePrepTask = function(taskId) {
    if (!state.prepDone) state.prepDone = {};
    window.pushUndoSnapshot("Toggle preparation task");
    state.prepDone[taskId] = !state.prepDone[taskId];
    window.saveState();
    window.renderPrepChecklist();
  };

  window.togglePrepAddForm = function(forceState) {
    _prepFormOpen = typeof forceState === "boolean" ? forceState : !_prepFormOpen;
    if (!_prepFormOpen) _prepLastErrorKey = null;
    window.renderPrepChecklist();
  };

  window.renderPrepErrorBanner = function() {
    const en = window.isEn();
    const errEl = document.getElementById("prepErrorBanner");
    if (!errEl) return;
    if (!_prepLastErrorKey) {
      errEl.classList.remove("show");
      errEl.textContent = "";
      return;
    }
    errEl.classList.add("show");
    if (_prepLastErrorKey === "both_empty") {
      errEl.textContent = en ? "Both title and additional details cannot be empty." : "タイトルと詳細メモの両方が空欄です。";
    } else if (_prepLastErrorKey === "title_blank") {
      errEl.textContent = en ? "Title cannot be blank!" : "タイトルを入力してください！";
    }
  };

  window.submitNewPrepItem = function() {
    const en = window.isEn();
    const titleEl = document.getElementById("prepInputTitle");
    const detailsEl = document.getElementById("prepInputDetails");
    const titleVal = (titleEl ? titleEl.value : "").trim();
    const detailsVal = (detailsEl ? detailsEl.value : "").trim();

    if (!titleVal && !detailsVal) {
      _prepLastErrorKey = "both_empty";
      window.renderPrepErrorBanner();
      window.showToast(en ? "⚠️ Both title and additional details cannot be empty." : "⚠️ タイトルと詳細メモの両方が空欄です。");
      return;
    }
    if (!titleVal && detailsVal) {
      _prepLastErrorKey = "title_blank";
      window.renderPrepErrorBanner();
      window.showToast(en ? "⚠️ Title cannot be blank!" : "⚠️ タイトルを入力してください！");
      return;
    }

    _prepLastErrorKey = null;
    window.pushUndoSnapshot("Add checklist item");
    const newId = typeof window.makeUid === "function" ? window.makeUid("prep") : ("prep_" + Date.now());
    state.dataEn.prep.push({ id: newId, title: titleVal, sub: detailsVal });
    state.dataJa.prep.push({ id: newId, title: titleVal, sub: detailsVal });

    if (titleEl) titleEl.value = "";
    if (detailsEl) detailsEl.value = "";
    _prepFormOpen = false;
    window.saveState();
    window.renderPrepChecklist();
    window.showToast(en ? "✅ Added item to pre-trip checklist!" : "✅ チェックリストに項目を追加しました！");
  };

  window.deletePrepTask = function(taskId, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    window.pushUndoSnapshot("Delete checklist item");
    state.dataEn.prep = (state.dataEn.prep || []).filter(t => t.id !== taskId);
    state.dataJa.prep = (state.dataJa.prep || []).filter(t => t.id !== taskId);
    if (state.prepDone && state.prepDone[taskId]) delete state.prepDone[taskId];
    window.saveState();
    window.renderPrepChecklist();
    window.showToast(window.isEn() ? "🗑️ Deleted checklist item" : "🗑️ チェックリスト項目を削除しました");
  };

  window.renderPrepChecklist = function() {
    const en = window.isEn();
    const tasks = (window.curData().prep) || [];

    document.getElementById("prepCardTitle").textContent = en
      ? "Trip checklist"
      : "旅行チェックリスト";
    document.getElementById("prepCardLead").textContent = en
      ? "Select a task to mark it complete."
      : "項目をクリックして完了チェック、または「新しい項目を追加」・削除ができます。";

    const addBtn = document.getElementById("btnAddNewPrepItem");
    if (addBtn) addBtn.textContent = en ? "Add new item" : "新しい項目を追加";

    const formWrap = document.getElementById("prepAddFormWrap");
    if (formWrap) formWrap.classList.toggle("open", _prepFormOpen);

    document.getElementById("lblPrepInputTitle").textContent = en ? "Title" : "タイトル";
    document.getElementById("prepInputTitle").placeholder = en ? "Enter checklist header / title..." : "タイトル（見出し）を入力...";
    document.getElementById("lblPrepInputDetails").textContent = en ? "Additional details" : "詳細メモ";
    document.getElementById("prepInputDetails").placeholder = en ? "Enter additional details (optional)..." : "詳細メモ・補足を入力（任意）...";
    document.getElementById("btnCancelPrepItem").textContent = en ? "Cancel" : "キャンセル";
    document.getElementById("btnUpdatePrepItem").textContent = en ? "Add" : "追加";

    window.renderPrepErrorBanner();

    const grid = document.getElementById("prepChecklistGrid");
    if (!grid) return;
    if (!state.prepDone) state.prepDone = {};

    if (tasks.length === 0) {
      grid.innerHTML = `
        <div id="prepEmptyStateMsg" style="grid-column: 1 / -1; text-align:center; padding: 18px; border-radius: 10px; border: 1px dashed var(--border-strong); background: var(--bg); color: var(--ink-muted); font-weight: 700; font-size: 13.5px;">
          ${en ? "No items pending action" : "対応待ちの項目はありません"}
        </div>
      `;
      document.getElementById("checklistProgressBadge").textContent = en ? "0 / 0 Done (0%)" : "0 / 0 完了 (0%)";
      document.getElementById("checklistProgressBar").style.width = "0%";
      return;
    }

    let doneCount = 0;
    grid.innerHTML = tasks.map(t => {
      const done = !!state.prepDone[t.id];
      if (done) doneCount++;
      const hasSub = t.sub && String(t.sub).trim().length > 0;
      const safeId = window.escapeAttr(t.id);
      const cleanUrl = t.url ? window.safeUrl(t.url) : "";
      return `
        <div data-task-id="${safeId}" onclick="togglePrepTask(this.dataset.taskId)" style="cursor:pointer;padding:10px 12px;border-radius:10px;border:1px solid ${done ? "var(--forest)" : "var(--border)"};background:${done ? "var(--forest-soft)" : "var(--bg)"};display:flex;align-items:flex-start;justify-content:space-between;gap:9px;">
          <div style="display:flex;align-items:flex-start;gap:9px;flex:1;">
            <span style="font-size:15px;line-height:1.2;">${done ? "✅" : "⬜"}</span>
            <div style="flex:1;">
              <div style="font-size:12.5px;font-weight:800;color:var(--ink);${done ? "text-decoration:line-through;opacity:0.75;" : ""}">${window.escapeHtml(t.title)}</div>
              ${hasSub ? `<div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${window.escapeHtml(t.sub)}</div>` : ""}
              ${cleanUrl ? `<div style="margin-top:5px;"><a href="${window.escapeAttr(cleanUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="btn" style="padding:2px 8px;font-size:11px;">🔗 ${en ? "Open Booking / Portal ↗" : "予約・公式ページを開く ↗"}</a></div>` : ""}
            </div>
          </div>
          <button type="button" class="btn btn-danger" style="padding:3px 7px;font-size:11px;flex-shrink:0;" data-task-id="${safeId}" onclick="deletePrepTask(this.dataset.taskId, event)" title="${en ? "Delete item" : "削除"}">🗑️</button>
        </div>
      `;
    }).join("");

    const pct = Math.round((doneCount / tasks.length) * 100);
    document.getElementById("checklistProgressBadge").textContent = en ? `${doneCount} / ${tasks.length} Done (${pct}%)` : `${doneCount} / ${tasks.length} 完了 (${pct}%)`;
    document.getElementById("checklistProgressBar").style.width = `${pct}%`;
  };
})();
