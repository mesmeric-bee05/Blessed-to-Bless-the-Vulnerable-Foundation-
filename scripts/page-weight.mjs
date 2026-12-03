#!/usr/bin/env node
/**
 * Report the transfer weight of each public page, split by asset type.
 *
 * Usage (the same Chrome that scripts/a11y-sweep.mjs uses):
 *   BASE_URL=https://example.com node scripts/page-weight.mjs
 *   CDP_URL=http://127.0.0.1:9222 BASE_URL=https://example.com node scripts/page-weight.mjs
 *
 * Uses the browser's own Resource Timing data after each load, so the numbers
 * match what a visitor actually downloads. Useful for spotting a page that has
 * grown heavy, or a photograph that was added at full size by mistake.
 */

import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const PAGES = ["/", "/programs", "/campaigns", "/contact", "/donate", "/gallery"];

const browser = await chromium.connectOverCDP(process.env.CDP_URL ?? "http://127.0.0.1:9222");
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();

for (const path of PAGES) {
  try {
    await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  } catch (error) {
    console.log(`${path.padEnd(12)} could not be measured: ${error instanceof Error ? error.message.split("\n")[0] : error}`);
    continue;
  }
  await page.waitForTimeout(2500);
  const data = await page.evaluate(() => {
    const entries = performance.getEntriesByType("resource");
    const sum = (test) =>
      Math.round(entries.filter(test).reduce((total, entry) => total + (entry.transferSize || entry.encodedBodySize || 0), 0) / 1024);
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      html: Math.round(((navigation && navigation.transferSize) || 0) / 1024),
      images: sum((entry) => /\.(jpg|jpeg|png|webp|avif|svg)$/.test(entry.name)),
      scripts: sum((entry) => /\.js$/.test(entry.name)),
      styles: sum((entry) => /\.css$/.test(entry.name)),
      fonts: sum((entry) => /\.(woff2?|ttf)$/.test(entry.name)),
      requests: entries.length,
      domNodes: document.querySelectorAll("*").length,
    };
  });
  const total = data.html + data.images + data.scripts + data.styles + data.fonts;
  console.log(
    `${path.padEnd(12)} total ${String(total).padStart(5)} KB  html ${String(data.html).padStart(3)}  img ${String(data.images).padStart(4)}  js ${String(data.scripts).padStart(3)}  css ${String(data.styles).padStart(2)}  font ${String(data.fonts).padStart(3)}  req ${data.requests}  nodes ${data.domNodes}`,
  );
}

await context.close();
await browser.close();
