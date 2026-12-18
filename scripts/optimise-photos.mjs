#!/usr/bin/env node
/**
 * scratch/photos-raw (originals from the current site) → public/img as WebP at
 * two widths, plus src/content/images.json mapping each original URL to its
 * local files and real aspect ratio. Re-runnable: existing outputs are skipped.
 */
import sharp from "sharp";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { basename, extname } from "node:path";

const photos = JSON.parse(readFileSync("src/content/source/photos.json", "utf8"));
const list = Array.isArray(photos) ? photos : photos.photos;
const WIDTHS = [800, 1600];
const out = {};
let i = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const p = list[i++];
      const name = basename(p.file, extname(p.file)).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      try {
        const img = sharp(p.file, { failOn: "none" }).rotate();
        const meta = await img.metadata();
        const w = meta.autoOrient?.width ?? meta.width, h = meta.autoOrient?.height ?? meta.height;
        const files = {};
        for (const target of WIDTHS) {
          const width = Math.min(target, w);
          const dest = `public/img/${name}-${target}.webp`;
          if (!existsSync(dest)) await sharp(p.file, { failOn: "none" }).rotate().resize({ width }).webp({ quality: 70, effort: 5 }).toFile(dest);
          files[target] = `/img/${name}-${target}.webp`;
        }
        const blur = await sharp(p.file, { failOn: "none" }).rotate().resize(16).webp({ quality: 40 }).toBuffer();
        out[p.sourceUrl] = { name, w, h, alt: p.alt ?? "", sm: files[800], lg: files[1600], blur: `data:image/webp;base64,${blur.toString("base64")}` };
      } catch (e) {
        console.error("skip", p.file, e.message);
      }
    }
  }),
);
writeFileSync("src/content/images.json", JSON.stringify(out, null, 0));
console.log("images", Object.keys(out).length);
