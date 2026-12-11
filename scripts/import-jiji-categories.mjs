/**
 * Jiji CDN category art → public/categories/{slug}.{webp,png}
 *
 * Tile wells use CSS `#eef3f8`; assets are transparent on a 256² canvas.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const JIJI_BASE =
  "https://assets.jijistatic.com/art/attributes/categories";

/** Official slug → Jiji filename (without path). */
export const JIJI_CATEGORY_SOURCES = {
  vehicles: "vehicles-x3.png",
  "real-estate": "property-x3.png",
  "mobile-phones-tablets": "phones-x3.png",
  electronics: "electronics-x3.png",
  "home-garden": "home-x3.png",
  "fashion-and-beauty": "fashion-x3.png",
  "agriculture-and-foodstuff": "agriculture-x3.png",
};

export const JIJI_CATEGORY_SLUGS = Object.keys(JIJI_CATEGORY_SOURCES);

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "categories");
const cacheDir = join(root, "public", "categories", ".jiji-src");
mkdirSync(cacheDir, { recursive: true });

const size = 256;
/** Matches Jiji tile wells and `browse-tile__icon--photo` fallback. */
const TILE_BG = "#eef3f8";

async function fetchPng(slug, fileName) {
  const url = `${JIJI_BASE}/${fileName}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Fetch failed ${res.status} for ${slug}: ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const cachePath = join(cacheDir, fileName);
  writeFileSync(cachePath, buf);
  return cachePath;
}

async function rasterize(slug, srcPath) {
  const meta = await sharp(srcPath).metadata();
  console.log(`${slug}: source ${meta.width}x${meta.height}`);

  /** Keep Jiji’s baked square + object; scale to our tile size. */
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

for (const [slug, fileName] of Object.entries(JIJI_CATEGORY_SOURCES)) {
  const srcPath = await fetchPng(slug, fileName);
  await rasterize(slug, srcPath);
}