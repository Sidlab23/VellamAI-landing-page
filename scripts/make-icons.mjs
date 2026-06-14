// Generate app icons from build/icon.svg.
//   build/icon.png  (1024x1024, used by mac/linux; electron-builder converts)
//   build/icon.ico  (multi-size, used by Windows)
// Run: npm run make-icons   (deps: @resvg/resvg-js, png-to-ico)

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import pngToIco from "png-to-ico";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(root, "build", "icon.svg"));

function renderPng(size) {
  const r = new Resvg(svg, {
    fitTo: { mode: "width", value: size },
    background: "rgba(0,0,0,0)",
  });
  return r.render().asPng();
}

// 1024 master PNG for mac/linux.
writeFileSync(join(root, "build", "icon.png"), renderPng(1024));

// Multi-resolution Windows .ico from the standard icon sizes.
const sizes = [16, 24, 32, 48, 64, 128, 256];
const buffers = sizes.map(renderPng);
const ico = await pngToIco(buffers);
writeFileSync(join(root, "build", "icon.ico"), ico);

console.log(`Wrote build/icon.png (1024) and build/icon.ico (${sizes.join(", ")}).`);
