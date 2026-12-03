/**
 * Imagery for the service model and the campaigns.
 *
 * PROVENANCE RULE: every image here is a real photograph or a photograph
 * supplied by BBVF — never a generated image, and never a picture presented as
 * something it is not. Three sources exist:
 *
 *   1. BBVF field photography, supplied by the foundation, credited in the
 *      interface as "Photograph supplied by BBVF".
 *   2. Licensed editorial photography (Unsplash License: free for commercial
 *      use, modification permitted). These are labelled "Representative
 *      photograph" wherever they appear and are chosen to show the service, not
 *      to imply that the people in them are BBVF beneficiaries.
 *   3. New BBVF photography replaces either of the above as it is released. Drop
 *      a file into public/photos and point the entry at it.
 *
 * See docs/MEDIA.md for the consent policy that governs source 1.
 */

export type ServiceArt = {
  slug: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short label for the service, used as an eyebrow. */
  kicker: string;
  /** One line describing the action in the frame. */
  action: string;
  /** What the photograph illustrates, in plain language. */
  caption: string;
  place: string;
  /** Provenance label shown over the image. */
  credit: string;
  /** Three concrete actions a supporter is actually funding. */
  steps: string[];
};

export const serviceArt: ServiceArt[] = [
  {
    slug: "children-education",
    src: "/photos/service-children.jpg",
    width: 1248,
    height: 832,
    alt: "Photograph of four schoolgirls in blue uniforms holding their textbooks outside a classroom.",
    kicker: "Children & education",
    action: "School kit handed over at the gate",
    caption:
      "A school bag, exercise books and a pair of shoes are matched to what one named learner is missing — then a home or care-home visit checks that the child actually stayed in class.",
    place: "Eastern Bypass corridor · Kamae, Kahawa West",
    credit: "Representative photograph",
    steps: [
      "Uniforms, shoes and school bags",
      "Exercise books and writing materials",
      "Follow-up visits that check attendance",
    ],
  },
  {
    slug: "elderly-care",
    src: "/photos/bbvf-elderly-delivery.jpg",
    width: 1200,
    height: 900,
    alt: "Photographs of mattresses, food, toiletries and household supplies stacked on a paved courtyard beside staff and volunteers at an elderly people's home.",
    kicker: "Elderly care",
    action: "A delivery agreed with the home, not chosen for it",
    caption:
      "Food, bedding and hygiene items handed over at an elderly people's home against a list its own leadership drew up. Companionship visits and grief support are treated as care, not as an extra.",
    place: "Care homes and community settings, Nairobi County",
    credit: "Photograph supplied by BBVF",
    steps: [
      "Food staples, bedding and clothing",
      "Walking frames and fall-prevention equipment",
      "Companionship and grief counselling",
    ],
  },
  {
    slug: "disability-inclusion",
    src: "/photos/bbvf-wheelchairs.jpg",
    width: 900,
    height: 1200,
    alt: "Photograph of three children seated in new wheelchairs in a paved garden, with two adults standing beside them.",
    kicker: "Disability inclusion",
    action: "Wheelchairs handed to the children who needed them",
    caption:
      "Wheelchairs given to children with disabilities at a partner care setting. Each chair is sized to the child it is for, because the barrier being removed is access to school, play and community — not the device itself.",
    place: "Nairobi County",
    credit: "Photograph supplied by BBVF",
    steps: [
      "Assistive devices assessed for fit",
      "Inclusive learning materials",
      "Rehabilitation and referral support",
    ],
  },
  {
    slug: "amputee-veterans",
    src: "/photos/service-veterans.jpg",
    width: 1248,
    height: 832,
    alt: "Photograph of a person walking with a prosthetic leg and forearm crutches along a path.",
    kicker: "Amputee veterans",
    action: "Rehabilitation, then a route back to work",
    caption:
      "Prosthetic and mobility support is paired with physiotherapy, confidential counselling and skills pathways, so reintegration is physical, social and economic rather than a single fitting.",
    place: "Nairobi County and referral partners",
    credit: "Representative photograph",
    steps: [
      "Prosthetic and mobility support",
      "Physiotherapy and follow-up",
      "Skills, enterprise and dignified work",
    ],
  },
];

export const artBySlug: Record<string, ServiceArt> = Object.fromEntries(
  serviceArt.map((art) => [art.slug, art]),
);

export type CampaignPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
};

/**
 * One photograph per campaign. Keyed by campaign slug so it survives a CMS
 * override of the campaign copy.
 */
export const campaignPhotos: Record<string, CampaignPhoto> = {
  "ageing-with-dignity": {
    src: "/photos/bbvf-elderly-delivery.jpg",
    width: 1200,
    height: 900,
    alt: "Photograph of mattresses, food, toiletries and household supplies stacked on a paved courtyard beside staff and volunteers at an elderly people's home.",
    credit: "Photograph supplied by BBVF",
  },
  "beyond-service": {
    src: "/photos/campaign-veterans.jpg",
    width: 1200,
    height: 800,
    alt: "Photograph of a prosthetic limb being held and checked in two hands.",
    credit: "Representative photograph",
  },
  "breaking-barriers": {
    src: "/photos/bbvf-wheelchairs.jpg",
    width: 900,
    height: 1200,
    alt: "Photograph of three children seated in new wheelchairs in a paved garden, with two adults standing beside them.",
    credit: "Photograph supplied by BBVF",
  },
  "give-a-child-a-chance": {
    src: "/photos/campaign-school.jpg",
    width: 1200,
    height: 800,
    alt: "Photograph of children walking to school in a line, each carrying a bright backpack.",
    credit: "Representative photograph",
  },
};

export function campaignPhoto(slug: string): CampaignPhoto | undefined {
  return campaignPhotos[slug];
}

/**
 * Real photography supplied by BBVF.
 *
 * PROVENANCE RULE: these are photographs from BBVF's own activity record, not
 * stock images and not generated. Each carries the source and its consent
 * status; anything still under review is labelled in the interface and is
 * listed for a takedown check at every review. Add a photograph here and it is
 * used ahead of the licensed photography for that service.
 */
export type FieldPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  kicker: string;
  caption: string;
  place: string;
  credit: string;
  consent: "recorded" | "pending_review";
};

export const fieldPhotos: FieldPhoto[] = [
  {
    id: "elderly-home-delivery",
    src: "/photos/bbvf-elderly-delivery.jpg",
    width: 1200,
    height: 900,
    alt: "Photograph of mattresses, food, toiletries and household supplies stacked on a paved courtyard beside staff and volunteers at an elderly people's home.",
    kicker: "Supplies delivered to an elderly people's home",
    caption:
      "Food, bedding, toiletries and household supplies handed over at an elderly people's home. Photograph supplied by BBVF from its Organization Profile.",
    place: "Nairobi County",
    credit: "Photograph supplied by BBVF",
    consent: "recorded",
  },
  {
    id: "wheelchair-donation",
    src: "/photos/bbvf-wheelchairs.jpg",
    width: 900,
    height: 1200,
    alt: "Photograph of three children seated in new wheelchairs in a paved garden, with two adults standing beside them.",
    kicker: "Wheelchairs handed over",
    caption:
      "Wheelchairs given to children with disabilities, with the adults caring for them alongside. Photograph supplied by BBVF from its Organization Profile.",
    place: "Nairobi County",
    credit: "Photograph supplied by BBVF",
    // Three children are identifiable in this frame. The photograph comes from
    // BBVF's own profile, but no guardian consent record has been supplied yet,
    // so the interface states that review is outstanding rather than asserting
    // consent the foundation has not shown us. Flip to "recorded" only when the
    // signed guardian consents are on file.
    consent: "pending_review",
  },
  {
    id: "sheep-rearing",
    src: "/photos/bbvf-sheep-rearing.jpg",
    width: 900,
    height: 1200,
    alt: "Photograph of three sheep tethered in a paved yard beside a hedge.",
    kicker: "Sheep rearing",
    caption:
      "Sheep rearing, one of the Foundation's own income-generating activities under its socioeconomic empowerment work. Photograph supplied by BBVF from its Organization Profile.",
    place: "Nairobi County",
    credit: "Photograph supplied by BBVF",
    consent: "recorded",
  },
  {
    id: "community-support",
    src: "/photos/community-support.jpg",
    width: 1080,
    height: 718,
    alt: "Photograph of adults seated in wheelchairs in a courtyard, waiting together in the shade.",
    kicker: "Mobility support, in the community",
    caption:
      "Adults gathered in a courtyard with their wheelchairs. Photograph supplied by BBVF from its activity record.",
    place: "Nairobi County",
    credit: "Photograph supplied by BBVF",
    consent: "pending_review",
  },
];

export const fieldPhoto: FieldPhoto = fieldPhotos[0]!;
