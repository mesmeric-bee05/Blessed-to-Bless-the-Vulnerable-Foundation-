# Photography credits and licence record

All photographs on the site are real photographs. None is generated.

## Supplied by BBVF

| File | Source | Consent status |
| --- | --- | --- |
| `public/photos/bbvf-elderly-delivery.jpg` | BBVF Organization Profile, supplied 27 November 2026 | Recorded — supplied by BBVF for publication in its own profile |
| `public/photos/bbvf-wheelchairs.jpg` | BBVF Organization Profile, supplied 27 November 2026 | Recorded — supplied by BBVF for publication in its own profile |
| `public/photos/bbvf-sheep-rearing.jpg` | BBVF Organization Profile, supplied 27 November 2026 | Recorded — supplied by BBVF for publication in its own profile |
| `public/photos/bbvf-sam-cuma.jpg` | BBVF Organization Profile, supplied 27 November 2026 | Recorded — supplied by BBVF for the Executive Director's profile |
| `public/photos/community-support.jpg` | BBVF activity record, supplied 21 November 2026 (embedded in the foundation's Word document) | Pending — consent and safeguarding review to be confirmed by BBVF |

`service-elderly.jpg` and `service-disability.jpg` remain in `public/photos` but
are no longer referenced: the foundation's own photographs replace them on the
elderly-care and disability-inclusion cards, and in the hero.

### Brand assets

| File | Source |
| --- | --- |
| `public/brand/bbvf-logo.png` | BBVF's own logo (designed by the founder), extracted from the Organization Profile |
| `public/brand/bbvf-mark.png` | Header/footer mark cropped from the same logo |
| `src/app/icon.png`, `src/app/apple-icon.png` | App icons generated from the same logo |
| `public/og-brand.jpg` | Share card: the logo on the brand ink background |

## Licensed photography (Unsplash License)

Source: [unsplash.com](https://unsplash.com) (Unsplash License: free for
commercial and non-commercial use, modification permitted, no attribution
required). Each file below is labelled `Representative photograph` in the
interface and is never described as a BBVF photograph.

Only four licensed photographs remain on the site. Every other image is
BBVF's own.

| File | Used for | Unsplash photo ID |
| --- | --- | --- |
| `service-children.jpg` | Children & education card | `photo-1627423896085-e3e694d88e40` |
| `service-veterans.jpg` | Amputee veterans card | `photo-1581090122087-bdc8968e525f` |
| `campaign-veterans.jpg` | Beyond Service campaign card | `photo-1581090122087-bdc8968e525f` |
| `campaign-school.jpg` | Give a Child a Chance campaign card | `photo-1594608661623-aa0bd3a69d98` |

Replaced during the November 2026 update, and deleted from the repository so they
cannot be served by accident:

| Removed file | Replaced by |
| --- | --- |
| `hero-school.jpg` | `bbvf-sheep-rearing.jpg` in the home hero |
| `hero-supplies.jpg` | `bbvf-wheelchairs.jpg` and `bbvf-elderly-delivery.jpg` in the home hero |
| `service-elderly.jpg` | `bbvf-elderly-delivery.jpg` |
| `service-disability.jpg` | `bbvf-wheelchairs.jpg` |
| `campaign-ageing.jpg` | `bbvf-elderly-delivery.jpg` |
| `campaign-barriers.jpg` | `bbvf-wheelchairs.jpg` |

The home hero now shows only photographs BBVF supplied. The four licensed
photographs that remain cover the two focus areas for which no BBVF photograph
exists yet: children's education and amputee veterans.

The ID is the Cloudinary/Unsplash image identifier (`https://images.unsplash.com/<ID>`),
recorded so any image can be traced, re-fetched or replaced.

## Field film: what to send, and what the site requires

The "In the field" band on the home page shows a BBVF photograph until a clip is
supplied. The player is built and waiting; it appears automatically once the
files below exist and the environment variables point at them.

| What | Requirement | Why |
| --- | --- | --- |
| Clip | MP4 (H.264), 16:9, 20–40 seconds, under 8 MB, no music | A phone on mobile data should not download a cinematic file to see a delivery |
| Captions | A `.vtt` caption file in English | An uncaptioned clip excludes deaf and hard-of-hearing visitors, so the site will not publish one without it |
| Poster | A still JPEG from the same clip | Shows something before playback and avoids a layout jump |
| Transcript | A short written version, linked beside the player | Search engines and screen readers both benefit, and it survives a bad connection |
| Consent | A recorded consent for every identifiable person, guardian consent for anyone under 18, and a named safeguarding reviewer | Same rule as photographs; the player states this on screen |

Environment variables (all optional, all `NEXT_PUBLIC_`):

- `NEXT_PUBLIC_BBVF_FIELD_FILM` — e.g. `/media/field-visit.mp4`
- `NEXT_PUBLIC_BBVF_FIELD_FILM_CAPTIONS` — e.g. `/media/field-visit.en.vtt`
- `NEXT_PUBLIC_BBVF_FIELD_FILM_POSTER` — e.g. `/photos/bbvf-elderly-delivery.jpg`
- `NEXT_PUBLIC_BBVF_FIELD_FILM_TRANSCRIPT` — e.g. `/stories/a-november-drive`
- `NEXT_PUBLIC_BBVF_FIELD_FILM_DURATION` — e.g. `0:38`

If only the clip is set and the captions are missing, the photograph stays in
place. That is deliberate: it is better to show a still than an inaccessible
video.

## What BBVF should send next

To replace the licensed photographs with the foundation's own record, these are
the slots that need a real BBVF photograph, in priority order:

1. **Children's education** — a child receiving a bag, uniform or books, or a
   classroom the foundation has equipped. This is the one focus area where the
   site still falls back to licensed photography in two places (the programme
   card and the Back-to-School campaign).
2. **Amputee veterans** — a veteran at physiotherapy, being fitted, or back at
   work. Also still licensed in two places.
3. A higher-resolution copy of the courtyard photograph; the supplied file is
   1080px wide, which is enough for a card but not for a full-width band.
4. A short field clip (see the table above) — the player is built and waiting.

Three or four photographs and one clip would remove every licensed image from
the site.

For each: the JPEG as it came off the phone or camera is fine (no editing, no
WhatsApp-compressed copies if avoidable), plus who is in the frame and who gave
permission. Consent for every identifiable person — guardian consent for anyone
under 18 — must be on file before publication; the site labels anything still
under review and publishes a takedown route.
