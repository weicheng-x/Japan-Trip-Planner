// Run with "npm run build:icon" after changing the SVG. ICO entries contain PNGs.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256];

app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show:false, webPreferences:{ sandbox:true } });
  await win.loadURL("about:blank");
  const source = fs.readFileSync(path.join(root,"src/assets/mark.svg")).toString("base64");
  const images = await win.webContents.executeJavaScript(`(async () => {
    const image = new Image();
    image.src = "data:image/svg+xml;base64,${source}";
    await image.decode();
    const canvas = document.createElement("canvas");
    return ${JSON.stringify(sizes)}.map(size => {
      canvas.width = canvas.height = size;
      canvas.getContext("2d").drawImage(image,0,0,size,size);
      return canvas.toDataURL().split(",")[1];
    });
  })()`);
  const entries = images.map(image => Buffer.from(image, "base64"));
  const header = Buffer.alloc(6 + 16 * entries.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  let offset = header.length;
  entries.forEach((png,i) => {
    const base = 6 + 16*i;
    header[base] = header[base+1] = sizes[i] % 256;
    header.writeUInt16LE(1, base+4);
    header.writeUInt16LE(32, base+6);
    header.writeUInt32LE(png.length,base+8);
    header.writeUInt32LE(offset,base+12);
    offset += png.length;
  });
  fs.writeFileSync(path.join(root,"electron/icon.ico"),Buffer.concat([header,...entries]));
  app.exit(0);
}).catch(error => { console.error(error); app.exit(1); });
