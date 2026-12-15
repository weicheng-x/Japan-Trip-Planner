// Shared Node vm DOM sandbox loader for scripts/test-planner.js and scripts/export-feb2027-files.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function createDomSandbox(srcDir, opts) {
  const options = (srcDir && typeof srcDir === "object") ? srcDir : (opts || {});
  const resolvedSrc = (typeof srcDir === "string" ? srcDir : options.srcDir) || path.resolve(__dirname, "..", "..", "src");
  const noop = () => {};
  const storage = new Map(options.initialStorage || []);
  const els = new Map();
  const winListeners = new Map();
  const docListeners = new Map();

  let nowMs = 0;
  let nextTimerId = 1;
  const timers = new Map();
  const useFakeTimers = !!options.fakeTimers;

  const setTimeoutImpl = useFakeTimers
    ? (fn, delay) => {
        const id = nextTimerId++;
        timers.set(id, { fn, runAt: nowMs + Math.max(0, Number(delay) || 0) });
        return id;
      }
    : () => 1;
  const clearTimeoutImpl = useFakeTimers
    ? (id) => { timers.delete(id); }
    : noop;

  const advanceTimersByTime = (ms) => {
    nowMs += Math.max(0, Number(ms) || 0);
    let progressed = true;
    while (progressed) {
      progressed = false;
      const due = [...timers.entries()]
        .filter(([, t]) => t.runAt <= nowMs)
        .sort((a, b) => a[1].runAt - b[1].runAt);
      if (due.length > 0) {
        const [id, t] = due[0];
        timers.delete(id);
        t.fn();
        progressed = true;
      }
    }
  };
  const pendingTimerCount = () => timers.size;

  const addListener = (map, evt, fn) => {
    if (typeof fn !== "function") return;
    if (!map.has(evt)) map.set(evt, []);
    map.get(evt).push(fn);
  };
  const removeListener = (map, evt, fn) => {
    if (!map.has(evt)) return;
    map.set(evt, map.get(evt).filter(f => f !== fn));
  };
  const dispatchWindowEvent = (evt, payload) => {
    (winListeners.get(evt) || []).slice().forEach(fn => fn(payload || { type: evt }));
  };
  const dispatchDocumentEvent = (evt, payload) => {
    (docListeners.get(evt) || []).slice().forEach(fn => fn(payload || { type: evt }));
  };

  const makeEl = (id) => ({
    id,
    value: "",
    textContent: "",
    innerHTML: "",
    checked: false,
    disabled: false,
    scrollHeight: 44,
    style: {},
    attrs: {},
    dataset: {},
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); },
      remove(c) { this._s.delete(c); },
      toggle(c, f) {
        if (f === undefined) {
          if (this._s.has(c)) this._s.delete(c);
          else this._s.add(c);
        } else if (f) {
          this._s.add(c);
        } else {
          this._s.delete(c);
        }
      },
      contains(c) { return this._s.has(c); }
    },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] || null; },
    addEventListener: noop,
    removeEventListener: noop,
    querySelectorAll() { return []; },
    querySelector() { return makeEl("q"); },
    parentElement: { getBoundingClientRect: () => ({ width: 1200, height: 320, bottom: 320 }) },
    getContext: () => ({
      clearRect: noop, fillRect: noop, save: noop, restore: noop, translate: noop, rotate: noop, scale: noop,
      beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop, bezierCurveTo: noop, quadraticCurveTo: noop,
      arc: noop, fill: noop, stroke: noop, drawImage: noop,
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop })
    }),
    focus: noop,
    click: noop,
    scrollIntoView: noop
  });

  const getEl = (id) => {
    if (!els.has(id)) els.set(id, makeEl(id));
    return els.get(id);
  };
  const body = makeEl("body");
  body.appendChild = noop;
  body.removeChild = noop;

  let _rafId = 0;
  const _rafQueue = new Map();
  const requestAnimationFrameImpl = (fn) => {
    const id = ++_rafId;
    if (typeof fn === "function") _rafQueue.set(id, fn);
    return id;
  };
  const cancelAnimationFrameImpl = (id) => {
    _rafQueue.delete(id);
  };
  const flushAnimationFrame = (ts) => {
    const batch = [..._rafQueue.entries()];
    _rafQueue.clear();
    batch.forEach(([, fn]) => fn(ts));
  };

  const ctx = {
    console: options.console || console, Math, Date, Number, String, Array, Object, JSON, RegExp, Set, Map, WeakMap, URL, Blob,
    Uint8Array, Uint32Array, DataView, Buffer,
    btoa: (s) => Buffer.from(s, "binary").toString("base64"),
    encodeURIComponent, parseInt, parseFloat, isNaN, isFinite, Infinity,
    setTimeout: setTimeoutImpl, clearTimeout: clearTimeoutImpl, requestAnimationFrame: requestAnimationFrameImpl, cancelAnimationFrame: cancelAnimationFrameImpl,
    localStorage: {
      getItem: (k) => storage.has(k) ? storage.get(k) : null,
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k)
    },
    document: {
      title: "",
      visibilityState: "visible",
      documentElement: makeEl("html"),
      body,
      activeElement: null,
      addEventListener: (evt, fn) => addListener(docListeners, evt, fn),
      removeEventListener: (evt, fn) => removeListener(docListeners, evt, fn),
      getElementById: getEl,
      querySelector: () => makeEl("q"),
      querySelectorAll: () => [],
      createElement: () => makeEl("created")
    },
    innerWidth: 1440,
    innerHeight: 900,
    scrollTo: noop,
    addEventListener: (evt, fn) => addListener(winListeners, evt, fn),
    removeEventListener: (evt, fn) => removeListener(winListeners, evt, fn)
  };
  ctx.window = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);

  const indexHtml = fs.readFileSync(path.join(resolvedSrc, "index.html"), "utf8");
  const loadOrder = [...indexHtml.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
  loadOrder.forEach(rel => {
    vm.runInContext(fs.readFileSync(path.join(resolvedSrc, rel), "utf8"), ctx, { filename: rel });
  });
  return { ctx, els, getEl, storage, advanceTimersByTime, pendingTimerCount, dispatchWindowEvent, dispatchDocumentEvent, flushAnimationFrame };
}

module.exports = { createDomSandbox };
