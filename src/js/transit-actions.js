(function() {
  window.addDayTransitLeg = function(dayIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const en = window.isEn();
    const activeDays = window.curData().days || [];
    const d = activeDays[dayIdx];
    if (!d) return;
    const inp = document.getElementById(`newLegInput_${d.day}`);
    const kindSel = document.getElementById(`newLegKind_${d.day}`);
    const fareInp = document.getElementById(`newLegFare_${d.day}`);
    let text = inp ? inp.value.trim() : "";
    if (!text) return;

    const explicitKind = kindSel ? kindSel.value : "auto";
    const typedFare = fareInp ? Math.max(0, Math.round(Number(fareInp.value) || 0)) : 0;
    const parsed0 = typeof window.parseTransitLegMeta === "function"
      ? window.parseTransitLegMeta(text, explicitKind)
      : { fare: 0, kind: "nonJr" };
    const fare = typedFare || parsed0.fare;
    const kind = parsed0.kind;

    if (typedFare > 0 && parsed0.fare === 0) {
      text = `${text} (¥${typedFare.toLocaleString()})`;
    }
    if (explicitKind === "jr" && !/\[jr\]/i.test(text) && typeof window.parseTransitLegMeta === "function" && window.parseTransitLegMeta(text, "auto").kind !== "jr") {
      text = `[JR] ${text}`;
    } else if (explicitKind === "nonJr" && !/\[non-jr\]/i.test(text) && typeof window.parseTransitLegMeta === "function" && window.parseTransitLegMeta(text, "auto").kind !== "nonJr") {
      text = `[Non-JR] ${text}`;
    }

    window.pushUndoSnapshot("Add transit leg");
    const source = state.dataEn.days[dayIdx];
    const needsReview = (!explicitKind || explicitKind==="auto") && kind==="nonJr" &&
      !/non-jr|metro|subway|bus|taxi|tram|ropeway|monorail|ferry|keikyu|odakyu|nankai|tobu|地下鉄|バス|タクシー|京急|小田急|南海|東武|私鉄/i.test(text);
    window.editTransitLeg(source, state.syncedLocalTransit, null, {
      fare, kind, operator:text.toLowerCase(), ...(needsReview ? {needsReview:true} : {})
    });
    for (const day of [source, state.dataJa.days[dayIdx]]) {
      if (!day) continue;
      if (!Array.isArray(day.legs)) day.legs = [];
      day.legs.push(text);
    }
    if (state.syncedPass) window.syncRailFaresToBudget({ force: true, silent: true, selection: state.syncedPass });
    else window.projectDayFacts(source, state.dataJa.days[dayIdx]);
    if (inp) inp.value = "";
    if (fareInp) fareInp.value = "";
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en
      ? (fare > 0 ? `🚆 Added ${kind === "jr" ? "JR" : "Non-JR"} leg (+${window.fmtJpy(fare)}) to Day ${d.day}` : `🚆 Added transit leg to Day ${d.day}`)
      : (fare > 0 ? `🚆 Day ${d.day} に移動区間（+${window.fmtJpy(fare)}）を追加しました` : `🚆 Day ${d.day} に移動区間を追加しました`));
  };

  window.removeDayTransitLeg = function(dayIdx, legIdx, evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const en = window.isEn();
    const activeDays = window.curData().days || [];
    const d = activeDays[dayIdx];
    if (!d || !Array.isArray(d.legs)) return;

    const source = state.dataEn.days[dayIdx];
    if (!Number.isInteger(legIdx) || legIdx < 0 || legIdx >= source.legs.length) return;
    window.pushUndoSnapshot("Remove transit leg");
    window.editTransitLeg(source, state.syncedLocalTransit, legIdx);
    source.legs.splice(legIdx, 1);
    const other = state.dataJa.days[dayIdx];
    if (other?.legs) other.legs.splice(legIdx, 1);
    if (state.syncedPass) window.syncRailFaresToBudget({ force: true, silent: true, selection: state.syncedPass });
    else window.projectDayFacts(source, state.dataJa.days[dayIdx]);
    window.saveState();
    window.refreshActiveViews();
    window.showToast(en ? "🗑️ Removed transit leg" : "🗑️ 移動区間を削除しました");
  };

})();
