/**
 * Unified photo grade for the whole site set.
 *
 * One recipe applied to every photo in public/images so the stock set
 * reads as a single art-directed shoot:
 *   1. Saturation pulled back to 0.86 (controlled, never garish).
 *   2. A warm recomb matrix: reds lifted slightly, blues trimmed, so
 *      highlights lean warm (brass/sand) instead of stock-photo blue.
 *   3. A soft-light pass of the site's ink navy (#0a1120): shadows and
 *      midtones take on the ink tone of the design system.
 *   4. A whisper of shadow lift (+3 linear add) so blacks stay filmic,
 *      never crushed, then re-encoded as WebP q80.
 *
 * Run: node scripts/grade-photos.mjs [file ...]   (default: all)
 * Originals live outside the repo in the research folder; the script is
 * idempotent only against originals, so always grade from a clean set.
 */
import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

const INK = { r: 10, g: 17, b: 32 }; // ink-900 #0a1120

async function grade(file) {
  const input = path.join(dir, file);
  const img = sharp(input);
  const meta = await img.metadata();
  const inkLayer = await sharp({
    create: { width: meta.width, height: meta.height, channels: 3, background: INK },
  })
    .png()
    .toBuffer();

  const out = await sharp(input)
    .modulate({ saturation: 0.86, brightness: 1.0 })
    .recomb([
      [1.05, 0.02, 0.0],
      [0.01, 1.0, 0.01],
      [0.0, 0.04, 0.93],
    ])
    .linear(1.0, 3)
    .composite([{ input: inkLayer, blend: "soft-light" }])
    .webp({ quality: 80 })
    .toBuffer();

  await sharp(out).toFile(input + ".graded");
  const { rename } = await import("node:fs/promises");
  await rename(input + ".graded", input);
  console.log(`graded ${file} (${meta.width}x${meta.height})`);
}

const args = process.argv.slice(2);
const files = args.length ? args : (await readdir(dir)).filter((f) => f.endsWith(".webp"));
for (const f of files) await grade(f);
console.log("done:", files.length, "photos");
