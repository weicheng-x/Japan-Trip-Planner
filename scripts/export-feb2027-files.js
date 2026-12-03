// Exports the pre-built 16-day Feb 2027 itinerary to both:
//   - itineraries/Winter_Sakura_16d_Feb2027.jptrip.json (App Preset)
//   - itineraries/Winter_Sakura_16d_Feb2027.xlsx (8-sheet Excel Workbook)
const fs = require("fs");
const path = require("path");
const { createDomSandbox } = require("./lib/dom-sandbox");

const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const outDir = path.join(rootDir, "itineraries");
fs.mkdirSync(outDir, { recursive: true });

const { ctx } = createDomSandbox(srcDir);

ctx.ensureSeededUserPresets();
ctx.loadTripPreset("userpreset_feb2027_16d", { silent: true, skipUndo: true });
ctx.renderAll();

const presetOut = ctx.buildPresetExportPayload();
const xlsxOut = ctx.buildExcelWorkbookPayload();

const jptripPath = path.join(outDir, "Winter_Sakura_16d_Feb2027.jptrip.json");
const xlsxPath = path.join(outDir, "Winter_Sakura_16d_Feb2027.xlsx");

fs.writeFileSync(jptripPath, presetOut.json, "utf8");
fs.writeFileSync(xlsxPath, Buffer.from(xlsxOut.bytes));

console.log(`Exported App Preset: ${jptripPath} (${(fs.statSync(jptripPath).size / 1024).toFixed(1)} KB)`);
console.log(`Exported Excel Workbook: ${xlsxPath} (${(fs.statSync(xlsxPath).size / 1024).toFixed(1)} KB)`);
