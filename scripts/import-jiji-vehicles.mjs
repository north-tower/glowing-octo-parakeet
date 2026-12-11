/**
 * Jiji vehicles category art → public/categories/vehicles.{webp,png}
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const JIJI_VEHICLES_URL =
  "https://assets.jijistatic.com/art/attributes/categories/vehicles-x3.png";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public", "categories", "vehicles-jiji-src.png");
const outDir = join(root, "public", "categories");

const res = await fetch(JIJI_VEHICLES_URL);
if (!res.ok) {
  throw new Error(`Fetch failed ${res.status}: ${JIJI_VEHICLES_URL}`);
}
writeFileSync(src, Buffer.from(await res.arrayBuffer()));

const size = 256;
const pad = 16;

const meta = await sharp(src).metadata();
console.log("source", meta.width, "x", meta.height);

/** Transparent canvas — tile CSS supplies `#eef3f8` well (Jiji-style). */
const raster = sharp({
  create: {
    width: size,
    height: size,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
}).composite([
  {
    input: await sharp(src)
      .resize(size - pad * 2, size - pad * 2, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .toBuffer(),
    gravity: "centre",
  },
]);

const [webp, png] = await Promise.all([
  raster.clone().webp({ quality: 92 }).toBuffer(),
  raster.clone().png({ compressionLevel: 9 }).toBuffer(),
]);
writeFileSync(join(outDir, "vehicles.webp"), webp);
writeFileSync(join(outDir, "vehicles.png"), png);
console.log("wrote vehicles.webp and vehicles.png");