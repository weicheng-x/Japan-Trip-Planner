// Google-Maps-Styled Interactive Japan Route Map, Full All-1,747 Municipality MLIT Boundaries, LOD Progressive Zoom & Place Card

(function() {
  let _locCache = { sig: "", result: null };
  let _lastDynamicMuniSig = "";
  const _muniLodCacheByNs = new Map();
  const _gazMatcherCache = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  const _gazMatchCache = new Map();

  function getGazMatcher(g) {
    if (_gazMatcherCache && _gazMatcherCache.has(g)) return _gazMatcherCache.get(g);
    const m = typeof window.compileGazetteerEntryMatcher === "function"
      ? window.compileGazetteerEntryMatcher(g.keys)
      : null;
    if (_gazMatcherCache && m) _gazMatcherCache.set(g, m);
    return m;
  }

  window.findMatchingGazetteerStops = function(rawText) {
    const rawStr = String(rawText || "");
    if (!rawStr.trim()) return [];
    const hitRaw = _gazMatchCache.get(rawStr);
    if (hitRaw) return hitRaw.slice();

    const prep = typeof window.prepareGazetteerText === "function"
      ? window.prepareGazetteerText(rawStr)
      : {
        rawLower: rawStr.toLowerCase().trim(),
        normText: rawStr.toLowerCase().trim(),
        hasNonAscii: /[^\x00-\x7F]/.test(rawStr),
        hasAscii: /[a-z0-9]/i.test(rawStr)
      };
    if (!prep.rawLower) return [];

    const hitPrep = _gazMatchCache.get(prep.rawLower);
    if (hitPrep) {
      if (_gazMatchCache.size < 2000) _gazMatchCache.set(rawStr, hitPrep);
      return hitPrep.slice();
    }

    // Prefer the longest overlapping place name (鹿児島 contains 児島, 東京都 contains 京都).
    const cjkKeys = [];
    if (prep.hasNonAscii) {
      const text = prep.rawLower.replace(/東京都/g, "東京");
      for (const entry of window.JAPAN_GAZETTEER || []) {
        for (const key of getGazMatcher(entry)?.cjkKeys || []) {
          if (key && text.includes(key)) cjkKeys.push(key);
        }
      }
      cjkKeys.sort((a, b) => b.length - a.length);
    }
    const accepted = new Set();
    let remainder = prep.rawLower.replace(/東京都/g, "東京");
    for (const key of cjkKeys) {
      if (!remainder.includes(key)) continue;
      accepted.add(key);
      remainder = remainder.split(key).join(" ");
    }
    const matches = [];
    (window.JAPAN_GAZETTEER || []).forEach(g => {
      if (g.id === prep.rawLower) {
        matches.push(g);
        return;
      }
      const matcher = getGazMatcher(g);
      if (matcher) {
        const hitCjk = prep.hasNonAscii && matcher.cjkKeys.some(k => accepted.has(k));
        const hitAscii = !hitCjk && prep.hasAscii && matcher.asciiRx && matcher.asciiRx.test(prep.normText);
        if (hitCjk || hitAscii) matches.push(g);
      } else if (g.keys.some(k => window.gazetteerKeyMatches(prep, k))) {
        matches.push(g);
      }
    });

    const hasShinAomori = matches.some(m => m.id === "shin_aomori");
    const hasExplicitAomoriCity = /(?:hakkoda|tsutanuma|jogakura|nebuta|aomori city|aomori station|八甲田|蔦沼|城ヶ倉|ねぶた|青森市|青森駅)/i.test(prep.rawLower);
    const filteredAomori = (hasShinAomori && !hasExplicitAomoriCity)
      ? matches.filter(m => m.id !== "aomori_city")
      : matches;

    const specificPrefs = new Set(filteredAomori.filter(m => !m.isPrefFallback && m.prefId).map(m => m.prefId));
    const result = filteredAomori.filter(m => !m.isPrefFallback || !specificPrefs.has(m.prefId));

    if (_gazMatchCache.size >= 2000) _gazMatchCache.clear();
    _gazMatchCache.set(prep.rawLower, result);
    if (rawStr !== prep.rawLower) _gazMatchCache.set(rawStr, result);
    return result.slice();
  };

  function planLocations(d) {
    return (d.timeSlots || []).flatMap(s => [s.locFrom,s.locTo]).filter(Boolean).join(" ");
  }

  function getStopsForDayStrict(d) {
    const regText = String((d && d.region) || "").trim();
    const regStops = (regText && typeof window.resolveLocationInputStops === "function")
      ? window.resolveLocationInputStops(regText)
      : (regText ? window.findMatchingGazetteerStops(regText) : []);

    // If user explicitly edited region (e.g. changed Kawaguchiko -> Akiu), do NOT leak old routeJp/hotel stops from another prefecture!
    if (d && d._regionOverridden && regStops.length > 0) {
      return regStops;
    }

    const routeHotelText = `${(d && d.routeJp) || ""} ${(d && d.hotel) || ""}`;
    const routeStops = window.findMatchingGazetteerStops(routeHotelText);

    if (regStops.length > 0) {
      const regPrefs = new Set(regStops.map(s => s.prefId).filter(Boolean));
      const hasSpecificReg = regStops.some(s => !s.isPrefFallback);
      const routeMentionsRegPref = routeStops.some(s => s.prefId && regPrefs.has(s.prefId));
      // If routeJp has zero mention of region's prefecture (e.g. region="Akiu" (Miyagi) while old routeJp mentions "Kawaguchiko"), keep region stops only!
      if (hasSpecificReg && !routeMentionsRegPref) {
        return regStops;
      }
      const combined = regStops.slice();
      const seen = new Set(combined.map(s => s.id));
      routeStops.forEach(s => {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          combined.push(s);
        }
      });
      return combined;
    }

    if (routeStops.length > 0) return routeStops;
    return window.findMatchingGazetteerStops(d?.routeEn || (d && planLocations(d)) || "");
  }

  window.resolveMatchedJapanLocations = function(daysArg, customLocsArg, scopeModeArg, langArg) {
    const days = Array.isArray(daysArg) ? daysArg : ((window.curData && window.curData().days) || []);
    const customLocs = Array.isArray(customLocsArg)
      ? customLocsArg
      : (Array.isArray(state.customMapLocations) ? state.customMapLocations : []);
    const scopeMode = scopeModeArg !== undefined ? scopeModeArg : (state.mapScopeMode || "schedule");
    const lang = langArg !== undefined ? langArg : (state.lang || "en");

    const sig = [
      lang,
      scopeMode,
      customLocs.join("\x01"),
      days.map(d => `${d.day}\x01${d._regionOverridden ? "1" : "0"}\x01${d.region || ""}\x01${d.routeJp || ""}\x01${d.hotel || ""}\x01${d.routeEn || planLocations(d)}`).join("\x02")
    ].join("\x03");

    if (_locCache.sig === sig && Array.isArray(_locCache.result)) {
      return { stops: _locCache.result, dayUnrecognizedByDayNum: _locCache.dayUnrecognizedByDayNum || {} };
    }

    const matchedMap = new Map();
    const tokyoStop = (window.JAPAN_GAZETTEER || []).find(g => g.id === "tokyo") || {
      id: "tokyo", geoId: "tokyo", prefId: "tokyo", cityKey: "tokyo", nameEn: "Tokyo Central", nameJa: "東京", regionKey: "Tokyo", x: 611, y: 493
    };

    const addStop = (gItem) => {
      if (gItem && !matchedMap.has(gItem.id)) {
        matchedMap.set(gItem.id, Object.assign({}, gItem));
      }
    };

    if (customLocs.length > 0) {
      customLocs.forEach((raw, idx) => {
        const q = String(raw || "").trim();
        if (!q) return;
        const foundList = typeof window.resolveLocationInputStops === "function"
          ? window.resolveLocationInputStops(q)
          : window.findMatchingGazetteerStops(q);
        if (foundList.length > 0) {
          foundList.forEach(g => addStop(g));
        } else {
          const unrecId = "unrec_custom_" + idx;
          matchedMap.set(unrecId, {
            id: unrecId, prefId: "tokyo",
            nameEn: `❗ ${raw} → Tokyo (Not recognised in Japan)`,
            nameJa: `❗ ${raw} → 東京（日本の地名として未認識）`,
            rawInput: raw, unrecognized: true, regionKey: "Tokyo",
            x: tokyoStop.x, y: tokyoStop.y
          });
        }
      });
    }

    const dayUnrecognizedByDayNum = {};
    if (!scopeMode || scopeMode === "schedule") {
      days.forEach(d => {
        const dayMatches = getStopsForDayStrict(d);
        if (dayMatches.length > 0) {
          dayUnrecognizedByDayNum[d.day] = { unrecognized: false, raw: "" };
          dayMatches.forEach(g => addStop(g));
        } else {
          const labelRaw = (d.region && d.region.trim()) ? d.region.trim() : (d.routeJp || "").trim();
          if (!labelRaw) return;
          dayUnrecognizedByDayNum[d.day] = { unrecognized: true, raw: labelRaw };
          const unrecDayId = "unrec_day_" + d.day;
          matchedMap.set(unrecDayId, {
            id: unrecDayId, prefId: "tokyo",
            nameEn: `❗ ${labelRaw} (D${d.day}) → Tokyo`,
            nameJa: `❗ ${labelRaw} (D${d.day}) → 東京`,
            rawInput: labelRaw, unrecognized: true, regionKey: "Tokyo",
            x: tokyoStop.x, y: tokyoStop.y
          });
        }
      });
    }

    const rawList = Array.from(matchedMap.values());
    const prefsWithSpecificCity = new Set(rawList.filter(s => !s.isPrefFallback && !s.unrecognized && s.prefId).map(s => s.prefId));
    const baseList = rawList.filter(s => !s.isPrefFallback || !prefsWithSpecificCity.has(s.prefId));
    const isPrefNamedGenericShi = (s) => !!(s && s.prefId && s.id === `shi_${s.prefId}_${s.prefId}`);
    const prefsWithNonGenericStop = new Set(
      baseList.filter(s => !s.isPrefFallback && !s.unrecognized && s.prefId && !isPrefNamedGenericShi(s)).map(s => s.prefId)
    );
    const list = baseList.filter(s => !isPrefNamedGenericShi(s) || !prefsWithNonGenericStop.has(s.prefId));

    _locCache = { sig, dayUnrecognizedByDayNum, result: list };
    return { stops: list, dayUnrecognizedByDayNum };
  };

  window.getMatchedJapanLocations = function() {
    return window.resolveMatchedJapanLocations().stops;
  };

  function isTokyoOnlySet(stops) {
    return stops.length > 0 && stops.every(s => s.x >= 575 && s.x <= 635 && s.y >= 468 && s.y <= 525);
  }

  function bboxToViewBox(bbox, padRatio, minSpan) {
    const [x0, y0, x1, y1] = bbox;
    const spanX = Math.max(x1 - x0, minSpan);
    const spanY = Math.max(y1 - y0, minSpan);
    const padX = Math.max(spanX * padRatio, 10);
    const padY = Math.max(spanY * padRatio, 10);
    return {
      vx: Math.max(20, Math.round(x0 - padX)),
      vy: Math.max(22, Math.round(y0 - padY)),
      vw: Math.min(915, Math.round(spanX + padX * 2)),
      vh: Math.min(950, Math.round(spanY + padY * 2))
    };
  }

  function computeDynamicViewBox(stops, activePrefId, selectedStop) {
    if (window._preserveLiveViewBox && window._liveMapViewBox) {
      const vb = window._liveMapViewBox;
      return Object.assign({}, vb, {
        modeLabelEn: selectedStop ? `Inspecting: ${selectedStop.nameEn}` : "Custom Map View",
        modeLabelJa: selectedStop ? `拡大表示：${selectedStop.nameJa}` : "カスタム表示"
      });
    }

    if (selectedStop && !activePrefId && !selectedStop.unrecognized) {
      const geoId = selectedStop.geoId || selectedStop.id;
      const cityGeo = !selectedStop.isPrefFallback && window.JAPAN_CITY_PATHS && window.JAPAN_CITY_PATHS[geoId];
      const prefGeo = window.JAPAN_PREF_PATHS && window.JAPAN_PREF_PATHS[selectedStop.prefId];
      if (cityGeo && cityGeo.bbox) {
        const vb = bboxToViewBox(cityGeo.bbox, 0.9, 55);
        return Object.assign(vb, {
          modeLabelEn: `City Boundary: ${selectedStop.nameEn}`,
          modeLabelJa: `市区町村範囲：${selectedStop.nameJa}`
        });
      }
      if (prefGeo && prefGeo.bbox) {
        const vb = bboxToViewBox(prefGeo.bbox, 0.30, 80);
        const pref = window.getPrefectureById ? window.getPrefectureById(selectedStop.prefId) : null;
        return Object.assign(vb, {
          modeLabelEn: `Prefecture Boundary: ${pref ? pref.nameEn : selectedStop.prefId}`,
          modeLabelJa: `都道府県範囲：${pref ? pref.nameJa : selectedStop.prefId}`
        });
      }
    }

    if (activePrefId) {
      const prefGeo = window.JAPAN_PREF_PATHS && window.JAPAN_PREF_PATHS[activePrefId];
      const pref = window.getPrefectureById ? window.getPrefectureById(activePrefId) : null;
      if (prefGeo && prefGeo.bbox) {
        let [minX, minY, maxX, maxY] = prefGeo.bbox;
        (stops || []).forEach(s => {
          if (s.x < minX) minX = s.x;
          if (s.y < minY) minY = s.y;
          if (s.x > maxX) maxX = s.x;
          if (s.y > maxY) maxY = s.y;
        });
        const vb = bboxToViewBox([minX, minY, maxX, maxY], 0.22, 58);
        const cnt = (stops || []).length;
        return Object.assign(vb, {
          modeLabelEn: cnt > 0
            ? `Prefecture Zoom: ${pref ? pref.nameEn : activePrefId} (${cnt} ${cnt === 1 ? "stop" : "stops"})`
            : `Prefecture Zoom: ${pref ? pref.nameEn : activePrefId} (Explore)`,
          modeLabelJa: cnt > 0
            ? `都道府県拡大：${pref ? pref.nameJa : activePrefId}（${cnt}地点）`
            : `都道府県拡大：${pref ? pref.nameJa : activePrefId}`
        });
      }
    }

    if (!stops.length || state.manualMapZoom === "allJapan") {
      return { vx: 26, vy: 28, vw: 895, vh: 922, modeLabelEn: "Nationwide Japan (Hokkaido to Okinawa)", modeLabelJa: "日本全域（北海道〜沖縄）" };
    }
    if (state.manualMapZoom === "tokyoOnly") {
      return { vx: 572, vy: 472, vw: 62, vh: 52, modeLabelEn: "Greater Tokyo & Tokyo Bay", modeLabelJa: "東京・首都圏クローズアップ" };
    }
    if (state.manualMapZoom === "tokyoOkinawa") {
      return { vx: 30, vy: 452, vw: 615, vh: 500, modeLabelEn: "Tokyo to Okinawa & Yaeyama Corridor", modeLabelJa: "東京〜沖縄・八重山 広域レンジ" };
    }
    if (isTokyoOnlySet(stops)) {
      return { vx: 572, vy: 472, vw: 62, vh: 52, modeLabelEn: "Auto-Zoom: Greater Tokyo Only", modeLabelJa: "自動ズーム：東京・首都圏のみ" };
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    stops.forEach(s => {
      if (s.x < minX) minX = s.x;
      if (s.x > maxX) maxX = s.x;
      if (s.y < minY) minY = s.y;
      if (s.y > maxY) maxY = s.y;
    });
    const box = bboxToViewBox([minX, minY, maxX, maxY], 0.28, 78);
    const firstStop = stops[0];
    const lastStop = stops[stops.length - 1];
    return Object.assign(box, {
      modeLabelEn: stops.length === 1
        ? `Auto-Zoom: ${firstStop.nameEn}`
        : `Auto-Fit (${stops.length} Stops): ${firstStop.nameEn} ↔ ${lastStop.nameEn}`,
      modeLabelJa: stops.length === 1
        ? `自動ズーム：${firstStop.nameJa}`
        : `自動フィット（${stops.length}拠点）：${firstStop.nameJa} ↔ ${lastStop.nameJa}`
    });
  }

  function layoutMapLabels(stops, box, rHub, fontSz, en) {
    const placed = [];
    stops.forEach(s => {
      const rObs = rHub * 1.15;
      placed.push({ x0: s.x - rObs, x1: s.x + rObs, y0: s.y - rObs, y1: s.y + rObs });
    });
    const charW = en ? fontSz * 0.56 : fontSz * 0.92;
    const labelH = fontSz * 1.25;
    const padX = fontSz * 0.65;
    const makeRect = (txVal, tyVal, anchorVal, estW) => {
      const x0 = anchorVal === "start" ? txVal : (txVal - estW);
      const x1 = anchorVal === "start" ? (txVal + estW) : txVal;
      return { x0: x0 - padX, x1: x1 + padX, y0: tyVal - labelH * 0.85, y1: tyVal + labelH * 0.3 };
    };
    const overlaps = (r) => placed.some(p => r.x0 < p.x1 && r.x1 > p.x0 && r.y0 < p.y1 && r.y1 > p.y0);

    return stops.map((s) => {
      const routeNum = (typeof s._routeIdx === "number" ? s._routeIdx : 0) + 1;
      const rawText = `${routeNum}. ${(en ? s.nameEn : s.nameJa) || ""}`;
      const estW = Math.max(fontSz * 3.5, rawText.length * charW + fontSz * 0.6);
      const rightX = s.x + rHub * 1.45;
      const leftX = s.x - rHub * 1.45;
      const preferRight = s.x < box.vx + box.vw * 0.54;
      let anchor = preferRight ? "start" : "end";
      let tx = anchor === "start" ? rightX : leftX;
      const baseTy = s.y + fontSz * 0.35 + (s.unrecognized ? fontSz * 1.15 : 0);

      if (anchor === "start" && tx + estW > box.vx + box.vw * 0.96) {
        anchor = "end";
        tx = leftX;
      } else if (anchor === "end" && tx - estW < box.vx + box.vw * 0.04) {
        anchor = "start";
        tx = rightX;
      }

      const dyStep = fontSz * 1.28;
      const minY = box.vy + fontSz * 1.25;
      const maxY = box.vy + box.vh - fontSz * 0.55;
      let bestCandidate = { anchor, tx, ty: Math.max(minY, Math.min(maxY, baseTy)) };
      let foundClean = false;

      const sideOrder = anchor === "start"
        ? [{ a: "start", x: rightX }, { a: "end", x: leftX }]
        : [{ a: "end", x: leftX }, { a: "start", x: rightX }];

      for (let ring = 0; ring <= 8 && !foundClean; ring++) {
        const offsets = ring === 0 ? [0] : [ring, -ring];
        for (const off of offsets) {
          if (foundClean) break;
          const tryY = Math.max(minY, Math.min(maxY, baseTy + off * dyStep));
          for (const side of sideOrder) {
            if (side.a === "start" && side.x + estW > box.vx + box.vw * 0.98) continue;
            if (side.a === "end" && side.x - estW < box.vx + box.vw * 0.02) continue;
            const rect = makeRect(side.x, tryY, side.a, estW);
            if (!overlaps(rect)) {
              bestCandidate = { anchor: side.a, tx: side.x, ty: tryY };
              placed.push(rect);
              foundClean = true;
              break;
            }
          }
        }
      }
      bestCandidate.crowded = !foundClean;
      return bestCandidate;
    });
  }

  // Shared Progressive Level-of-Detail (LOD) Municipalities Layer for both Overview Map & Wizard Map Picker
  window.renderMunicipalityLodLayer = function(opts) {
    const cfg = opts || {};
    const box = cfg.box;
    const en = !!cfg.en;
    const focusedPrefId = cfg.focusedPrefId || null;
    if (!box || (box.vw >= 295 && !focusedPrefId)) return { html: "", sig: "none" };

    const prefPaths = window.JAPAN_PREF_PATHS || {};
    const munisByPref = window.JAPAN_MUNIS_BY_PREF || window.JAPAN_CITIES_BY_PREF || {};
    const xMin = box.vx - box.vw * 0.12;
    const xMax = box.vx + box.vw * 1.12;
    const yMin = box.vy - box.vh * 0.12;
    const yMax = box.vy + box.vh * 1.12;

    const visPrefs = [];
    if (box.vw >= 295 && focusedPrefId && prefPaths[focusedPrefId]) {
      visPrefs.push(focusedPrefId);
    } else {
      Object.keys(prefPaths).forEach(pId => {
        const b = prefPaths[pId].bbox;
        if (b && b[2] >= xMin && b[0] <= xMax && b[3] >= yMin && b[1] <= yMax) {
          visPrefs.push(pId);
        }
      });
    }
    if (visPrefs.length === 0) return { html: "", sig: "empty" };

    const ns = cfg.cacheNamespace || "default";
    const lodTier = box.vw < 45 ? 4 : (box.vw < 85 ? 3 : (box.vw < 145 ? 2 : 1));
    const sigExtra = cfg.sigExtra ? `|${cfg.sigExtra}` : "";
    const sig = `${ns}|${visPrefs.sort().join(",")}|${lodTier}|${Math.round(box.vx / 20)},${Math.round(box.vy / 20)}${sigExtra}|${en ? "en" : "ja"}`;
    const nsCache = _muniLodCacheByNs.get(ns);
    if (nsCache && nsCache.sig === sig && nsCache.res) return nsCache.res;

    const polyStroke = Math.max(0.14, Math.min(cfg.maxStroke || 0.62, box.vw / (cfg.strokeDivisor || 250))).toFixed(2);
    const lblSizeNum = Math.max(0.95, Math.min(4.0, box.vw / 46));
    const lblSize = lblSizeNum.toFixed(2);
    const lblStroke = (lblSizeNum * 0.30).toFixed(2);

    const polys = [];
    const labelCandidates = [];
    const seenIds = new Set();
    const tier3Div = cfg.tier3AreaDivisor || 1400;

    visPrefs.forEach(pId => {
      const list = munisByPref[pId] || [];
      const prefObj = window.getPrefectureById ? window.getPrefectureById(pId) : null;
      const prefTitle = prefObj ? (en ? prefObj.nameEn : prefObj.nameJa) : pId;
      list.forEach((muni, idx) => {
        const gId = muni.geoId || muni.id;
        if (!gId || seenIds.has(gId)) return;
        const geo = window.JAPAN_CITY_PATHS && window.JAPAN_CITY_PATHS[gId];
        if (!geo || !geo.d || !geo.bbox) return;
        const b = geo.bbox;
        if (b[2] < xMin || b[0] > xMax || b[3] < yMin || b[1] > yMax) return;
        seenIds.add(gId);

        const dispLabel = en ? (muni.rawNameEn || muni.nameEn) : (muni.rawNameJa || muni.nameJa);
        polys.push(cfg.buildPathHtml({ muni, gId, prefId: pId, geo, dispLabel, prefTitle, polyStroke }));

        const cx = geo.cx;
        const cy = geo.cy;
        if (cx >= box.vx - box.vw * 0.05 && cx <= box.vx + box.vw * 1.05 && cy >= box.vy - box.vh * 0.05 && cy <= box.vy + box.vh * 1.05) {
          const areaEst = Math.max(0.1, (b[2] - b[0]) * (b[3] - b[1]));
          const isCityOrWard = muni.isShi || muni.muniType === "ward";
          const isCapitalOrMajor = idx < 4;
          const areaCutoff = lodTier === 4 ? 0 : (lodTier === 3 ? (box.vw * box.vw) / tier3Div : (box.vw * box.vw) / 340);
          if (lodTier >= 4 || (lodTier >= 3 && (isCityOrWard || areaEst > areaCutoff)) || isCapitalOrMajor || (lodTier >= 2 && isCityOrWard) || areaEst > areaCutoff) {
            labelCandidates.push({
              gId,
              name: dispLabel,
              cx,
              cy,
              prio: (isCapitalOrMajor ? 400 : 0) + (isCityOrWard ? 160 : 0) + areaEst
            });
          }
        }
      });
    });

    labelCandidates.sort((a, b) => b.prio - a.prio);
    const labelCaps = cfg.maxLabelsByTier || { 4: 180, 3: 95, 2: 45, 1: 18 };
    const maxLabels = labelCaps[lodTier] || 18;
    const minDistX = lblSizeNum * (lodTier === 4 ? 3.2 : (lodTier === 3 ? 4.4 : 6.0));
    const minDistY = lblSizeNum * (lodTier === 4 ? 1.15 : 1.40);
    const accepted = [];
    const labelsHtml = [];

    for (let i = 0; i < labelCandidates.length && accepted.length < maxLabels; i++) {
      const c = labelCandidates[i];
      if (accepted.some(a => Math.abs(a.cx - c.cx) < minDistX && Math.abs(a.cy - c.cy) < minDistY)) continue;
      accepted.push(c);
      labelsHtml.push(`<text class="gmaps-muni-label" x="${c.cx}" y="${c.cy}" text-anchor="middle" font-size="${lblSize}" style="stroke-width:${lblStroke}px;">${window.escapeHtml(c.name)}</text>`);
    }

    const out = {
      html: polys.join("") + labelsHtml.join(""),
      sig
    };
    _muniLodCacheByNs.set(ns, { sig, res: out });
    return out;
  };

  window.buildDynamicCityLayerContent = function(box, en, focusedPrefId) {
    return window.renderMunicipalityLodLayer({
      cacheNamespace: "overview",
      box,
      en,
      focusedPrefId,
      maxStroke: 0.62,
      strokeDivisor: 250,
      tier3AreaDivisor: 1400,
      maxLabelsByTier: { 4: 180, 3: 95, 2: 45, 1: 18 },
      buildPathHtml: ({ gId, prefId, geo, dispLabel, prefTitle, polyStroke }) =>
        `<path class="gmaps-muni-poly" data-geo-id="${window.escapeAttr(gId)}" data-pref-id="${window.escapeAttr(prefId)}" d="${geo.d}" stroke-width="${polyStroke}" stroke-linejoin="round" onclick="selectMapCityGeo(this.dataset.geoId)"><title>${window.escapeHtml(`${dispLabel} (${prefTitle})`)}</title></path>`
    });
  };

  window.updateDynamicCityLayerForViewBox = function(svgEl) {
    if (!svgEl) return;
    const layer = svgEl.querySelector ? svgEl.querySelector("#gmapsDynamicMuniLayer") : null;
    if (!layer) return;
    const raw = svgEl.getAttribute("viewBox") || "";
    const parts = raw.trim().split(/\s+/).map(Number);
    if (parts.length !== 4 || parts.some(n => isNaN(n))) return;
    const box = { vx: parts[0], vy: parts[1], vw: parts[2], vh: parts[3] };
    const en = window.isEn();
    const res = window.buildDynamicCityLayerContent(box, en, state.focusedPrefId || null);
    if (res.sig !== _lastDynamicMuniSig) {
      _lastDynamicMuniSig = res.sig;
      layer.innerHTML = res.html;
    }
  };


  window._mapGeo = {
    getStopsForDayStrict,
    computeDynamicViewBox,
    layoutMapLabels,
    setLastDynamicMuniSig: (s) => { _lastDynamicMuniSig = s; }
  };
})();
