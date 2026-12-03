// Regional Gourmet, Transit & Guide Sync Service + Tabelog URL Resolver (v3.0.0)
// Prioritizes matching City Catalogs (80 sightseeing hubs) and falls back to 47 Prefecture Catalogs.

(function() {
  let _areaToTabelogRegexes = null;
  function getAreaToTabelogRegexes() {
    if (!_areaToTabelogRegexes) {
      const slugMap = window.AREA_TO_TABELOG_SLUG || {};
      _areaToTabelogRegexes = Object.entries(slugMap).map(([key, slug]) => [
        new RegExp(`(?:^|[^a-z])${key}(?:$|[^a-z])`),
        slug
      ]);
    }
    return _areaToTabelogRegexes;
  }

  function resolvePrefSlugFromMeta(prefId, areaText) {
    if (prefId && window.getPrefectureById) {
      const p = window.getPrefectureById(prefId);
      if (p && p.tabelogSlug) return p.tabelogSlug;
    }
    const raw = String(areaText || "");
    if (!raw.trim()) return "";
    if (typeof window.findMatchingGazetteerStops === "function") {
      const hits = window.findMatchingGazetteerStops(raw);
      const bestStop = hits.find(g => !g.isPrefFallback && g.prefId) || hits.find(g => g.prefId);
      if (bestStop) {
        const p = window.getPrefectureById ? window.getPrefectureById(bestStop.prefId) : null;
        return (p && p.tabelogSlug) || bestStop.prefId;
      }
    }
    const low = raw.toLowerCase();
    const norm = typeof window.normalizeJapanRomaji === "function" ? window.normalizeJapanRomaji(low) : low;
    const areaRegexes = getAreaToTabelogRegexes();
    for (let i = 0; i < areaRegexes.length; i++) {
      const [re, slug] = areaRegexes[i];
      if (re.test(low) || re.test(norm)) return slug;
    }
    if (typeof window.resolveLocationInputStops === "function") {
      const resolved = window.resolveLocationInputStops(raw);
      if (resolved[0] && resolved[0].prefId) {
        const p = window.getPrefectureById ? window.getPrefectureById(resolved[0].prefId) : null;
        return (p && p.tabelogSlug) || resolved[0].prefId;
      }
    }
    return "";
  }

  function cleanVenueQuery(placeName) {
    const q = String(placeName || "")
      .split("/")[0]
      .split("／")[0]
      .split("+")[0]
      .split("&")[0]
      .split("・")[0]
      .replace(/\([^)]*\)/g, "")
      .replace(/（[^）]*）/g, "")
      .trim();
    return q || String(placeName || "").trim();
  }

  window.buildTabelogSearchUrl = function(placeName, areaName, isJa, prefId) {
    const q = cleanVenueQuery(placeName);
    const slug = resolvePrefSlugFromMeta(prefId, placeName) || resolvePrefSlugFromMeta(prefId, areaName);
    if (!q) {
      if (slug) return isJa ? `https://tabelog.com/${slug}/` : `https://tabelog.com/en/${slug}/`;
      return isJa ? "https://tabelog.com/" : "https://tabelog.com/en/";
    }
    if (slug) {
      return isJa
        ? `https://tabelog.com/${slug}/rstLst/?vs=1&sw=${encodeURIComponent(q)}`
        : `https://tabelog.com/en/${slug}/rstLst/?sw=${encodeURIComponent(q)}`;
    }
    const combined = areaName ? `${q} ${String(areaName).split("/")[0].trim()}` : q;
    return isJa
      ? `https://tabelog.com/rstLst/?vs=1&sw=${encodeURIComponent(combined)}`
      : `https://tabelog.com/en/rstLst/?sw=${encodeURIComponent(combined)}`;
  };

  window.resolveTabelogUrlForItem = function(item, isJa) {
    if (!item) return "";
    const raw = String((isJa ? (item.tabelogUrlJa || item.tabelogUrl) : (item.tabelogUrl || item.tabelogUrlJa)) || "").trim();
    if (raw && /^https?:\/\/(?:[a-z0-9-]+\.)?tabelog\.com\//i.test(raw)) {
      return raw;
    }
    return window.buildTabelogSearchUrl(item.place || "", item.region || "", !!isJa, item.prefId || "");
  };

  function getPackByRef(ref) {
    if (!ref) return null;
    if (ref.type === "city") return (window.CITY_CATALOGS && window.CITY_CATALOGS[ref.key]) || null;
    if (ref.type === "pref") return (window.PREFECTURE_CATALOGS && window.PREFECTURE_CATALOGS[ref.key]) || null;
    return null;
  }

  function localizeFoodEntry(it, isJa, idVal) {
    return {
      id: idVal,
      prefId: it.prefId || "",
      cityKey: it.cityKey || "",
      region: isJa ? (it.regionJa || it.regionEn) : (it.regionEn || it.regionJa),
      dish: isJa ? (it.dishJa || it.dishEn) : (it.dishEn || it.dishJa),
      place: isJa ? (it.placeJa || it.placeEn) : (it.placeEn || it.placeJa),
      url: it.url || "",
      tabelogUrl: window.resolveTabelogUrlForItem({
        place: isJa ? (it.placeJa || it.placeEn) : (it.placeEn || it.placeJa),
        region: isJa ? (it.regionJa || it.regionEn) : (it.regionEn || it.regionJa),
        prefId: it.prefId || "",
        tabelogUrl: it.tabelogUrl || "",
        tabelogUrlJa: it.tabelogUrlJa || ""
      }, isJa),
      tabelogScore: it.score || "★ 3.55",
      transitLevel: it.transitLevel || "easy",
      transitText: isJa ? (it.transitJa || it.transitEn) : (it.transitEn || it.transitJa),
      sourceTag: isJa ? (it.tagJa || it.tagEn) : (it.tagEn || it.tagJa),
      note: isJa ? (it.noteJa || it.noteEn) : (it.noteEn || it.noteJa),
      tried: false
    };
  }

  function localizeAccessEntry(it, isJa, idVal) {
    return {
      id: idVal,
      prefId: it.prefId || "",
      cityKey: it.cityKey || "",
      area: isJa ? (it.areaJa || it.areaEn) : (it.areaEn || it.areaJa),
      day: isJa ? (it.dayJa || it.dayEn) : (it.dayEn || it.dayJa),
      place: isJa ? (it.placeJa || it.placeEn) : (it.placeEn || it.placeJa),
      url: it.url || "",
      note: isJa ? (it.noteJa || it.noteEn) : (it.noteEn || it.noteJa),
      isExisting: it.isExisting !== false
    };
  }

  function localizeGuideEntry(it, isJa, idVal) {
    return {
      id: idVal,
      prefId: it.prefId || "",
      cityKey: it.cityKey || "",
      area: isJa ? (it.areaJa || it.areaEn) : (it.areaEn || it.areaJa),
      day: isJa ? (it.dayJa || it.dayEn) : (it.dayEn || it.dayJa),
      location: isJa ? (it.locJa || it.locEn) : (it.locEn || it.locJa),
      url: it.url || "",
      note: isJa ? (it.noteJa || it.noteEn) : (it.noteEn || it.noteJa),
      isExisting: true
    };
  }

  function buildListsFromPacks(packs, idBase) {
    const foodEn = [], foodJa = [], accEn = [], accJa = [], gEn = [], gJa = [];
    const seenFood = new Set(), seenAcc = new Set(), seenG = new Set();
    const numBase = typeof idBase === "number" ? idBase : 0;
    const strTag = typeof idBase === "number" ? `sync_${idBase}` : "cat";
    packs.forEach(p => {
      if (!p) return;
      (p.food || []).forEach(it => {
        const k = `${it.dishEn}|${it.placeEn}`;
        if (seenFood.has(k)) return;
        seenFood.add(k);
        const fid = numBase + foodEn.length + 1;
        foodEn.push(localizeFoodEntry(it, false, fid));
        foodJa.push(localizeFoodEntry(it, true, fid));
      });
      (p.access || []).forEach(it => {
        const k = `${it.placeEn}|${it.areaEn}`;
        if (seenAcc.has(k)) return;
        seenAcc.add(k);
        const aid = `acc_${strTag}_${accEn.length + 1}`;
        accEn.push(localizeAccessEntry(it, false, aid));
        accJa.push(localizeAccessEntry(it, true, aid));
      });
      (p.guides || []).forEach(it => {
        const k = `${it.locEn}|${it.areaEn}`;
        if (seenG.has(k)) return;
        seenG.add(k);
        const gid = `gd_${strTag}_${gEn.length + 1}`;
        gEn.push(localizeGuideEntry(it, false, gid));
        gJa.push(localizeGuideEntry(it, true, gid));
      });
    });
    return {
      food: { en: foodEn, ja: foodJa },
      access: { en: accEn, ja: accJa },
      guides: { en: gEn, ja: gJa }
    };
  }

  function resolvePacksForLegacyKeys(keys) {
    const legacyMap = window.LEGACY_KEY_TO_PACKS || {};
    const seen = new Set();
    const packs = [];
    (keys || []).forEach(k => {
      const refs = legacyMap[k];
      if (refs) {
        refs.forEach(r => {
          const p = getPackByRef(r);
          if (p && !seen.has(p)) { seen.add(p); packs.push(p); }
        });
        return;
      }
      if (window.CITY_CATALOGS && window.CITY_CATALOGS[k]) {
        const p = window.CITY_CATALOGS[k];
        if (!seen.has(p)) { seen.add(p); packs.push(p); }
      } else if (window.PREFECTURE_CATALOGS && window.PREFECTURE_CATALOGS[k]) {
        const p = window.PREFECTURE_CATALOGS[k];
        if (!seen.has(p)) { seen.add(p); packs.push(p); }
      }
    });
    return packs;
  }

  window.buildGourmetListFromLocations = function(locKeys) {
    return buildListsFromPacks(resolvePacksForLegacyKeys(locKeys)).food;
  };

  window.buildAccessListFromKeys = function(keys) {
    return buildListsFromPacks(resolvePacksForLegacyKeys(keys)).access;
  };

  window.buildGuidesListFromKeys = function(keys) {
    return buildListsFromPacks(resolvePacksForLegacyKeys(keys)).guides;
  };

  window.detectCatalogPacksFromSchedule = function(daysEnArg, daysJaArg) {
    const cityKeys = [];
    const cityKeySet = new Set();
    const cityMatchedPrefs = new Set();
    const allMatchedPrefs = [];
    const prefSeen = new Set();

    const daysEn = Array.isArray(daysEnArg) ? daysEnArg : ((state.dataEn && Array.isArray(state.dataEn.days)) ? state.dataEn.days : []);
    const daysJa = Array.isArray(daysJaArg) ? daysJaArg : ((state.dataJa && Array.isArray(state.dataJa.days)) ? state.dataJa.days : []);
    const maxLen = Math.max(daysEn.length, daysJa.length);

    for (let i = 0; i < maxLen; i++) {
      const de = daysEn[i];
      const dj = daysJa[i];
      const rawText = [
        de && de.region, de && de.hotel, de && de.routeJp, de && de.routeEn,
        dj && dj.region, dj && dj.hotel, dj && dj.routeJp, dj && dj.routeEn
      ].filter(Boolean).join(" | ");
      if (!rawText || typeof window.findMatchingGazetteerStops !== "function") continue;

      const regRaw = (de && de.region) || (dj && dj.region) || "";
      const regExplicit = (regRaw && typeof window.resolveLocationInputStops === "function")
        ? window.resolveLocationInputStops(regRaw)
        : [];
      const gazMatches = window.findMatchingGazetteerStops(rawText);
      let matchedStops = gazMatches;
      if (regExplicit && regExplicit.length > 0) {
        const regPrefs = new Set(regExplicit.map(s => s.prefId).filter(Boolean));
        const gazSharesPref = gazMatches.some(s => s.prefId && regPrefs.has(s.prefId));
        if ((de && de._regionOverridden) || !gazSharesPref) {
          matchedStops = regExplicit;
        }
      }
      matchedStops.forEach(stop => {
        if (stop.prefId && !prefSeen.has(stop.prefId)) {
          prefSeen.add(stop.prefId);
          allMatchedPrefs.push(stop.prefId);
        }
        if (!stop.isPrefFallback && stop.cityKey && window.CITY_CATALOGS && window.CITY_CATALOGS[stop.cityKey]) {
          if (!cityKeySet.has(stop.cityKey)) {
            cityKeySet.add(stop.cityKey);
            cityKeys.push(stop.cityKey);
          }
          if (stop.prefId) cityMatchedPrefs.add(stop.prefId);
        }
      });
    }

    const packs = [];
    const fallbackPrefIds = [];
    cityKeys.forEach(ck => {
      const p = window.CITY_CATALOGS[ck];
      if (p) packs.push(p);
    });
    allMatchedPrefs.forEach(prefId => {
      if (!cityMatchedPrefs.has(prefId)) {
        const pp = window.PREFECTURE_CATALOGS && window.PREFECTURE_CATALOGS[prefId];
        if (pp) {
          packs.push(pp);
          fallbackPrefIds.push(prefId);
        }
      }
    });

    if (!packs.length && window.CITY_CATALOGS && window.CITY_CATALOGS.tokyo) {
      packs.push(window.CITY_CATALOGS.tokyo);
      cityKeys.push("tokyo");
    }

    return { packs, cityKeys, fallbackPrefIds, allMatchedPrefs };
  };

  window.syncRegionalCatalogsFromSchedule = function() {
    const en = state.lang === "en";
    if (typeof window.pushUndoSnapshot === "function") {
      window.pushUndoSnapshot(en ? "Sync Gourmet, Metro & Guides from Schedule" : "旅程からグルメ・路線図・観光ガイドを同期");
    }
    const detected = window.detectCatalogPacksFromSchedule();
    const syncStamp = Date.now();
    const built = buildListsFromPacks(detected.packs, syncStamp);

    const mergeList = (targetList, items, keyFn, enrichFn) => {
      const existing = new Map();
      targetList.forEach(it => existing.set(keyFn(it).toLowerCase(), it));
      let added = 0;
      items.forEach(it => {
        const k = keyFn(it).toLowerCase();
        if (!existing.has(k)) {
          targetList.push({ ...it });
          existing.set(k, it);
          added++;
        } else if (enrichFn) {
          enrichFn(existing.get(k), it);
        }
      });
      return added;
    };

    let addF = 0, addA = 0, addG = 0;
    [
      { dataObj: state.dataEn, key: "en" },
      { dataObj: state.dataJa, key: "ja" }
    ].forEach(({ dataObj, key: l }) => {
      if (!dataObj) return;
      if (!Array.isArray(dataObj.food)) dataObj.food = [];
      if (!Array.isArray(dataObj.access)) dataObj.access = [];
      if (!Array.isArray(dataObj.guides)) dataObj.guides = [];

      addF += mergeList(
        dataObj.food,
        built.food[l],
        x => `${x.dish}|${x.place}`,
        (cur, fresh) => {
          if (!cur.prefId && fresh.prefId) cur.prefId = fresh.prefId;
          if (!cur.tabelogUrl || !cur.tabelogUrl.includes("tabelog.com")) cur.tabelogUrl = fresh.tabelogUrl;
        }
      );
      addA += mergeList(
        dataObj.access,
        built.access[l],
        x => `${x.place}|${x.area}`,
        (cur, fresh) => { if (!cur.prefId && fresh.prefId) cur.prefId = fresh.prefId; }
      );
      addG += mergeList(
        dataObj.guides,
        built.guides[l],
        x => `${x.location}|${x.area}`,
        (cur, fresh) => { if (!cur.prefId && fresh.prefId) cur.prefId = fresh.prefId; }
      );
    });

    state.activeFoodKey = "ALL";
    state.activeAccessKey = "ALL";
    state.activeGuideKey = "ALL";

    if (typeof window.saveState === "function") window.saveState();
    if (typeof window.refreshActiveViews === "function") window.refreshActiveViews();

    const cityCnt = detected.cityKeys.length;
    const prefCnt = detected.fallbackPrefIds.length;
    const msg = (addF + addA + addG) > 0
      ? (en ? `✨ Synced from schedule (${cityCnt} city, ${prefCnt} prefecture packs): +${Math.round(addF / 2)} gourmet, +${Math.round(addA / 2)} transit, +${Math.round(addG / 2)} guides!`
          : `✨ 旅程から同期完了（都市${cityCnt}・都道府県${prefCnt}）：グルメ+${Math.round(addF / 2)}、路線図+${Math.round(addA / 2)}、ガイド+${Math.round(addG / 2)}！`)
      : (en ? `✅ Gourmet, Metro & Guides already match all scheduled cities/prefectures (${cityCnt} city, ${prefCnt} pref packs).`
          : `✅ 旅程上の全都市・都道府県データはすでに同期済みです（都市${cityCnt}・県${prefCnt}）。`);
    if (typeof window.showToast === "function") window.showToast(msg);
    return {
      foodAdded: Math.round(addF / 2),
      accessAdded: Math.round(addA / 2),
      guidesAdded: Math.round(addG / 2),
      detected
    };
  };
})();
