#!/usr/bin/env node
/**
 * Full accessibility sweep with axe-core, run against a running site.
 *
 * Usage:
 *   BASE_URL=https://example.com node scripts/a11y-sweep.mjs
 *   CHROME_PATH=/path/to/chrome node scripts/a11y-sweep.mjs
 *
 * Checks every public page against WCAG 2.0/2.1/2.2 level A and AA plus axe's
 * best-practice rules, at a phone viewport and a desktop viewport, and exits
 * non-zero when a violation is found. Requires axe-core and playwright-core.
 */

import { chromium } from "playwright-core";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axeSource = require.resolve("axe-core/axe.min.js");

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3000";
// Every public route the sitemap lists. `/about/team` used to be here and no
// longer exists, which turned a clean sweep into a 404 dressed up as a page.
const PAGES = [
  "/",
  "/about",
  "/about/governance",
  "/about/leadership",
  "/where-we-work",
  "/programs",
  "/programs/children-education",
  "/programs/elderly-care",
  "/programs/disability-inclusion",
  "/programs/amputee-veterans",
  "/campaigns",
  "/campaigns/ageing-with-dignity",
  "/campaigns/beyond-service",
  "/campaigns/breaking-barriers",
  "/campaigns/give-a-child-a-chance",
  "/impact",
  "/impact/reports",
  "/stories",
  "/events",
  "/gallery",
  "/get-involved",
  "/donate",
  "/donate/local",
  "/donate/international",
  "/donate/checkout",
  "/transparency",
  "/safeguarding",
  "/faq",
  "/contact",
  "/policies",
  "/policies/privacy",
  "/policies/accessibility",
  "/investors",
];
const VIEWPORTS = [
  { name: "phone", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 },
].filter((viewport) => !process.env.VIEWPORT || process.env.VIEWPORT === viewport.name);
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const browser = await chromium.connectOverCDP(process.env.CDP_URL ?? "http://127.0.0.1:9222");
const context = await browser.newContext();
let failures = 0;

for (const viewport of VIEWPORTS) {
  const page = await context.newPage();
  await page.setViewportSize({ width: viewport.width, height: viewport.height });

  for (const path of PAGES) {
    // A per-run query defeats any cached HTML, so a sweep never audits an older
    // build than the one now deployed.
    await page.goto(`${BASE}${path}?sweep=${Date.now()}`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(600);
    await page.addScriptTag({ path: axeSource });
    const result = await page.evaluate(async (tags) => {
      const report = await window.axe.run(document, { runOnly: { type: "tag", values: tags } });
      return report.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.slice(0, 4).map((node) => ({
          target: node.target.join(" "),
          summary: (node.failureSummary ?? "").replace(/\s+/g, " ").slice(0, 200),
        })),
        count: violation.nodes.length,
      }));
    }, TAGS);

    if (result.length === 0) {
      console.log(`PASS  ${viewport.name.padEnd(7)} ${path}`);
      continue;
    }

    failures += result.length;
    console.log(`FAIL  ${viewport.name.padEnd(7)} ${path}`);
    for (const violation of result) {
      console.log(`        ${violation.id} (${violation.impact}, ${violation.count} node${violation.count === 1 ? "" : "s"}): ${violation.help}`);
      for (const node of violation.nodes) console.log(`          ${node.target}\n            ${node.summary}`);
    }
  }

  await page.close();
}

await context.close();
await browser.close();
console.log(failures === 0 ? "\nNo violations." : `\n${failures} violation group(s) found.`);
process.exit(failures === 0 ? 0 : 1);
