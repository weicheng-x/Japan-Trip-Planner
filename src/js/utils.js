// Shared Utilities: Versioning, IDs, XSS Escaping, Safe URLs, Currency Formatting, Modals, CSV Export

window.APP_VERSION = "5.0.0";

let _uidSeq = 0;
window.makeUid = function(prefix) {
  _uidSeq = (_uidSeq + 1) % 100000;
  return `${prefix || "id"}_${Date.now()}_${_uidSeq}`;
};

window.makeNumericUid = function() {
  _uidSeq = (_uidSeq + 1) % 1000;
  return Date.now() * 1000 + _uidSeq;
};

window.escapeHtml = function(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

window.escapeAttr = window.escapeHtml;

window.curData = function() {
  return state.lang === "ja" ? state.dataJa : state.dataEn;
};

window.isEn = function() {
  return state.lang !== "ja";
};

window.formatRegionLabel = function(reg, en) {
  const raw = String(reg || "");
  if (!en) return raw;
  const COMPOUND_MAP = {
    "Iwate-Aomori": "Iwate & Aomori",
    "Tochigi-Ibaraki": "Tochigi & Ibaraki"
  };
  return COMPOUND_MAP[raw] || raw;
};

window.csvSafeCell = function(val) {
  let s = String(val == null ? "" : val);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

window.fmtJpy = function(val) {
  return "¥" + Math.round(Number(val) || 0).toLocaleString("en-US");
};

window.fmtSgd = function(jpyVal) {
  const code = state.currencyCode || "SGD";
  const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || { symbol: "S$", defaultRate: 122 };
  const rate = (state.fxRate !== undefined && state.fxRate !== null) ? Number(state.fxRate) : meta.defaultRate;
  const converted = window.convertJpyToCurrency(jpyVal, rate);
  return meta.symbol + converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

(function() {
  // Native dialogs keep background controls inert and restore the invoking control on close.
  const stack = [];
  window.showPlannerDialog = function(dialog) {
    if (!dialog || dialog.classList.contains("open")) return;
    dialog.classList.add("open");
    dialog.showModal?.();
    stack.push(dialog);
    dialog.oncancel = event => {
      event.preventDefault();
      if (dialog.id==="confirmModalBackdrop") window.closeConfirmModal();
      else window.hidePlannerDialog(dialog);
    };
  };
  window.hidePlannerDialog = function(dialog) {
    if (!dialog) return;
    const i = stack.indexOf(dialog);
    if (i >= 0) stack.splice(i,1);
    dialog.classList.remove("open");
    dialog.close?.();
    dialog.querySelector?.(".toast-box")?.remove?.();
  };
  window.closeAllModals = function() {
    while (stack.length) {
      const top=stack.at(-1);
      if (top.id==="confirmModalBackdrop") window.closeConfirmModal();
      else window.hidePlannerDialog(top);
    }
  };
  window.activePlannerDialog = function() {
    return stack.at(-1);
  };
})();

window.showToast = function(msg) {
  const dialog = window.activePlannerDialog();
  let box = document.getElementById("toastBox");
  if (!box) return;
  if (dialog?.open && dialog.querySelector) {
    let local = dialog.querySelector(".toast-box");
    if (!local) {
      local = box.cloneNode(false);
      local.removeAttribute("id");
      dialog.appendChild(local);
    }
    box.classList.remove("show");
    box = local;
  }
  box.textContent = msg;
  box.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    box.classList.remove("show");
  }, 3200);
};

let _confirmCallback = null;
window.showConfirmModal = function(title, message, onConfirm, confirmLabel) {
  const backdrop = document.getElementById("confirmModalBackdrop");
  const titleEl = document.getElementById("confirmModalTitle");
  const bodyEl = document.getElementById("confirmModalBody");
  const okBtn = document.getElementById("confirmModalOk");
  const cancelBtn = document.getElementById("confirmModalCancel");
  if (!backdrop || !titleEl || !bodyEl || !okBtn) return;

  titleEl.textContent = title;
  bodyEl.textContent = message;
  okBtn.textContent = confirmLabel || (window.isEn() ? "Confirm" : "実行");
  if (cancelBtn) cancelBtn.textContent = window.isEn() ? "Cancel" : "キャンセル";

  _confirmCallback = onConfirm;
  okBtn.onclick = function() {
    const fn = _confirmCallback;
    window.closeConfirmModal();
    if (typeof fn === "function") fn();
  };
  window.showPlannerDialog(backdrop);
};

window.closeConfirmModal = function() {
  const backdrop = document.getElementById("confirmModalBackdrop");
  window.hidePlannerDialog(backdrop);
  _confirmCallback = null;
};

window.debounce = function(fn, waitMs) {
  let timer = null;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), waitMs);
  };
};

window.sanitizeFilenameBase = function(raw, fallback, maxLen) {
  const base = String(raw || "")
    .replace(/[\\/:*?"<>|\[\]]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, maxLen || 60);
  return base || fallback || "Japan_Trip_Plan";
};

window.triggerBlobDownload = function(data, mimeType, filename) {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

window.flashExportButtonDone = function(btnId) {
  if (typeof document === "undefined" || !btnId) return;
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (!btn.dataset._origText) btn.dataset._origText = btn.textContent;
  btn.textContent = window.isEn() ? "✓ Downloaded!" : "✓ 保存完了！";
  clearTimeout(btn._doneTimer);
  btn._doneTimer = setTimeout(() => {
    if (btn.dataset._origText) {
      btn.textContent = btn.dataset._origText;
      delete btn.dataset._origText;
    }
  }, 2200);
};

window.computeBudgetSummary = function() {
  return window.computeBudgetSummaryPure({
    days: (window.curData().days) || [],
    paxCount: state.paxCount,
    budgetMode: state.budgetMode,
    shareHotelRoom: state.shareHotelRoom,
    syncedLocalTransit: state.syncedLocalTransit,
    syncedRailPassCost: state.syncedRailPassCost || 0,
    shoppingList: state.shoppingList,
    taxFreeEnabled: state.taxFreeEnabled
  });
};

window.buildCsvPayload = function() {
  const en = window.isEn();
  const cCode = state.currencyCode || "SGD";
  const meta = (window.CURRENCY_META && window.CURRENCY_META[cCode]) || { defaultRate: 122 };
  const rate = (state.fxRate !== undefined && state.fxRate !== null) ? Number(state.fxRate) : meta.defaultRate;
  const conv = (jpy) => window.convertJpyToCurrency(jpy, rate).toFixed(2);

  const summary = window.computeBudgetSummary();
  const rows = [
    ["Day", "DOW", "Date", "Region", "Itinerary", "Hotel", "Stay_JPY", "Travel_JPY", "Fun_Food_JPY", "Total_JPY", `Total_${cCode}`]
  ];

  (window.curData().days || []).forEach(d => {
    const stay = Math.max(0, Math.round(Number(d.stay) || 0)) * summary.stayMult;
    const travel = Math.max(0, Math.round(Number(d.travelBase) || 0)) * summary.personMult;
    const fun = Math.max(0, Math.round(Number(d.fun) || 0)) * summary.personMult;
    const tot = stay + travel + fun;
    rows.push([
      d.day,
      window.csvSafeCell(d.dow || ""),
      window.csvSafeCell(d.date || ""),
      window.csvSafeCell(d.region || ""),
      window.csvSafeCell(d.routeJp || ""),
      window.csvSafeCell(d.hotel || ""),
      stay, travel, fun, tot, conv(tot)
    ]);
  });

  if (summary.railPassGroup > 0) {
    const passLbl = en ? (state.syncedRailPassNameEn || "Synced Rail Pass") : (state.syncedRailPassNameJa || "適用済み鉄道パス");
    rows.push(["", "", "", "", window.csvSafeCell(passLbl), "", 0, summary.railPassGroup, 0, summary.railPassGroup, conv(summary.railPassGroup)]);
  }
  if (summary.unmergedTransitGroup > 0) {
    rows.push(["", "", "", "", window.csvSafeCell(en ? "Unmerged Local Transit" : "未合算現地交通費"), "", 0, summary.unmergedTransitGroup, 0, summary.unmergedTransitGroup, conv(summary.unmergedTransitGroup)]);
  }
  if (summary.shoppingNet > 0) {
    rows.push(["", "", "", "", window.csvSafeCell(en ? "Shopping List (Net)" : "買い物リスト合計"), "", 0, 0, summary.shoppingNet, summary.shoppingNet, conv(summary.shoppingNet)]);
  }
  rows.push(["", "", "", "", window.csvSafeCell(en ? `Final Grand Total (${summary.pax} Pax)` : `最終総合計 (${summary.pax}名)`), "", summary.stayGroup, summary.travelGroup + summary.railPassGroup + summary.unmergedTransitGroup, summary.funGroup + summary.shoppingNet, summary.finalGrandTotalGroup, conv(summary.finalGrandTotalGroup)]);

  const rawTitle = (en ? state.customTitleEn : state.customTitleJa) || "Japan_Trip_Plan";
  const safeBase = window.sanitizeFilenameBase(rawTitle, "Japan_Trip_Plan", 60);
  const filename = `${safeBase}_${en ? "EN" : "JP"}.csv`;
  // Prepend UTF-8 BOM so Windows Excel renders Japanese characters properly
  const csv = "\uFEFF" + rows.map(r => r.join(",")).join("\n");
  return { csv, filename };
};

window.exportCsv = async function() {
  const en = window.isEn();
  const { csv, filename } = window.buildCsvPayload();
  if (window.jpDesktopAPI && typeof window.jpDesktopAPI.exportCsv === "function") {
    const res = await window.jpDesktopAPI.exportCsv(filename, csv);
    if (res && res.ok) {
      window.showToast(en ? `📥 Saved CSV: ${res.filePath}` : `📥 CSVを保存しました: ${res.filePath}`);
    } else if (res && res.error) {
      window.showToast(en ? `⚠️ CSV export failed: ${res.error}` : `⚠️ CSV保存に失敗しました: ${res.error}`);
    }
    return;
  }
  window.triggerBlobDownload(csv, "text/csv;charset=utf-8;", filename);
  window.showToast(en ? `📥 Downloaded ${filename}` : `📥 ${filename} をダウンロードしました`);
};

window.buildCatalogDisclaimerIconHtml = function(en) {
  const titleText = en
    ? "Pre-populated offline regional data — click for details"
    : "事前収録のオフライン地域データについて";
  const bodyText = en
    ? "Note: Synced Gourmet, Transit & Guide entries are drawn from pre-populated offline data built into this app rather than a live online API. Ratings, train timetables, and store hours may have changed — always confirm latest info via the Tabelog / Official links."
    : "ご注意：「旅程から同期」機能はアプリ内蔵の事前収録データ（オフライン）を参照しており、リアルタイムAPI検索ではありません。最新の評価点数・営業時間・時刻表は各Tabelog／公式リンクよりご確認ください。";
  return `<span class="info-tip-wrap"><button type="button" class="info-tip-btn" aria-label="${window.escapeAttr(titleText)}" title="${window.escapeAttr(titleText)}" onclick="toggleInfoTipPopover(this, event)">?</button><span class="info-tip-popover" role="note"><strong>${en ? "ℹ️ Pre-Populated Offline Data" : "ℹ️ 事前収録データについて"}</strong><span>${window.escapeHtml(bodyText)}</span></span></span>`;
};

window.toggleInfoTipPopover = function(btn, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const wrap = btn && btn.closest ? btn.closest(".info-tip-wrap") : null;
  const pop = wrap ? wrap.querySelector(".info-tip-popover") : null;
  if (!pop) return;
  const wasOpen = pop.classList.contains("open");
  if (typeof document !== "undefined") {
    document.querySelectorAll(".info-tip-popover.open").forEach(el => el.classList.remove("open"));
  }
  if (!wasOpen) {
    if (btn && typeof btn.getBoundingClientRect === "function" && typeof window !== "undefined") {
      const rect = btn.getBoundingClientRect();
      const vw = window.innerWidth || 1200;
      const openLeftward = (rect.left > vw - 330) || (rect.left > 340 && vw - rect.right < 290);
      pop.classList.toggle("align-left", !openLeftward);
      pop.classList.toggle("align-right", openLeftward);
    }
    pop.classList.add("open");
  }
};

if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("click", evt => {
    if (evt && evt.target && evt.target.closest && evt.target.closest(".info-tip-wrap")) return;
    document.querySelectorAll(".info-tip-popover.open").forEach(el => el.classList.remove("open"));
  });
  document.addEventListener("keydown", evt => {
    if (evt && evt.key === "Escape") {
      document.querySelectorAll(".info-tip-popover.open").forEach(el => el.classList.remove("open"));
    }
  });
}
