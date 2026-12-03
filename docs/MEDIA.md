# Media: photography, licences and film

## What is on the site now

All imagery is photographic. There are no generated images anywhere on the site.

| Where | Source | Interface label |
| --- | --- | --- |
| Hero (first frame), "In the field" band, gallery lead, disability service card | `public/photos/community-support.jpg` — supplied by BBVF from its activity record | `Photograph supplied by BBVF` |
| Three remaining hero frames | Licensed photography | `Representative photograph` |
| Four service cards | Licensed photography | `Representative photograph` |
| Four campaign pages and cards | Licensed photography | `Representative photograph` |

The licensed photographs are used under the [Unsplash
License](https://unsplash.com/license), which permits commercial use and
modification without a required credit. They are chosen to depict the service or
the supplies involved, not to pass as BBVF beneficiaries: the interface says so
on the image itself, in the gallery introduction and in the campaign caption
strip. `docs/MEDIA-CREDITS.md` records the source of each file.

This keeps the media rule from `docs/CONTENT-GOVERNANCE.md` intact: show the
real work, and never borrow a face to manufacture emotion.

`community-support.jpg` carries `consent: "pending_review"` in the content file.
It comes from BBVF's own activity record, but the signed consent and safeguarding
review for the people in the frame must be confirmed by BBVF before it is treated
as cleared. The gallery publishes a takedown route on the same page.

## Replacing a licensed photograph with BBVF's own

1. Obtain the photograph from BBVF with written permission to publish it, and a
   signed consent record for every identifiable person (guardian consent for
   anyone under 18), reviewed by the named safeguarding reviewer.
2. Strip EXIF and GPS metadata before upload.
3. Save the JPEG in `public/photos/` at the size the slot needs (service cards
   1248×832, hero frames 880×1100, campaign images 1200×800), under 300 KB.
4. For a hero frame or the field band, add it to `fieldPhotos` in
   `src/content/service-art.ts` and reference it from `heroFrames` in
   `src/app/page.tsx`.
5. For a service card, change the matching entry in `serviceArt` (`src`, `width`,
   `height`, `alt`, `credit: "Photograph supplied by BBVF"`).
6. For a campaign, change the entry in `campaignPhotos` keyed by campaign slug.
7. Record the consent reference and review date in the media register.

Nothing else in the layout has to change: every slot is a fixed crop with
`object-cover`, so a new file with the right dimensions drops straight in.

### What BBVF's document did not contain

The Word document supplied in November 2026 embedded five images. Only one is
usable field photography. The others are an unrelated foundation's logo, the logo
of the Our Jamii platform, and two watermarked/stock images (an iStock wheelchair
photo and a generic silhouette). Those are deliberately not on the site. More
BBVF photography is needed to replace the licensed images — see the request list
in `docs/MEDIA-CREDITS.md`.

## Field video

The "In the field" band plays real footage when a file is available:

1. Put the consent-cleared file at `public/media/field-visit.mp4`
   (H.264/AAC, 16:9, under ~12 MB, no location metadata).
2. Set `NEXT_PUBLIC_BBVF_FIELD_FILM=/media/field-visit.mp4` for the environment.
3. Deploy. The supplied BBVF photograph stays as the poster frame.

Video must be served from this site's own origin: the Content Security Policy
allows `media-src 'self'` only, so an external player or CDN embed will not load.

Until then the band shows the supplied photograph with a slow pan and states
plainly that footage follows consent clearance.

## Media in the deployment repository

The JPEGs live in `public/photos` as part of this build. If a deployment is
created from a Git mirror that carries only text files, `npm run prebuild`
(`scripts/sync-media.mjs`) copies the same images from the canonical deployment
into `public/` before `next build`, so the finished deployment still serves every
image from its own origin. It skips any file that already exists, and fails the
build rather than ship pages with missing images. Commit the JPEGs to that
repository and the step becomes a no-op.

## Responsive sizes

Each photograph also ships a `-640.jpg` and a `-960.jpg` variant at the same
aspect ratio, generated with `npm run media:sizes` (`scripts/make-photo-sizes.mjs`,
which needs `sharp`). The `Photo` component offers all three through `srcset`
and `sizes`, so a phone downloads roughly 60–70 KB instead of 250 KB per image,
and a wide screen still receives the full crop. New photographs need the same
two variants before they are used, and `scripts/sync-media.mjs` and
`scripts/vercel-sync.sh` list them alongside the full-size file.
