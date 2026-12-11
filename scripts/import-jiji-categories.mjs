/**
 * Jiji CDN category art → public/categories/{slug}.{webp,png}
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { JIJI_CATEGORY_SOURCES } from "./jiji-category-sources.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "categories");
const cacheDir = join(root, "public", "categories", ".jiji-src");
mkdirSync(cacheDir, { recursive: true });

const size = 256;
const TILE_BG = "#eef3f8";

async function fetchPng(slug, url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Fetch failed ${res.status} for ${slug}: ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const cachePath = join(cacheDir, `${slug}.png`);
  writeFileSync(cachePath, buf);
  return cachePath;
}

async function rasterize(slug, srcPath) {
  const meta = await sharp(srcPath).metadata();
  console.log(`${slug}: source ${meta.width}x${meta.height}`);

  const raster = sharp(srcPath).resize(size, size, {
    fit: "contain",
    background: TILE_BG,
  });

  const [webp, png] = await Promise.all([
    raster.clone().webp({ quality: 92 }).toBuffer(),
    raster.clone().png({ compressionLevel: 9 }).toBuffer(),
  ]);
  writeFileSync(join(outDir, `${slug}.webp`), webp);
  writeFileSync(join(outDir, `${slug}.png`), png);
  console.log(`wrote ${slug}.webp, ${slug}.png`);
}

for (const [slug, url] of Object.entries(JIJI_CATEGORY_SOURCES)) {
  const srcPath = await fetchPng(slug, url);
  await rasterize(slug, srcPath);
}