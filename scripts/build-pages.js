const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const {source,bundle} = require("./lib/web-assets");
const out = path.resolve(__dirname,"../dist-pages");
const assets = path.join(out,"assets");

function writeAsset(ext,contents) {
  const hash=crypto.createHash("sha256").update(contents).digest("hex").slice(0,10);
  const file=`app.bundle.${hash}.${ext}`;
  fs.writeFileSync(path.join(assets,file),contents);
  console.log(`${file} (${(Buffer.byteLength(contents)/1024).toFixed(1)} KB)`);
  return `assets/${file}`;
}

const {css,js,render} = bundle();
fs.rmSync(out,{recursive:true,force:true});
fs.cpSync(path.join(source,"assets"),assets,{recursive:true});
const style=writeAsset("css",css), script=writeAsset("js",js);
const html=render(
  `<link rel="preload" href="${script}" as="script">\n<link rel="stylesheet" href="${style}">`,
  `<script src="${script}" defer></script>`
);
fs.writeFileSync(path.join(out,"index.html"),html);
