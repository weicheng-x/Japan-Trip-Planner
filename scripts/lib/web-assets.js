// index.html owns load order for the app, test sandbox and both distributions.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = path.resolve(__dirname,"../../src");
const styles = /<link rel="stylesheet" href="(styles\/[^"]+)">/g;
const scripts = /<script src="([^"]+)"><\/script>/g;

function sources(dir=source) {
  const html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
  function files(tags) {
    const names=[...html.matchAll(tags)].map(m=>m[1]);
    if (!names.length || new Set(names).size!==names.length) throw Error(`Missing or duplicate tags for ${tags}`);
    return names;
  }
  return {html,styles:files(styles),scripts:files(scripts)};
}

function bundle() {
  const src=sources();
  const join = list => list.map(file=>`/* ${file} */\n${fs.readFileSync(path.join(source,file),"utf8")}\n`).join("\n");
  const js=join(src.scripts), css=join(src.styles);
  new vm.Script(js,{filename:"app.bundle.js"});
  function first(replacement) {
    let used=false;
    return () => used ? "" : (used=true, replacement);
  }
  const render=(style,script)=>src.html.replace(styles,first(style)).replace(scripts,first(script));
  return {js,css,render};
}

module.exports={source,sources,bundle};
