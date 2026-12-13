// Builds a fast single-bundle GitHub Pages artifact in dist-pages/ (zero external dependencies)
// Cuts 52 separate CSS/JS HTTP requests down to 2 content-hashed cacheable assets while keeping src/ zero-bundler.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const outDir = path.join(rootDir, "dist-pages");
const outAssetsDir = path.join(outDir, "assets");

function shortHash(content) {
  return crypto.createHash("sha256").update(content, "utf8").digest("hex").slice(0, 8);
}

function cleanStaleBundles(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    if (/^app\.bundle(?:\.[a-f0-9]+)?\.(?:js|css)$/i.test(name)) {
      fs.rmSync(path.join(dir, name), { force: true });
    }
  }
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outAssetsDir, { recursive: true });
cleanStaleBundles(outAssetsDir);

let html = fs.readFileSync(path.join(srcDir, "index.html"), "utf8");

// 1. Concatenate all local stylesheets discovered from src/index.html (lossless)
const cssTags = [...html.matchAll(/<link rel="stylesheet" href="(styles\/[^"]+)">/g)];
let bundledCss = "";
for (const m of cssTags) {
  const relPath = m[1];
  const cssText = fs.readFileSync(path.join(srcDir, relPath), "utf8");
  bundledCss += `/* === ${relPath} === */\n${cssText}\n`;
}
const cssHash = shortHash(bundledCss);
const cssFileName = `app.bundle.${cssHash}.css`;
const cssOutPath = path.join(outAssetsDir, cssFileName);
fs.writeFileSync(cssOutPath, bundledCss, "utf8");

// 2. Concatenate all local scripts discovered from src/index.html (lossless concatenation)
const scriptTags = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)];
let bundledJs = "";
for (const m of scriptTags) {
  const relPath = m[1];
  const code = fs.readFileSync(path.join(srcDir, relPath), "utf8");
  bundledJs += `\n// === ${relPath} ===\n${code}\n`;
}

// Validate syntax of bundled JS before writing
new vm.Script(bundledJs, { filename: "app.bundle.js" });

const jsHash = shortHash(bundledJs);
const jsFileName = `app.bundle.${jsHash}.js`;
const jsOutPath = path.join(outAssetsDir, jsFileName);
fs.writeFileSync(jsOutPath, bundledJs, "utf8");

if (cssTags.length > 0) {
  const cssStart = html.indexOf(cssTags[0][0]);
  const cssEnd = html.indexOf(cssTags[cssTags.length - 1][0]) + cssTags[cssTags.length - 1][0].length;
  const replacementCss = `<link rel="preload" href="assets/${jsFileName}" as="script">\n<link rel="stylesheet" href="assets/${cssFileName}">`;
  html = html.slice(0, cssStart) + replacementCss + html.slice(cssEnd);
}

if (scriptTags.length > 0) {
  const jsStart = html.indexOf(scriptTags[0][0]);
  const jsEnd = html.indexOf(scriptTags[scriptTags.length - 1][0]) + scriptTags[scriptTags.length - 1][0].length;
  html = html.slice(0, jsStart) + `<script src="assets/${jsFileName}" defer></script>` + html.slice(jsEnd);
}

// 3. Copy static image assets (hero-*.webp)
const srcAssetsDir = path.join(srcDir, "assets");
if (fs.existsSync(srcAssetsDir)) {
  for (const fname of fs.readdirSync(srcAssetsDir)) {
    fs.copyFileSync(path.join(srcAssetsDir, fname), path.join(outAssetsDir, fname));
  }
}

fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");

const cssKb = (fs.statSync(cssOutPath).size / 1024).toFixed(1);
const jsKb = (fs.statSync(jsOutPath).size / 1024).toFixed(1);
console.log(`Built GitHub Pages bundle in ${outDir} (${cssFileName}: ${cssKb} KB, ${jsFileName}: ${jsKb} KB, ${cssTags.length + scriptTags.length} requests -> 2)`);
