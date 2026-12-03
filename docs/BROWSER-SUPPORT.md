# Browser and device support

## What the site now guarantees

| Browser family | Oldest version supported |
| --- | --- |
| iOS Safari | 14 (an iPhone 7 Plus stops at iOS 15.8 and is fully covered) |
| Safari (macOS) | 14 |
| Chrome / Android WebView | 87 |
| Edge (Chromium) | 88 |
| Firefox | 78 |

Everything else — desktop, laptop, iPad, Android tablet, small phones down to
320 CSS px — is covered by the responsive layout described in `docs/MEDIA.md`
and tested at 390 px and 1280 px per `docs/ACCESSIBILITY.md`.

## The failure this fixed

A recording of the site on an iPhone 7 Plus showed the page painting but
nothing responding: the menu button did nothing, the hero photographs never
rotated, the programme accordions stayed shut. Laptops were unaffected.

The cause was the build target, not the layout:

1. **Next.js 16 compiles client JavaScript for Chrome/Edge/Firefox 111 and
   Safari 16.4 by default.** An iPhone 7 Plus cannot install anything newer than
   iOS 15.8, so its Safari received a modern class static block (`static {}`)
   inside the client bundle. That is a syntax error, so the whole bundle fails
   to parse: no hydration, therefore no menu, no rotation, no accordion.
2. **A syntax lowering pass does not add missing APIs.** The bundle also called
   `Array.prototype.at`, `Object.hasOwn`, `String.prototype.replaceAll`,
   `Object.groupBy` and `structuredClone`, which old devices do not have.

## What was changed

- `package.json` now declares an explicit `browserslist`
  (`chrome >= 87`, `edge >= 88`, `firefox >= 78`, `safari >= 14`,
  `ios_saf >= 14`). Next.js reads it and lowers the client and server output.
- `src/instrumentation-client.ts` installs the missing APIs, each guarded by a
  `typeof` check so current browsers skip the work entirely. Next.js runs this
  file before the application's client code.
- `src/app/globals.css` now writes a plain fallback before every hand-written
  `color-mix()` declaration (hairlines, rules, card borders, lede and body
  prose, the woven pattern). `color-mix()` needs Safari 16.2+, so without the
  fallback those surfaces lost their colour on iOS 15. Tailwind's own opacity
  utilities already emit a hex fallback, which is why the rest of the palette
  survived.
- `src/components/site/SiteHeader.tsx` renders a `<noscript>` row of primary
  links, so navigation never depends on JavaScript running.

## How this was verified

```bash
npm run build
node -e '
const acorn = require("acorn"), fs = require("fs"), path = require("path");
const dir = path.join(".next", "static", "chunks");
let ok = 0, bad = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  try { acorn.parse(fs.readFileSync(path.join(dir, f), "utf8"), { ecmaVersion: 2020, sourceType: "module" }); ok++; }
  catch (e) { bad++; console.log("FAIL", f, e.message); }
}
console.log("parsed ok:", ok, "failed:", bad);
'
```

Every emitted client chunk parses as ES2020 (Safari 14), and no chunk contains
a class static block. The emitted stylesheet contains no `oklch()`, `:has()`,
`@container`, `@starting-style`, `light-dark()` or `field-sizing`, and every
`color-mix()` is preceded by a plain-colour fallback.

## Known limits

- This was verified by parsing the shipped output, not by running iOS 15 Safari.
  A real-device check on the iPhone 7 Plus after deployment is the last step.
- Internet Explorer and pre-Chromium Edge are not supported and are not worth
  supporting for this audience; the `noscript` navigation still works there.
- `backdrop-filter`, `position: sticky` and `aspect-ratio` degrade gracefully on
  very old engines but are not polyfilled.
