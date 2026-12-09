/**
 * The single source of truth for BBVF's public identity.
 *
 * CONTENT-INTEGRITY RULE: nothing in this file is invented. Values marked
 * `verified: false` or `null` are deliberately withheld from public rendering
 * until BBVF supplies and approves them (see docs/CONTENT-GOVERNANCE.md).
 */

export const site = {
  name: "Blessed to Bless the Vulnerable Foundation",
  shortName: "BBVF",
  legalName: "Blessed to Bless the Vulnerable Foundation",
  /** Official brand tagline, supplied by BBVF in its website design brief. */
  tagline: "Sharing Love, Spreading Hope, Transforming Lives.",
  description:
    "BBVF is a Nairobi-based Public Benefit Organization supporting vulnerable children, older persons, persons with disabilities and amputee veterans through education support, care outreach, assistive devices and reintegration.",
  county: "Nairobi County, Kenya",
  serviceAreas: [
    "Eastern Bypass corridor, Nairobi",
    "Spirit of Mercy Children's Home, Kamae, Kahawa West",
    "Murang'a County (2027 school-support drive)",
  ],
  founded: null as string | null,
  /**
   * Verified against BBVF's own Organization Profile, prepared from the
   * Constitution adopted in July 2026 (supplied by BBVF, November 2026).
   * The certificate number is still withheld because no copy has been supplied.
   */
  registration: {
    status: "registered" as const,
    note:
      "Registered as a Public Benefit Organization under the Public Benefit Organizations Act (CAP 134) and regulated by the Public Benefit Organizations Regulatory Authority (PBORA). Source: BBVF's Organization Profile, prepared from the Constitution adopted in July 2026. The certificate number is published once a copy has been supplied and checked.",
  },
  legalForm:
    "Voluntary, autonomous, non-partisan, non-profit-making body corporate with perpetual succession",
  regulator: "Public Benefit Organizations Regulatory Authority (PBORA)",
  constitutionAdopted: "July 2026",
  financialYear: "1 January – 31 December",
  executiveDirector: "Mr. Sam Cuma",
  postalAddress: "P.O. Box 1406-00200, Nairobi, Kenya",
  odcRegistration: null as string | null,
  contact: {
    // BBVF's own design brief and its outreach listings both give
    // +254 747 290 015, and BBVF has asked for a phone route on the site. The
    // number is published with its provenance stated; office hours are still
    // unpublished, so no availability is promised.
    phone: "+254747290015" as string | null,
    phoneDisplay: "0747 290 015",
    phoneStatus: "published",
    phoneNote:
      "Supplied by BBVF for its outreach and donation-drive listings. Kenya charges apply. If no one answers, send the form or email — a call is not logged as a report until someone answers. After a call, we follow up in writing with a link to this website, so anything you were told can be checked against the published page.",
    // Supplied by BBVF in its official website design brief (Nov 2026).
    email: "blessedtoblessthevulnerablefou@gmail.com" as string | null,
    referralEmail: "blessedtoblessthevulnerablefou@gmail.com",
    officeAddress: "Registered office: Nairobi, Kenya" as string | null,
    officeHours: null as string | null,
    whatsappPolicy:
      "We will never ask for your M-Pesa PIN, card number, password or ID documents by phone, WhatsApp, email or social media.",
  },
  social: [] as { label: string; href: string }[],
  externalProfile: {
    label: "Our Jamii community profile",
    href: "https://jamii.esoqo.com/o/blessed-to-bless-the-vulnerable-foundation",
  },
  // Public launch. `prelaunch` remains available for a staging build, but the
  // site no longer ships a banner: content status is stated on the pages that
  // own it (governance, reports, impact) instead of across the whole site.
  status: (process.env.NEXT_PUBLIC_SITE_STATUS ?? "live") as
    | "prelaunch"
    | "live",
  /**
   * The address the site is served from today. The earlier default,
   * https://www.bbvf.org, is a domain BBVF does not own and does not resolve;
   * every canonical tag and sitemap entry pointed at it. See
   * src/lib/site-url.ts for the one place to change when the real domain is
   * live.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bbvf-website-z2zbp7.freebuff.site",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  {
    label: "About us",
    href: "/about",
    description: "Who we are, how we are governed and who is accountable.",
    children: [
      { label: "Our story & mission", href: "/about" },
      { label: "Governance", href: "/about/governance" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Where we work", href: "/where-we-work" },
    ],
  },
  {
    label: "Our focus areas",
    href: "/programs",
    description: "Four focus areas, each with a clear beneficiary group.",
    children: [
      { label: "Children & education", href: "/programs/children-education" },
      { label: "Elderly care", href: "/programs/elderly-care" },
      { label: "Disability inclusion", href: "/programs/disability-inclusion" },
      { label: "Amputee veterans", href: "/programs/amputee-veterans" },
    ],
  },
  {
    label: "Our campaigns",
    href: "/campaigns",
    description: "Active fundraising appeals with published targets.",
  },
  {
    label: "Our impact",
    href: "/impact",
    description: "What has been delivered, what is pending and how we report.",
    children: [
      { label: "Impact & evidence", href: "/impact" },
      { label: "Reports", href: "/impact/reports" },
      { label: "Stories & updates", href: "/stories" },
    ],
  },
  {
    label: "Get involved",
    href: "/get-involved",
    description: "Volunteer, partner, fundraise or give in kind.",
    children: [
      { label: "Ways to help", href: "/get-involved" },
      { label: "Volunteer membership", href: "/get-involved#membership" },
      { label: "Refer a beneficiary", href: "/get-involved#refer" },
      { label: "Events & drives", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Institutional partners", href: "/investors" },
    ],
  },
  { label: "Transparency", href: "/transparency" },
  { label: "Contact us", href: "/contact" },
];

export const footerNav: { title: string; items: { label: string; href: string }[] }[] =
  [
    {
      title: "Organisation",
      items: [
        { label: "About BBVF", href: "/about" },
        { label: "Governance", href: "/about/governance" },
        { label: "Leadership", href: "/about/leadership" },
        { label: "Where we work", href: "/where-we-work" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Our work",
      items: [
        { label: "Programs", href: "/programs" },
        { label: "Campaigns", href: "/campaigns" },
        { label: "Impact", href: "/impact" },
        { label: "Stories", href: "/stories" },
        { label: "Reports", href: "/impact/reports" },
      ],
    },
    {
      title: "Take action",
      items: [
        { label: "Donate", href: "/donate" },
        { label: "Volunteer", href: "/get-involved#volunteer" },
        { label: "Volunteer membership", href: "/get-involved#membership" },
        { label: "Partner with us", href: "/get-involved#partner" },
        { label: "Refer a beneficiary", href: "/get-involved#refer" },
        { label: "Institutional giving", href: "/donate/international" },
        { label: "Events", href: "/events" },
      ],
    },
    {
      title: "Trust & policies",
      items: [
        { label: "Transparency hub", href: "/transparency" },
        { label: "Safeguarding", href: "/safeguarding" },
        { label: "Privacy notice", href: "/policies/privacy" },
        { label: "Accessibility statement", href: "/policies/accessibility" },
        { label: "All policies", href: "/policies" },
      ],
    },
  ];
