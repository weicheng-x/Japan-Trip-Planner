// Resolve text to offline gazetteer entries independently of the visible map.
(function() {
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
    // The Kirishima trailhead and Takachiho Gorge are in different prefectures.
    const rawStr = String(rawText || "").replace(/takachiho[\s-]*(?:gawara|kawara)|高千穂河原/ig,"Kirishima");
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
})();
