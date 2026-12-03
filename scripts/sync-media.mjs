#!/usr/bin/env node
/**
 * Media mirror for deployments that build from a repository without binaries.
 *
 * The photographs in `public/photos` are part
 * of the canonical build. Some deployment pipelines (Vercel building from a
 * text-only Git mirror) cannot carry the JPEGs, so this step copies them from
 * the canonical deployment into `public/` before `next build` runs. The built
 * site then serves every image from its own origin, so the Content Security
 * Policy (`img-src 'self'`) is unchanged and no browser request leaves the site.
 *
 * Behaviour:
 *   - Files already present are never overwritten (local builds are untouched).
 *   - On Vercel, the canonical origin defaults to the BBVF production site.
 *   - Override with BBVF_MEDIA_ORIGIN, or disable with BBVF_SKIP_MEDIA_MIRROR=1.
 *   - A failed download fails the build: shipping pages with missing images is
 *     worse than a loud build error.
 *
 * Once the JPEGs are committed to the deployment repository, this script simply
 * finds every file already in place and exits without a network request.
 */

import { mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const MEDIA = [
  // Every photograph, plus its 480/640/960 responsive variants. Generated
  // from public/photos so a new image cannot be forgotten on a mirror build.
  'photos/bbvf-elderly-delivery-480.jpg',
  'photos/bbvf-elderly-delivery-640.jpg',
  'photos/bbvf-elderly-delivery-960.jpg',
  'photos/bbvf-elderly-delivery.jpg',
  'photos/bbvf-sam-cuma-480.jpg',
  'photos/bbvf-sam-cuma-640.jpg',
  'photos/bbvf-sam-cuma.jpg',
  'photos/bbvf-sheep-rearing-480.jpg',
  'photos/bbvf-sheep-rearing-640.jpg',
  'photos/bbvf-sheep-rearing.jpg',
  'photos/bbvf-wheelchairs-480.jpg',
  'photos/bbvf-wheelchairs-640.jpg',
  'photos/bbvf-wheelchairs.jpg',
  'photos/campaign-school-480.jpg',
  'photos/campaign-school-640.jpg',
  'photos/campaign-school-960.jpg',
  'photos/campaign-school.jpg',
  'photos/campaign-veterans-480.jpg',
  'photos/campaign-veterans-640.jpg',
  'photos/campaign-veterans-960.jpg',
  'photos/campaign-veterans.jpg',
  'photos/community-support-480.jpg',
  'photos/community-support-640.jpg',
  'photos/community-support-960.jpg',
  'photos/community-support.jpg',
  'photos/service-children-480.jpg',
  'photos/service-children-640.jpg',
  'photos/service-children-960.jpg',
  'photos/service-children.jpg',
  'photos/service-veterans-480.jpg',
  'photos/service-veterans-640.jpg',
  'photos/service-veterans-960.jpg',
  'photos/service-veterans.jpg',
  // Brand assets: the founder-designed logo, the header mark and the OG card.
  'brand/bbvf-logo.png',
  'brand/bbvf-mark.png',
  'og-brand.jpg',
];

const DEFAULT_ORIGIN = "https://bbvf-website-z2zbp7.freebuff.site";

async function exists(path) {
  try {
    const info = await stat(path);
    return info.size > 0;
  } catch {
    return false;
  }
}

async function main() {
  if (process.env.BBVF_SKIP_MEDIA_MIRROR === "1") return;

  const missing = [];
  for (const relative of MEDIA) {
    if (!(await exists(join(root, "public", relative)))) missing.push(relative);
  }
  if (missing.length === 0) return;

  const origin = (
    process.env.BBVF_MEDIA_ORIGIN ??
    (process.env.VERCEL ? DEFAULT_ORIGIN : "")
  ).replace(/\/+$/, "");

  if (!origin) {
    console.warn(
      `[media] ${missing.length} media file(s) are missing and no media origin is configured. ` +
        "Set BBVF_MEDIA_ORIGIN or commit the files.",
    );
    return;
  }

  console.log(`[media] mirroring ${missing.length} file(s) from ${origin}`);
  for (const relative of missing) {
    const expected = relative.endsWith(".png") ? "image/png" : "image/jpeg";
    const response = await fetch(`${origin}/${relative}`, {
      headers: { accept: expected },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      throw new Error(`[media] ${relative}: HTTP ${response.status}`);
    }
    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith(expected)) {
      throw new Error(`[media] ${relative}: unexpected content-type ${type}`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 1024) {
      throw new Error(`[media] ${relative}: suspiciously small response`);
    }
    const destination = join(root, "public", relative);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, bytes);
    console.log(`[media] ${relative} (${Math.round(bytes.length / 1024)} KB)`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
