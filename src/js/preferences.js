window.updateCurrencyCode = function(code) {
  const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || window.CURRENCY_META.SGD;
  state.currencyCode = code;
  state.fxManualOverride = false;
  const cachedEntry = typeof window.getCachedFxEntry === "function" ? window.getCachedFxEntry() : null;
  const cachedRate = cachedEntry && cachedEntry.rates && typeof cachedEntry.rates[code] === "number"
    ? cachedEntry.rates[code]
    : null;
  if (cachedRate !== null) {
    state.fxRate = cachedRate;
    state.fxLastUpdated = cachedEntry.fetchedAt || null;
    state.fxSource = "cached";
  } else {
    state.fxRate = meta.defaultRate;
    state.fxLastUpdated = null;
    state.fxSource = "default";
  }
  const fxInp = document.getElementById("fxRateInput");
  if (fxInp) fxInp.value = state.fxRate;
  window.saveState();
  window.refreshAfterEdit("financial");
  window.showToast(window.isEn()
    ? `💱 Switched currency to ${code} (1 ${code} = ¥${state.fxRate})`
    : `💱 通貨を ${code}（1 ${code} = ${state.fxRate}円）に切り替えました`);
  if (typeof window.applyFxRateForCurrency === "function") {
    Promise.resolve(window.applyFxRateForCurrency(code, { silent: true })).catch(e => {
      console.warn("[JP Trip Planner] Currency switch FX fetch error:", e);
    });
  }
};

window.handleFxKeydown = function(e) {
  if (e.key === "-" || e.key === "+" || e.key === "e" || e.key === "E") e.preventDefault();
};

window.refreshActiveViews = function() {
  if (typeof window.renderActiveViews === "function") window.renderActiveViews();
  else if (typeof window.renderAll === "function") window.renderAll();
};

window.handleFxInput = function(el, isBlurOrChange) {
  if (!el) return;
  let cleaned = String(el.value || "").replace(/-/g, "").replace(/[^0-9.]/g, "");
  const firstDot = cleaned.indexOf(".");
  if (firstDot !== -1) {
    cleaned = cleaned.slice(0, firstDot) + "." + cleaned.slice(firstDot + 1).replace(/\./g, "").slice(0, 6);
  }
  if (cleaned === "" || cleaned === ".") {
    if (isBlurOrChange) {
      const code = state.currencyCode || "SGD";
      const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || { defaultRate: 122 };
      const fallback = Number(meta.defaultRate) || 122;
      el.value = String(fallback);
      state.fxRate = fallback;
      state.fxManualOverride = false;
      state.fxSource = "default";
      window.saveState();
      window.refreshAfterEdit("financial");
      window.showToast(window.isEn()
        ? `💱 Restored default FX rate (1 ${code} = ¥${fallback})`
        : `💱 基準為替レートに復元しました（1 ${code} = ${fallback}円）`);
    } else {
      el.value = cleaned;
    }
    return;
  }
  let num = parseFloat(cleaned);
  if (isNaN(num) || num < 0) num = 0;
  if (num === 0 && isBlurOrChange) {
    const code = state.currencyCode || "SGD";
    const meta = (window.CURRENCY_META && window.CURRENCY_META[code]) || { defaultRate: 122 };
    const fallback = Number(meta.defaultRate) || 122;
    el.value = String(fallback);
    state.fxRate = fallback;
    state.fxManualOverride = false;
    state.fxSource = "default";
    window.saveState();
    window.refreshAfterEdit("financial");
    window.showToast(window.isEn()
      ? `💱 FX rate must be > 0 — restored default (1 ${code} = ¥${fallback})`
      : `💱 為替レートは0より大きい値が必要です（基準値 ${fallback}円に復元）`);
    return;
  }
  if (num === 0) { el.value = cleaned; return; }
  if (num > 9999) {
    num = 9999;
    cleaned = "9999";
  }
  if (el.value !== cleaned) el.value = cleaned;
  if (state.fxRate === num && state.fxManualOverride) return;
  state.fxRate = num;
  state.fxManualOverride = true;
  state.fxSource = "manual";
  window.saveState({ debounce: true });
  window.refreshAfterEdit("financial");
};

window.handlePaxKeydown = function(e) {
  const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Home", "End"];
  if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
  if (!/^[0-9]$/.test(e.key)) e.preventDefault();
};

window.handlePaxInput = function(el, isBlurOrChange) {
  if (!el) return;
  const rawStr = String(el.value || "").trim();
  if (rawStr.startsWith("-")) {
    el.value = "1";
    state.paxCount = 1;
    window.saveState();
    window.refreshAfterEdit("financial");
    return;
  }
  const digitsOnly = rawStr.replace(/[^0-9]/g, "");
  if (digitsOnly === "") {
    if (isBlurOrChange) {
      el.value = "1";
      state.paxCount = 1;
      window.saveState();
      window.refreshAfterEdit("financial");
    } else {
      el.value = "";
    }
    return;
  }
  let n = parseInt(digitsOnly, 10);
  if (isNaN(n) || n <= 0) n = 1;
  if (n > 99) n = 99;
  el.value = String(n);
  state.paxCount = n;
  window.saveState({ debounce: true });
  window.refreshAfterEdit("financial");
};

window.debouncedUpdateCustomTitle = function(val) {
  const clean = String(val == null ? "" : val).trim();
  if (window.isEn()) state.customTitleEn = clean;
  else state.customTitleJa = clean;
  const daysLen = ((window.curData() && window.curData().days) || []).length;
  document.title = window.formatPresetLabel(clean, state.startDate, daysLen, !window.isEn());
  window.saveState({ debounce: true });
};

window.normalizeHeroTitleOnBlur = function(el) {
  if (!el) return;
  const clean = String(el.value == null ? "" : el.value).trim();
  if (el.value !== clean) el.value = clean;
  if (window.isEn()) state.customTitleEn = clean;
  else state.customTitleJa = clean;
  window.autoResizeHeroTitle(el);
  window.saveState();
  window.renderStaticChrome();
};

window.debouncedUpdateCustomSubtitle = function(val) {
  if (window.isEn()) state.customSubtitleEn = val;
  else state.customSubtitleJa = val;
  window.saveState({ debounce: true });
  if (typeof window.renderStaticChrome === "function") window.renderStaticChrome();
};
