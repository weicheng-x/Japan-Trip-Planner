// Both itinerary views share the same reorder semantics. Compact slots are
// nested inside draggable days, so resolve the closest matching row once.
(function() {
  let armed, source, hover;
  function disarm() {
    if (armed) armed.draggable=false;
    armed=null;
  }
  function clearHover() {
    hover?.classList.remove("drag-over-top","drag-over-bottom","drag-over-pill","slot-drag-over-top","slot-drag-over-bottom");
    hover=null;
  }
  function finish() {
    clearHover();
    disarm();
    source?.classList.remove("dragging","slot-dragging");
    source=null;
  }
  document.addEventListener("mousedown", e=>{
    const handle=e.target.closest?.(".day-drag-handle,.hourly-drag-handle");
    const row=handle?.closest("[data-reorder]");
    if (row && !row.draggable) {
      armed=row;
      row.draggable=true;
    }
  });
  document.addEventListener("mouseup",disarm);
  document.addEventListener("dragend",finish);
  document.addEventListener("dragstart", e=>{
    if (!e.target.matches?.("[data-reorder]")) return;
    const row=source=e.target;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed="move";
      e.dataTransfer.setData("text/plain",row.dataset.slotIdx ?? row.dataset.dayIdx);
    }
    setTimeout(()=>{
      if (source===row) row.classList.add(row.dataset.reorder==="slot"?"slot-dragging":"dragging");
    },0);
  });
  function destination(e) {
    if (!source) return;
    const {reorder,dayIdx}=source.dataset;
    const row=e.target.closest?.(reorder==="day"?'[data-reorder="day"]':'[data-reorder="slot"]');
    if (!row || row===source || (reorder==="slot" && row.dataset.dayIdx!==dayIdx)) return;
    return row;
  }
  document.addEventListener("dragleave",e=>{
    if (hover && !hover.contains(e.relatedTarget)) clearHover();
  });
  document.addEventListener("dragover",e=>{
    const row=destination(e);
    if (!row) return clearHover();
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect="move";
    if (e.clientY<100) window.scrollBy?.(0,-14);
    else if (e.clientY>window.innerHeight-90) window.scrollBy?.(0,14);
    if (hover===row) return;
    clearHover();
    hover=row;
    if (row.matches(".day-jump-btn")) return row.classList.add("drag-over-pill");
    const slot=source.dataset.reorder==="slot";
    const key=slot?"slotIdx":"dayIdx";
    const edge=+source.dataset[key]<+row.dataset[key]?"bottom":"top";
    row.classList.add((slot?"slot-":"")+"drag-over-"+edge);
  });
  document.addEventListener("drop",e=>{
    if (!source) return;
    const row=destination(e), from=source.dataset;
    finish();
    if (!row) return;
    e.preventDefault();
    if (from.reorder==="slot") window.reorderDayTimeSlot(+from.dayIdx,+from.slotIdx,+row.dataset.slotIdx);
    else window.reorderItineraryDay(+from.dayIdx,+row.dataset.dayIdx);
  });
})();
