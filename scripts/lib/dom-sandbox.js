// Shared Node vm DOM sandbox loader for scripts/test-planner.js and scripts/export-feb2027-files.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function createDomSandbox(srcDir) {
  const resolvedSrc = srcDir || path.resolve(__dirname, "..", "..", "src");
  const noop = () => {};
  const storage = new Map();
  const els = new Map();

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

  const ctx = {
    console, Math, Date, Number, String, Array, Object, JSON, RegExp, Set, Map, WeakMap, URL, Blob,
    Uint8Array, Uint32Array, DataView, Buffer,
    btoa: (s) => Buffer.from(s, "binary").toString("base64"),
    encodeURIComponent, parseInt, parseFloat, isNaN, isFinite, Infinity,
    setTimeout: () => 1, clearTimeout: noop, requestAnimationFrame: () => 1, cancelAnimationFrame: noop,
    localStorage: {
      getItem: (k) => storage.has(k) ? storage.get(k) : null,
      setItem: (k, v) => storage.set(k, String(v))
    },
    document: {
      title: "",
      documentElement: makeEl("html"),
      body,
      activeElement: null,
      addEventListener: noop,
      removeEventListener: noop,
      getElementById: getEl,
      querySelector: () => makeEl("q"),
      querySelectorAll: () => [],
      createElement: () => makeEl("created")
    },
    innerWidth: 1440,
    innerHeight: 900,
    scrollTo: noop,
    addEventListener: noop,
    removeEventListener: noop
  };
  ctx.window = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);

  const indexHtml = fs.readFileSync(path.join(resolvedSrc, "index.html"), "utf8");
  const loadOrder = [...indexHtml.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
  loadOrder.forEach(rel => {
    vm.runInContext(fs.readFileSync(path.join(resolvedSrc, rel), "utf8"), ctx, { filename: rel });
  });
  return { ctx, els, getEl, storage };
}

module.exports = { createDomSandbox };
