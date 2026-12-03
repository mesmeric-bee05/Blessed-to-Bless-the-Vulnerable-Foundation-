#!/usr/bin/env node
/**
 * Live audit: every URL in the sitemap, plus every internal link on those pages.
 *
 * Usage:
 *   BASE_URL=https://bbvf-website-z2zbp7.freebuff.site node scripts/live-audit.mjs
 *
 * For each sitemap URL it checks the HTTP status, that there is exactly one <h1>,
 * that a <title> and a canonical link exist, that the title is not doubled by the
 * layout template, that the language and viewport are set, and that every <img>
 * carries an alt attribute. It then checks every unique internal link once, so a
 * dead route is reported even if it is only linked from one page.
 *
 * Exits non-zero when any page or link fails.
 */

const base = (process.env.BASE_URL ?? "http://127.0.0.1:3000").replace(/\/+$/, "");

const problems = [];
const note = (where, message) => problems.push(`${where}: ${message}`);

async function text(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "BBVF-live-audit/1.0", accept: "text/html" },
    redirect: "follow",
  });
  return { status: response.status, type: response.headers.get("content-type") ?? "", body: await response.text() };
}

function count(re, haystack) {
  return (haystack.match(re) ?? []).length;
}

const sitemapXml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname || "/")
  .filter((path) => !path.startsWith("/admin"));

const internal = new Set();
let checked = 0;

for (const path of paths) {
  let page;
  try {
    page = await text(`${base}${path}`);
  } catch (error) {
    note(path, `request failed (${error instanceof Error ? error.message : error})`);
    continue;
  }
  checked += 1;
  const html = page.body;

  if (page.status !== 200) note(path, `HTTP ${page.status}`);
  if (!page.type.includes("text/html")) note(path, `content-type ${page.type}`);

  const h1 = count(/<h1[\s>]/gi, html);
  if (h1 !== 1) note(path, `${h1} <h1> elements`);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "";
  if (!title) note(path, "no <title>");
  if (title && (title.match(/— BBVF/g) ?? []).length > 1) note(path, `title repeats the site name: "${title}"`);
  if (title.length > 65) note(path, `title is ${title.length} chars`);

  if (!/<link[^>]+rel="canonical"/i.test(html)) note(path, "no canonical link");
  if (!/<html[^>]+lang="/i.test(html)) note(path, "no lang on <html>");
  if (!/name="viewport"/i.test(html)) note(path, "no viewport meta");
  if (!/name="description"/i.test(html)) note(path, "no meta description");

  // Every <img> needs an alt attribute (empty alt is fine for decoration).
  for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
    if (!/\balt=/.test(tag)) note(path, `image without alt: ${tag.slice(0, 90)}`);
  }

  for (const match of html.matchAll(/href="([^"#?]+)[^"]*"/g)) {
    const href = match[1];
    if (!href.startsWith("/")) continue;
    if (href.startsWith("/_next/")) continue;
    internal.add(href);
  }
  console.log(`OK    ${path}`);
}

let linksChecked = 0;
for (const href of [...internal].sort()) {
  linksChecked += 1;
  try {
    const response = await fetch(`${base}${href}`, { method: "GET", redirect: "follow" });
    if (response.status >= 400) note(href, `internal link returns HTTP ${response.status}`);
  } catch (error) {
    note(href, `internal link failed (${error instanceof Error ? error.message : error})`);
  }
}

console.log(
  `\n${checked} sitemap page(s) and ${linksChecked} internal link(s) checked.`,
);
if (problems.length === 0) {
  console.log("No problems found.");
  process.exit(0);
}
console.log(`\n${problems.length} problem(s):`);
for (const problem of problems) console.log(`  ${problem}`);
process.exit(1);
