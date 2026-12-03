# Accessibility and performance record

This file records what has actually been checked, with what tooling, against
which build. It is a working record, not a claim of certification: automated
testing finds roughly a third of accessibility problems, and no assisted
user testing has been done yet.

## Standard

Target is **WCAG 2.2 level AA**, plus axe's best-practice rules where they do not
conflict with the brand. Every rule is checked at a phone viewport (390 × 844)
and a desktop viewport (1280 × 900).

## How to re-run

Both scripts drive a real Chrome over the DevTools protocol, so they measure the
deployed site rather than a local approximation.

```bash
# 1. Start a headless Chrome with a debugging port
chrome --headless --no-sandbox --remote-debugging-port=9222

# 2. Sweep every public page with axe-core
BASE_URL=https://bbvf-website-z2zbp7.freebuff.site npm run a11y

# 3. Optional: per-page transfer weight
BASE_URL=https://bbvf-website-z2zbp7.freebuff.site node scripts/page-weight.mjs
```

`npm run a11y` exits non-zero on any violation, so it can gate a release. Set
`VIEWPORT=phone` or `VIEWPORT=desktop` to sweep one size.

## Result: 24 November 2026

**30 of 30 page/viewport combinations pass with no violations.** Pages covered:
home, about, about/team, programmes, campaigns, one campaign detail page, impact,
get involved, transparency, contact, donate, gallery, privacy policy,
accessibility policy and safeguarding.

### What the sweep found, and what changed

| Finding | Pages | Fix |
| --- | --- | --- |
| Green text on the bone background measured 4.21:1 | home services list, gallery captions | Deepened `--color-clay` from `#24834a` to `#1f7a44`, which measures 4.8:1 on bone and 5.1:1 for white text on buttons |
| Muted index numbers and captions at 35–55% ink measured 2.2–3.9:1 | home, gallery | Raised to 70% ink, which clears 4.5:1 |
| Small text on the green closing band measured 3.1–3.6:1 | home | Band moved to the darker brand green and small text raised to 85–90% paper |
| `<dl>` contained a `<p>` between `<dt>` and `<dd>` | home | The reporting period moved inside the `<dd>` |
| Step cards were wrapped in `<div>`s directly inside `<ol>` | about | The reveal wrapper now renders as the `<li>` itself |
| Programme and campaign cards opened at `<h3>` straight after the `<h1>` | programmes, campaigns | A visually hidden `<h2>` gives the card grid its proper heading level |
| The logo link's `aria-label` did not contain its visible text | every page | The `aria-label` was removed; the visible wordmark is the accessible name, with a hidden ", home page" suffix |

### Intentionally not changed

- **The Cloudflare analytics beacon is blocked by the Content Security Policy.**
  The host injects it; the CSP refuses it, which logs one console error and costs
  Lighthouse's best-practices score. Allowing it would add a third-party tracker
  to a site that collects safeguarding enquiries, so it stays blocked. If BBVF
  ever wants that analytics, it should be a deliberate decision with a privacy
  notice update.
- **Admin pages are not in the sweep.** They are internal, behind sign-in, and
  not part of the public accessibility statement.
- **No screen-reader or keyboard-only user testing has been done yet,** and no
  independent audit. The accessibility statement says this plainly.

## Measured performance: 24 November 2026

Lighthouse 13, mobile emulation, simulated slow 4G, against production.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 99 | 100 | 92 | 100 |

Home page vitals: first contentful paint 1.8 s, largest contentful paint 1.8 s,
total blocking time 60 ms, cumulative layout shift 0, total transfer 798 KiB.

Per-page transfer weight on a phone viewport (Resource Timing, uncompressed):

| Page | Total | Images | JS | CSS | Fonts |
| --- | --- | --- | --- | --- | --- |
| Home | 528 KB | 250 KB | 154 KB | 14 KB | 84 KB |
| Programmes | 262 KB | — | 152 KB | 14 KB | 83 KB |
| Campaigns | 485 KB | 223 KB | 151 KB | 14 KB | 83 KB |
| Contact | 259 KB | — | 150 KB | 14 KB | 83 KB |
| Donate | 261 KB | — | 150 KB | 14 KB | 83 KB |
| Gallery | 408 KB | 148 KB | 151 KB | 14 KB | 83 KB |

### Known limits

- **Server response time is 0.6–0.7 s** on a cold request. That is the hosting
  edge, not the application; it is the remaining performance deduction.
- **Roughly 30 KB of the JavaScript bundle is unused** on first load. That is the
  framework's baseline, not page code.
- Lighthouse could not complete on `/donate` and `/campaigns` from this machine
  (the browser process was closed mid-run); those pages are covered by the axe
  sweep and the transfer-weight table instead of a Lighthouse score.
