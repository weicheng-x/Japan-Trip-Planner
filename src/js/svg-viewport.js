// Shared Interactive SVG Pan/Drag & Cursor-Anchored Wheel Zoom Controller

(function() {
  window.parseSvgViewBox = function(svgEl, fallbackVb) {
    const def = fallbackVb || { vx: 26, vy: 28, vw: 895, vh: 922 };
    const raw = (svgEl && typeof svgEl.getAttribute === "function" && svgEl.getAttribute("viewBox")) || "";
    const parts = raw.trim().split(/\s+/).map(Number);
    return parts.length === 4 && parts.every(n => !isNaN(n))
      ? { vx: parts[0], vy: parts[1], vw: parts[2], vh: parts[3] }
      : Object.assign({}, def);
  };

  window.zoomSvgViewBoxCentered = function(cur, factor, opts) {
    const o = opts || {};
    const minW = o.minW || 12;
    const maxW = o.maxW || 1050;
    const minX = o.minX !== undefined ? o.minX : -80;
    const maxX = o.maxX !== undefined ? o.maxX : 940;
    const minY = o.minY !== undefined ? o.minY : -60;
    const maxY = o.maxY !== undefined ? o.maxY : 960;
    const nextW = Math.max(minW, Math.min(maxW, cur.vw * (Number(factor) || 1)));
    const scale = nextW / cur.vw;
    const nextH = cur.vh * scale;
    const cx = cur.vx + cur.vw / 2;
    const cy = cur.vy + cur.vh / 2;
    return {
      vx: Math.max(minX, Math.min(maxX, cx - nextW / 2)),
      vy: Math.max(minY, Math.min(maxY, cy - nextH / 2)),
      vw: nextW,
      vh: nextH
    };
  };

  window.attachSvgPanZoom = function(cfg) {
    const c = cfg || {};
    const svgSelector = c.svgSelector || "";
    const wheelRootId = c.wheelRootId || "";
    const minW = c.minW || 16;
    const maxW = c.maxW || 1050;
    const minX = c.minX !== undefined ? c.minX : -80;
    const maxX = c.maxX !== undefined ? c.maxX : 940;
    const minY = c.minY !== undefined ? c.minY : -60;
    const maxY = c.maxY !== undefined ? c.maxY : 960;

    let dragState = null;
    let rafPending = false;
    let pendingVb = null;
    let suppressNextClick = false;

    function applyViewBox(svgEl, vb) {
      if (!svgEl || !vb) return;
      pendingVb = vb;
      if (typeof c.onBeforeApply === "function") c.onBeforeApply(vb);
      if (rafPending) return;
      rafPending = true;
      const exec = () => {
        rafPending = false;
        if (pendingVb && svgEl) {
          svgEl.setAttribute(
            "viewBox",
            `${pendingVb.vx.toFixed(1)} ${pendingVb.vy.toFixed(1)} ${pendingVb.vw.toFixed(1)} ${pendingVb.vh.toFixed(1)}`
          );
          if (typeof c.onAfterApply === "function") c.onAfterApply(svgEl, pendingVb);
        }
      };
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(exec);
      else exec();
    }

    if (typeof document !== "undefined" && typeof document.addEventListener === "function" && svgSelector) {
      const onPointerMove = evt => {
        if (!dragState || !dragState.svg) return;
        const dxPx = evt.clientX - dragState.startX;
        const dyPx = evt.clientY - dragState.startY;
        if (!dragState.moved && Math.hypot(dxPx, dyPx) < 4) return;
        dragState.moved = true;
        suppressNextClick = true;
        const rect = dragState.svg.getBoundingClientRect();
        if (!rect || !rect.width || !rect.height) return;
        const vb = dragState.startVb;
        const unitsPerPx = Math.max(vb.vw / rect.width, vb.vh / rect.height);
        applyViewBox(dragState.svg, {
          vx: Math.max(minX, Math.min(maxX, vb.vx - dxPx * unitsPerPx)),
          vy: Math.max(minY, Math.min(maxY, vb.vy - dyPx * unitsPerPx)),
          vw: vb.vw,
          vh: vb.vh
        });
      };

      const endDrag = () => {
        if (typeof document.removeEventListener === "function") {
          document.removeEventListener("pointermove", onPointerMove);
          document.removeEventListener("pointerup", endDrag);
          document.removeEventListener("pointercancel", endDrag);
        }
        if (dragState && dragState.moved) {
          setTimeout(() => { suppressNextClick = false; }, 60);
        }
        dragState = null;
      };

      document.addEventListener("pointerdown", evt => {
        const svg = evt && evt.target && evt.target.closest ? evt.target.closest(svgSelector) : null;
        if (!svg || evt.button !== 0) return;
        // A page-sized map should never trap a one-finger vertical scroll.
        if (evt.pointerType==="touch" && svg.matches(".gmaps-svg") && !svg.closest("#mapViewer")) return;
        dragState = {
          svg,
          startX: evt.clientX,
          startY: evt.clientY,
          moved: false,
          startVb: window.parseSvgViewBox(svg, c.fallbackVb)
        };
        document.addEventListener("pointermove", onPointerMove);
        document.addEventListener("pointerup", endDrag);
        document.addEventListener("pointercancel", endDrag);
      });

      document.addEventListener("click", evt => {
        if (suppressNextClick && evt && evt.target && evt.target.closest && evt.target.closest(svgSelector)) {
          evt.stopPropagation();
          evt.preventDefault();
          suppressNextClick = false;
        }
      }, true);

      const onWheel = evt => {
        const svg = evt && evt.target && evt.target.closest ? evt.target.closest(svgSelector) : null;
        if (!svg) return;
        evt.preventDefault();
        const rect = svg.getBoundingClientRect();
        if (!rect || !rect.width || !rect.height) return;
        const cur = window.parseSvgViewBox(svg, c.fallbackVb);
        const factor = evt.deltaY < 0 ? 0.84 : 1.19;
        const nextW = Math.max(minW, Math.min(maxW, cur.vw * factor));
        const scale = nextW / cur.vw;
        const nextH = cur.vh * scale;

        // Account for the margins created by xMidYMid meet on tall and wide screens.
        const frame = window.routeGeometry.viewport(cur,rect.width,rect.height);
        const anchorX = frame.left + (evt.clientX-rect.left)*frame.unit;
        const anchorY = frame.top + (evt.clientY-rect.top)*frame.unit;

        applyViewBox(svg, {
          vx: Math.max(minX, Math.min(maxX, anchorX + (cur.vx-anchorX)*scale)),
          vy: Math.max(minY, Math.min(maxY, anchorY + (cur.vy-anchorY)*scale)),
          vw: nextW,
          vh: nextH
        });
      };

      const wheelRoot = (wheelRootId && typeof document.getElementById === "function" && document.getElementById(wheelRootId)) || document;
      if (typeof wheelRoot.addEventListener === "function") {
        wheelRoot.addEventListener("wheel", onWheel, { passive: false });
      }
    }

    return { applyViewBox };
  };
})();
