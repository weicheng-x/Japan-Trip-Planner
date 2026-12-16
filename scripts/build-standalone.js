// Bundles src/ into a single standalone portable HTML file at dist-web/JP_Trip_Planner.html
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const outDir = path.join(rootDir, "dist-web");
const outFile = path.join(outDir, "JP_Trip_Planner.html");

fs.mkdirSync(outDir, { recursive: true });

let html = fs.readFileSync(path.join(srcDir, "index.html"), "utf8");

const mark = fs.readFileSync(path.join(srcDir, "assets/mark.svg")).toString("base64");
html = html.replaceAll("assets/mark.svg", "data:image/svg+xml;base64," + mark);

// Collect & inline all local <link rel="stylesheet" href="styles/..."> tags in order
const cssTags = [...html.matchAll(/<link rel="stylesheet" href="(styles\/[^"]+)">/g)];
if (cssTags.length > 0) {
  let bundledCss = "";
  for (const m of cssTags) {
    const relPath = m[1];
    const cssText = fs.readFileSync(path.join(srcDir, relPath), "utf8");
    bundledCss += `\n/* === ${relPath} === */\n${cssText}\n`;
  }
  const firstCssTag = cssTags[0][0];
  const lastCssTag = cssTags[cssTags.length - 1][0];
  const cssStart = html.indexOf(firstCssTag);
  const cssEnd = html.indexOf(lastCssTag) + lastCssTag.length;
  html = html.slice(0, cssStart) + `<style>\n${bundledCss}\n</style>` + html.slice(cssEnd);
}

// Build base64 data URI map for the 4 seasonal hero backdrops (single embed — no duplicate autumn URI)
const assetMap = {
  sakura: "hero-spring.webp",
  summer: "hero-summer.webp",
  autumn: "hero-autumn.webp",
  winter: "hero-winter.webp"
};
const embedded = {};
for (const [k, fname] of Object.entries(assetMap)) {
  const buf = fs.readFileSync(path.join(srcDir, "assets", fname));
  embedded[k] = "data:image/webp;base64," + buf.toString("base64");
}
const assetScript = `window.EMBEDDED_HERO_ASSETS = ${JSON.stringify(embedded)};\n(function(){var i=document.getElementById("heroSceneImg");if(i&&window.EMBEDDED_HERO_ASSETS&&window.EMBEDDED_HERO_ASSETS.autumn)i.src=window.EMBEDDED_HERO_ASSETS.autumn;})();\n`;

// Avoid broken relative image request offline before inline script runs
html = html.replace('src="assets/hero-autumn.webp"', 'src=""');

// Collect & inline all local <script src="..."> blocks in order
const scriptTags = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)];
let bundledJs = assetScript;
for (const m of scriptTags) {
  const relPath = m[1];
  const fullPath = path.join(srcDir, relPath);
  const code = fs.readFileSync(fullPath, "utf8");
  bundledJs += `\n// === ${relPath} ===\n${code}\n`;
}

// Replace the block of external script tags with one single inline <script>
const firstTag = scriptTags[0][0];
const lastTag = scriptTags[scriptTags.length - 1][0];
const startIdx = html.indexOf(firstTag);
const endIdx = html.indexOf(lastTag) + lastTag.length;
// Escape </script> inside JS string literals if any exist
const safeJs = bundledJs.replace(/<\/script>/gi, "<\\/script>");
html = html.slice(0, startIdx) + `<script>\n${safeJs}\n</script>` + html.slice(endIdx);

fs.writeFileSync(outFile, html, "utf8");
const sizeKb = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Built standalone portable HTML: ${outFile} (${sizeKb} KB)`);
