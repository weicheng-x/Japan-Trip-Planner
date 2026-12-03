// Syntax-checks every .js file in src/, electron/, and scripts/ using `node --check`.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const targetDirs = ["src", "electron", "scripts"];

function collectJsFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectJsFiles(full));
    else if (entry.name.endsWith(".js")) out.push(full);
  }
  return out;
}

const files = targetDirs.flatMap(d => collectJsFiles(path.join(rootDir, d)));
for (const file of files) {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
}
console.log(`SYNTAX_CHECK_OK (${files.length} JS files)`);
