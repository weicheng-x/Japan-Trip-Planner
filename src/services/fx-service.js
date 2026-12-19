// Dynamic Live FX Rate Service (Free No-Key APIs + 6-Hour localStorage Cache)

(function() {
  const FX_CACHE_KEY = "jpTripPlanner_fx_cache_v1";
  const FX_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
  const FX_FETCH_TIMEOUT_MS = 4500;
  const FX_SUPPORTED_CODES = ["SGD", "USD", "EUR", "GBP", "AUD", "MYR", "HKD", "TWD", "KRW"];
  const FX_PRIMARY_URL = "https://open.er-api.com/v6/latest/JPY";
  const FX_FALLBACK_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/jpy.json";
  let _inflightFetchPromise = null;

  function readFxCache() {
    try {
      if (typeof localStorage === "undefined") return null;
      const raw = localStorage.getItem(FX_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.rates || typeof parsed.rates !== "object") {
        return null;
      }
      const rates = {};
      for (const code of FX_SUPPORTED_CODES) {
        const rate = window.roundFxRate(parsed.rates[code]);
        if (rate) rates[code] = rate;
      }
      return Object.keys(rates).length ? { ...parsed, rates } : null;
    } catch (e) {
      return null;
    }
  }

  function writeFxCache(entry) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(FX_CACHE_KEY, JSON.stringify(entry));
    } catch (e) {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[JP Trip Planner] FX cache write skipped:", e && e.message);
      }
    }
  }

  function isCacheFresh(entry) {
    if (!entry || typeof entry.fetchedAt !== "number" || !entry.rates) return false;
    const age = Date.now() - entry.fetchedAt;
    return age >= 0 && age < FX_CACHE_TTL_MS;
  }

  function extractRatesFromMap(rawMap, lowercaseKeys) {
    if (!rawMap || typeof rawMap !== "object") return null;
    const rates = {};
    let count = 0;
    for (let i = 0; i < FX_SUPPORTED_CODES.length; i++) {
      const code = FX_SUPPORTED_CODES[i];
      const rawVal = Number(rawMap[lowercaseKeys ? code.toLowerCase() : code]);
      if (isFinite(rawVal) && rawVal > 0) {
        const jpyPerUnit = window.roundFxRate(1 / rawVal);
        if (jpyPerUnit > 0) {
          rates[code] = jpyPerUnit;
          count++;
        }
      }
    }
    return count > 0 ? rates : null;
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    if (typeof fetch !== "function") {
      throw new Error("fetch_unavailable");
    }
    const hasAbort = typeof AbortController === "function";
    const controller = hasAbort ? new AbortController() : null;
    const timer = hasAbort ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!resp || !resp.ok) {
        throw new Error("http_error_" + (resp ? resp.status : "unknown"));
      }
      return await resp.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchFromPrimary() {
    const data = await fetchJsonWithTimeout(FX_PRIMARY_URL, FX_FETCH_TIMEOUT_MS);
    const rates = extractRatesFromMap(data && data.rates, false);
    if (!rates) throw new Error("invalid_primary_payload");
    return { fetchedAt: Date.now(), source: "open.er-api.com", rates };
  }

  async function fetchFromFallback() {
    const data = await fetchJsonWithTimeout(FX_FALLBACK_URL, FX_FETCH_TIMEOUT_MS);
    const rates = extractRatesFromMap(data && data.jpy, true);
    if (!rates) throw new Error("invalid_fallback_payload");
    return { fetchedAt: Date.now(), source: "fawazahmed0", rates };
  }

  function formatClockHHMM(ts) {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "";
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  window.getCachedFxEntry = function() {
    const entry = readFxCache();
    return entry && { ...entry, stale: !isCacheFresh(entry) };
  };

  window.fetchLiveFxRates = async function(opts) {
    const options = opts || {};
    const cached = readFxCache();
    if (!options.force && isCacheFresh(cached)) {
      return {
        ok: true,
        fromCache: true,
        fetchedAt: cached.fetchedAt,
        source: cached.source || "cache",
        rates: cached.rates
      };
    }
    if (typeof fetch !== "function" || (typeof navigator !== "undefined" && navigator.onLine === false)) {
      if (cached && cached.rates) {
        return {
          ok: true,
          fromCache: true,
          stale: !isCacheFresh(cached),
          fetchedAt: cached.fetchedAt,
          source: cached.source || "cache",
          rates: cached.rates
        };
      }
      return { ok: false, error: typeof fetch !== "function" ? "fetch_unavailable" : "offline", rates: null };
    }

    if (_inflightFetchPromise) {
      return _inflightFetchPromise;
    }

    _inflightFetchPromise = (async () => {
      let entry = null;
      try {
        entry = await fetchFromPrimary();
      } catch (primaryErr) {
        try {
          entry = await fetchFromFallback();
        } catch (fallbackErr) {
          entry = null;
        }
      }

      if (entry) {
        writeFxCache(entry);
        return {
          ok: true,
          fromCache: false,
          fetchedAt: entry.fetchedAt,
          source: entry.source,
          rates: entry.rates
        };
      }

      if (cached && cached.rates) {
        return {
          ok: true,
          fromCache: true,
          stale: !isCacheFresh(cached),
          fetchedAt: cached.fetchedAt,
          source: cached.source || "cache",
          rates: cached.rates
        };
      }
      return { ok: false, error: "network_error", rates: null };
    })();

    try {
      return await _inflightFetchPromise;
    } finally {
      _inflightFetchPromise = null;
    }
  };

  window.applyFxRateForCurrency = async function(code, opts) {
    const options = opts || {};
    const st = window.state;
    const targetCode = String(code || (st && st.currencyCode) || "SGD").toUpperCase();
    if (!options.force && st && st.fxManualOverride) {
      return { applied: false, reason: "manual_override" };
    }

    const trip = st?.dataEn;
    const rateAtRequest = st?.fxRate;
    let res;
    try {
      res = await window.fetchLiveFxRates({ force: !!options.force, silent: !!options.silent });
    } catch (e) {
      res = { ok: false, error: "unexpected_error", rates: null };
    }

    if (trip !== st?.dataEn || (st?.fxManualOverride && rateAtRequest !== st.fxRate)) {
      return { applied: false, reason: "superseded" };
    }
    if (!res || !res.ok || !res.rates || typeof res.rates[targetCode] !== "number") {
      if (st && !st.fxManualOverride && !["live","cached","stale","saved"].includes(st.fxSource)) {
        st.fxSource = "offline";
      }
      if (typeof window.renderStaticChrome === "function") {
        window.renderStaticChrome();
      }
      return { applied: false, reason: "unavailable" };
    }

    if (st && String(st.currencyCode || "").toUpperCase() !== targetCode) {
      return { applied: false, reason: "currency_changed" };
    }
    if (!options.force && st && st.fxManualOverride) {
      return { applied: false, reason: "manual_override" };
    }

    const nextRate = window.roundFxRate(res.rates[targetCode]);
    if (!nextRate) return { applied: false, reason: "invalid_rate" };
    const nextSource = res.fromCache ? (res.stale ? "stale" : "cached") : "live";
    const unchanged = !!(st && st.fxRate === nextRate && st.fxSource === nextSource && st.fxLastUpdated === res.fetchedAt && (!options.force || !st.fxManualOverride));

    if (st) {
      st.fxRate = nextRate;
      st.fxLastUpdated = res.fetchedAt;
      st.fxSource = nextSource;
      if (options.force) st.fxManualOverride = false;
    }

    const fxInp = typeof document !== "undefined" ? document.getElementById("fxRateInput") : null;
    if (fxInp && document.activeElement !== fxInp && st) {
      fxInp.value = st.fxRate.toFixed(2);
    }
    if (!unchanged) {
      if (typeof window.saveState === "function") window.saveState({ debounce: true });
      window.refreshAfterEdit("financial");
    }

    return {
      applied: true,
      rate: st ? st.fxRate : res.rates[targetCode],
      source: nextSource,
      fetchedAt: res.fetchedAt
    };
  };

  window.refreshFxRate = async function() {
    const st = window.state;
    const code = (st && st.currencyCode) || "SGD";
    const en = typeof window.isEn === "function" ? window.isEn() : true;

    const res = await window.applyFxRateForCurrency(code, { force: true, silent: true });
    if (typeof window.showToast === "function") {
      if (res?.applied && res.source !== "live") {
        window.showToast(window.getFxStatusMeta(en).text + ` · 1 ${code} = ¥${res.rate.toFixed(2)}`);
      } else if (res?.applied) {
        window.showToast(en
          ? `🔄 Live FX updated: 1 ${code} = ¥${res.rate.toFixed(2)}`
          : `🔄 最新為替を取得しました（1 ${code} = ${res.rate.toFixed(2)}円）`);
      } else {
        window.showToast(en
          ? "⚠️ Unable to fetch live FX rate (offline or API unavailable)"
          : "⚠️ 最新為替レートを取得できませんでした（オフラインまたは接続不可）");
      }
    }
    return res;
  };

  window.initLiveFxOnStartup = function() {
    const st = window.state;
    if (st && st.fxManualOverride) return;
    const code = (st && st.currencyCode) || "SGD";
    Promise.resolve(window.applyFxRateForCurrency(code, { force: false, silent: true })).catch(e => {
      console.warn("[JP Trip Planner] Startup FX fetch error:", e);
    });
  };

  window.getFxStatusMeta = function(en) {
    const isEn = typeof en === "boolean" ? en : (typeof window.isEn === "function" ? window.isEn() : true);
    const st = window.state || {};
    if (st.fxManualOverride || st.fxSource === "manual") {
      return { mode: "manual", text: isEn ? "Manual" : "手動" };
    }
    if (st.fxSource === "saved") return { mode:"saved", text:isEn?"Saved rate":"保存時のレート" };
    const updated = new Date(st.fxLastUpdated);
    if (st.fxSource === "stale" || (["live","cached"].includes(st.fxSource)
        && (!st.fxLastUpdated || !Number.isFinite(+updated) || Date.now()-updated >= FX_CACHE_TTL_MS))) {
      const date = st.fxLastUpdated && Number.isFinite(+updated)
        ? updated.toLocaleDateString(isEn?"en-GB":"ja-JP",{day:"numeric",month:"short",year:"numeric"}) : "";
      return { mode:"stale", text:[isEn?"Old rate":"古いレート",date].filter(Boolean).join(" · ") };
    }
    if (st.fxSource === "live" && st.fxLastUpdated) {
      return { mode: "live", text: (isEn ? "Live • " : "最新 • ") + formatClockHHMM(st.fxLastUpdated) };
    }
    if (st.fxSource === "cached" && st.fxLastUpdated) {
      return { mode: "cached", text: (isEn ? "Cached • " : "キャッシュ • ") + formatClockHHMM(st.fxLastUpdated) };
    }
    return { mode: "offline", text: isEn ? "Offline" : "オフライン" };
  };
})();
