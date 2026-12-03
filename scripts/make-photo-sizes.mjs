#!/usr/bin/env node
/**
 * Generate the responsive variants for every photograph in `public/photos`.
 *
 * A phone does not need a 1248px-wide JPEG. For each `name.jpg` this writes
 * `name-640.jpg`, `name-960.jpg` and matching `.webp` files at the same aspect
 * ratio, which the Photo component offers through srcset and a <picture>
 * source. WebP is roughly a third smaller than the JPEG at the same quality;
 * the JPEG stays as the fallback. Full-size files are never overwritten, so the
 * script is safe to re-run.
 *
 * Usage: npm run media:sizes   (requires sharp: npm i --no-save sharp)
 */

import { readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "photos");
const WIDTHS = [480, 640, 960];

async function main() {
  const files = (await readdir(dir)).filter(
    (file) => file.endsWith(".jpg") && !/-\d+\.jpg$/.test(file),
  );

  for (const file of files) {
    const source = join(dir, file);
    const meta = await sharp(source).metadata();
    for (const width of WIDTHS) {
      if (!meta.width || meta.width <= width) continue;
      const height = Math.round(((meta.height ?? 0) * width) / meta.width);
      const target = join(dir, file.replace(/\.jpg$/, `-${width}.jpg`));
      await sharp(source)
        .resize(width, height, { fit: "cover" })
        .jpeg({ quality: 72, mozjpeg: true, progressive: true })
        .toFile(target);
      const { size } = await stat(target);
      const webpTarget = join(dir, file.replace(/\.jpg$/, `-${width}.webp`));
      await sharp(source)
        .resize(width, height, { fit: "cover" })
        .webp({ quality: 45 })
        .toFile(webpTarget);
      const webp = await stat(webpTarget);
      console.log(
        `${file} → ${width}px (${Math.round(size / 1024)} KB jpeg, ${Math.round(
          webp.size / 1024,
        )} KB webp)`,
      );
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
