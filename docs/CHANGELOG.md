# Changelog

## 9 December 2026 — Paystack card rail, private link withdrawn

**Paystack is now the preferred card rail.** `/api/donations/intent` starts a
Paystack hosted checkout in KES when `PAYSTACK_SECRET_KEY` is set, and falls
back to Stripe only when it is not. A new endpoint, `/api/webhooks/paystack`,
verifies the `x-paystack-signature` HMAC-SHA512 over the raw body, compares the
paid amount in minor units and the currency with the stored donation, and
credits the gift only on `charge.success` with `status=success`. Refunds arrive
through `refund.processed`. The rail stays switched off until the key exists,
and `/donate`, `/donate/checkout` and `/donate/status` name the provider that is
actually configured. `npm run payments:check` reports the new variable.

**The pending card box now names the right provider.** With no card key set, the
card block on `/donate` and the card row on `/donate/status` fell back to naming
Stripe, though Paystack is the expected rail. Both now name Paystack until a
provider is configured, and the status row describes what a donor *would* do
rather than what they can do now.

**The private handover link is withdrawn.** `public/handover/` is deleted and
redeployed, so the unlisted delivery link sent to BBVF on 9 December no longer
resolves. The documents remain in this chat and can be resent on request.

## 24 November 2026 — responsive pass

**Phones download a third of the bytes.** Every photograph ships 640px and
960px variants beside the full-size file (`npm run media:sizes`), offered through
`srcset`/`sizes` by the new `Photo` component. A 390px phone now receives the
640px file; a desktop still gets the full crop. The collapsed service panels no
longer download their photographs at all.

**iOS no longer zooms into forms.** Inputs, selects and textareas render at 16px
on screens below 768px, which stops Safari's automatic zoom-on-focus. Combined
with `viewport-fit=cover` and safe-area padding, forms stay still on notched
phones.

**Tap targets.** Breadcrumbs, footer links, policy links and inline CTAs now
render at least 32px tall, above the WCAG 2.2 24px minimum.

**Form submit buttons use the brand green** on light surfaces, matching every
other primary action on the site.

**Verified at 320, 360, 390, 414 and 768px:** no horizontal scrolling on any
page, no clipped content, and no layout shift from the photograph swap
(intrinsic width and height are always set).

### How this repository reaches Vercel

This repository is still the original scaffold. A deployment therefore applies
the reviewed source patch and copies the photographs during its install step
(`scripts/vercel-sync.sh`), and the build stops with a clear error if the patch
no longer applies. Committing the site source here, then deleting that script
and the `installCommand` in `vercel.json`, removes the indirection.

## 24 November 2026

**Photography replaces every illustration.** The four service cards, the
three hero frames, the gallery and the four campaign pages now use real
photographs. BBVF's own photograph opens the hero, the field band and the
gallery, and is labelled "Photograph supplied by BBVF". The rest are licensed
photographs labelled "Representative photograph", recorded in
`docs/MEDIA-CREDITS.md`. No generated image remains on the site.

**Every campaign has its own image,** keyed by campaign slug in
`campaignPhotos` so a CMS copy change cannot detach it.

**Intake forms fixed.** Every message form sent two columns that only exist on
the donations table, so the database rejected the insert and the site answered
with a retry message. Each form now writes exactly the columns its own table
declares, and the newsletter no longer sends an intake reference it has no
column for. All eight forms verified end to end.

**Navigation no longer wraps** at 1280–1440 px, and the brand palette is applied
consistently (blue for navigation and links, green for actions).
