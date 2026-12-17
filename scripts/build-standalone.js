const fs = require("node:fs");
const path = require("node:path");
const { source,bundle } = require("./lib/web-assets");

const out = path.resolve(__dirname,"../dist-web/JP_Trip_Planner.html");
const {js,css,render} = bundle();
const embed = file => {
  const type=file.endsWith(".svg") ? "svg+xml" : "webp";
  return `data:image/${type};base64,${fs.readFileSync(path.join(source,file),"base64")}`;
};

const inline=js.replace(/<\/script>/gi,"<\\/script>");
const html=render(`<style>\n${css}</style>`,`<script>\n${inline}</script>`)
  .replace(/assets\/[\w-]+\.(?:svg|webp)/g,embed);
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,html);
console.log(`Built ${out} (${(Buffer.byteLength(html)/1024).toFixed(1)} KB)`);
