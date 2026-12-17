// Regenerate both public sample trips using the same serializers as the app.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { createDomSandbox } = require("./lib/dom-sandbox");

const root = path.resolve(__dirname,"..");
const { ctx } = createDomSandbox(path.join(root,"src"));
const out = path.join(root,"itineraries");
fs.mkdirSync(out,{recursive:true});

for (const [id, file] of [
  ["userpreset_feb2027_16d", "Winter_Sakura_16d_Feb2027"],
  ["userpreset_kyushu_unique_feb2027_v2", "Kyushu_Unique_16d_Feb2027"]
]) {
  const original = ctx.state.savedCustomPresets.find(p=>p.id===id);
  assert.ok(original,`Missing sample ${id}`);
  ctx.loadTripPreset(id,{silent:true,skipUndo:true});
  const {envelope} = ctx.buildPresetExportPayload();
  envelope.preset.id=id;
  for (const key of ["createdAt","updatedAt"]) if (original[key]) envelope.preset[key]=original[key];
  assert.ok(ctx.validatePresetEnvelopeV3(envelope).ok);
  const base = path.join(out,file);
  fs.writeFileSync(base+".jptrip.json",JSON.stringify(envelope,null,2)+"\n");
  fs.writeFileSync(base+".xlsx",Buffer.from(ctx.buildExcelWorkbookPayload().bytes));
  console.log(`${file} · v${envelope.appVersion} · ${envelope.preset.dataEn.days.length} days · JSON + Excel`);
}
