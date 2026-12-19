// Builds responsive images from photos-src/ into src/assets/img/ and writes src/_data/images.json.
// Usage: npm run images   (only missing files are generated; add -- --force to rebuild everything,
// which you need after changing a crop)
import sharp from "sharp";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(await readFile(path.join(root, "scripts/images.config.json"), "utf8"));
const outDir = path.join(root, "src/assets/img");
const WIDTHS = [480, 960, 1600];
const FORCE = process.argv.includes("--force");
if (FORCE) await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const manifest = {};
for (const im of cfg.images) {
  const srcPath = path.join(root, "photos-src", im.src);
  let pipe = sharp(srcPath).rotate();
  const meta = await sharp(srcPath).metadata();
  let W = meta.width, H = meta.height;
  if (im.crop) {
    const r = {
      left: Math.round(im.crop.x * W), top: Math.round(im.crop.y * H),
      width: Math.round(im.crop.w * W), height: Math.round(im.crop.h * H),
    };
    r.width = Math.min(r.width, W - r.left); r.height = Math.min(r.height, H - r.top);
    pipe = pipe.extract(r); W = r.width; H = r.height;
  }
  const base = await pipe.toBuffer();
  const widths = WIDTHS.filter((w) => w <= W);
  if (!widths.length || (W > widths[widths.length - 1] * 1.25 === false && !widths.includes(W) && W < 1600 && W > widths[widths.length - 1] + 120)) widths.push(W);
  for (const w of widths) {
    if (!FORCE && existsSync(path.join(outDir, `${im.id}-${w}.avif`)) && existsSync(path.join(outDir, `${im.id}-${w}.webp`))) continue;
    const r = sharp(base).resize({ width: w });
    await r.clone().webp({ quality: 74, effort: 5 }).toFile(path.join(outDir, `${im.id}-${w}.webp`));
    await r.clone().avif({ quality: 50, effort: 4 }).toFile(path.join(outDir, `${im.id}-${w}.avif`));
  }
  const jw = Math.min(W, 1200);
  if (FORCE || !existsSync(path.join(outDir, `${im.id}.jpg`))) await sharp(base).resize({ width: jw }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(outDir, `${im.id}.jpg`));
  manifest[im.id] = { w: W, h: H, widths, jpg: jw, alt: im.alt, credit: im.credit, people: !!im.people };
  console.log(im.id, `${W}x${H}`, widths.join(","));
}
// Social sharing image (1200x630) from the hero photo.
const og = cfg.images.find((i) => i.id === "listones-cielo");
await sharp(path.join(root, "photos-src", og.src)).resize(1200, 630, { fit: "cover", position: "top" })
  .jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(outDir, "og-default.jpg"));
await writeFile(path.join(root, "src/_data/images.json"), JSON.stringify(manifest, null, 1));
console.log("images:", Object.keys(manifest).length);
