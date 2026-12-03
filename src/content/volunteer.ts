/**
 * Volunteer membership tiers.
 *
 * Source: BBVF described these tiers in its voice note of 26 November 2026 —
 * a KES 500 annual subscription, and a second KES 500 that comes with a branded
 * T-shirt. The wording below follows that description and adds nothing BBVF did
 * not say: a benefit appears here only if it was stated, and anything still
 * being finalised says so.
 *
 * No payment is taken on this site for a membership. Until a rail is connected,
 * a membership is arranged with the team and recorded in the volunteer register.
 */

export type VolunteerTier = {
  id: string;
  name: string;
  /** Amount in KES, or null when the tier is free. */
  amount: number | null;
  cadence: string;
  summary: string;
  includes: string[];
  note?: string;
  featured?: boolean;
};

export const volunteerTiers: VolunteerTier[] = [
  {
    id: "volunteer",
    name: "Volunteer",
    amount: null,
    cadence: "No subscription",
    summary:
      "Give your time on a supervised role, matched to a need a partner home has agreed to.",
    includes: [
      "A safeguarding induction before your first shift",
      "Roles matched to current, agreed needs",
      "No annual subscription",
    ],
  },
  {
    id: "member",
    name: "Annual volunteer member",
    amount: 500,
    cadence: "KES 500 a year",
    summary:
      "The yearly subscription BBVF described: it supports the running costs of the volunteer programme, not a campaign.",
    includes: [
      "Membership recorded in BBVF's volunteer register",
      "The same supervised roles, matched to agreed needs",
      "Renewed once a year",
    ],
    note: "Your subscription is separate from a campaign donation. It does not count toward a campaign target.",
    featured: true,
  },
  {
    id: "member-tshirt",
    name: "Annual member, with branded T-shirt",
    amount: 1000,
    cadence: "KES 1,000 a year",
    summary:
      "The same annual membership, plus the second KES 500 that comes with a BBVF branded T-shirt.",
    includes: [
      "Everything in the annual membership",
      "A BBVF branded T-shirt",
      "Renewed once a year",
    ],
    note: "T-shirt sizes and colours are confirmed with the team when you join.",
  },
];

/**
 * Shown wherever the tiers appear. This is the honest state of the scheme: the
 * amounts are BBVF's, the benefits are BBVF's, but no online payment exists yet,
 * so claiming a checkout would be a lie.
 */
export const volunteerTierNote =
  "These tiers are new. There is no online payment for a membership yet, so joining is arranged with the team through the form below — nothing is charged on this site, and a membership is only confirmed once the team has replied.";

/** Topic options used by the volunteer form, so a tier is recorded with the offer. */
export const volunteerTopicOptions = [
  "Volunteering — no membership",
  "Annual member — KES 500",
  "Annual member + T-shirt — KES 1,000",
  "Skilled or professional support",
  "Group or corporate team",
  "Something else",
];
