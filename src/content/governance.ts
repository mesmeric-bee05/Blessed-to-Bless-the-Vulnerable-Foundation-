/**
 * Governance facts, board and status register.
 *
 * Source of record: BBVF's Organization Profile, prepared from the Constitution
 * adopted in July 2026 and supplied by BBVF in November 2026. Anything not in
 * that document stays marked as pending rather than being filled in.
 */

export const legalFacts = [
  { label: "Legal name", value: "Blessed to Bless the Vulnerable Foundation" },
  {
    label: "Legal status",
    value:
      "Public Benefit Organization (PBO) registered under the Public Benefit Organizations Act, CAP 134",
  },
  {
    label: "Character",
    value:
      "Voluntary, autonomous, non-partisan, non-profit-making body corporate with perpetual succession",
  },
  { label: "Membership", value: "Non-membership organization" },
  {
    label: "Regulator",
    value: "Public Benefit Organizations Regulatory Authority (PBORA)",
  },
  { label: "Constitution adopted", value: "July 2026" },
  { label: "Financial year", value: "1 January – 31 December" },
  { label: "Registered office", value: "Nairobi, Kenya" },
  { label: "Postal address", value: "P.O. Box 1406-00200, Nairobi" },
  { label: "Executive Director", value: "Mr. Sam Cuma" },
  {
    label: "Intended beneficiaries",
    value: "Children, older persons and persons with disabilities",
  },
] as const;

/** Named in the Constitution as the board that subscribed and adopted it. */
export const boardMembers = [
  { name: "Samuel Kiriaku Warutere", role: "Chairperson" },
  { name: "Jennifer Wambui Kihara", role: "Secretary" },
  { name: "Esther Nyawira Kiriaku", role: "Treasurer" },
  { name: "Kezia Njoki Mburu", role: "Board member" },
  { name: "Allan Mburu Mathenge", role: "Board member" },
] as const;

export const boardRules = [
  "Five to nine directors, three of whom hold the honorary posts of Chairperson, Secretary and Treasurer.",
  "At least three directors must be unrelated to each other, and at least one third must be Kenyan citizens resident in Kenya.",
  "Three-year terms, renewable once.",
  "At least four Board meetings a year, with a quorum of three directors.",
  "Directors are not paid for their service and are reimbursed only for expenses properly incurred.",
  "Any material personal interest must be declared, and the director may not vote on that matter.",
] as const;

export const governance = {
  statement:
    "BBVF is building the governance record that institutional funders, partner homes and the people it serves are entitled to see. Its legal status and founding board are now confirmed from its own Constitution; the items still in progress — a published certificate number, ODPC registration, audited accounts — are stated as such rather than filled in with a template.",
  commitments: [
    {
      title: "Named accountability",
      body: "Every public claim, campaign figure and media asset will carry an internal approval owner and a review date. The public site will show the date on which content was last reviewed.",
    },
    {
      title: "Separated duties",
      body: "Finance approval, content publishing and safeguarding review are separate responsibilities. No single person should be able to publish a beneficiary story and approve its consent record.",
    },
    {
      title: "Consent before publication",
      body: "No image, name or story of an identifiable beneficiary is published without a recorded consent, guardian consent where the person is a minor, and a named safeguarding reviewer's approval.",
    },
    {
      title: "Documented decisions",
      body: "Payment providers, data processors and material changes to how donor money is handled are recorded as written decisions with an owner, a date and the reason.",
    },
    {
      title: "Honest reporting",
      body: "Where a figure is not yet reconciled, the site says so. We do not display an unsourced statistic, an invented testimonial or a progress bar that cannot be traced to a record.",
    },
  ],
  register: [
    {
      item: "Legal entity type and registration",
      status: "Confirmed",
      detail:
        "Registered as a Public Benefit Organization under the Public Benefit Organizations Act (CAP 134), regulated by PBORA. Source: BBVF's Organization Profile, prepared from the Constitution adopted in July 2026.",
    },
    {
      item: "Registration certificate number",
      status: "Awaiting document",
      detail:
        "The certificate number itself is not yet published, because no copy has been supplied for checking. It will be added here alongside the issuing date once it is.",
    },
    {
      item: "ODPC data-controller registration",
      status: "In progress",
      detail:
        "Charities in Kenya must register with the Office of the Data Protection Commissioner. The certificate number will be published here once issued and verified.",
    },
    {
      item: "Board and leadership profiles",
      status: "Founding board published",
      detail:
        "The five directors named in the Constitution are published with their roles on the leadership page, together with the Executive Director. Individual photographs and fuller biographies are added as each person supplies them and consents.",
    },
    {
      item: "Banking and independent audit",
      status: "Required by Constitution",
      detail:
        "All financial transactions are conducted through a bank account. A registered auditor is appointed at the General Meeting, and audited accounts are submitted to the Authority within six months of the financial year end. No statements have been published yet.",
    },
    {
      item: "Audited or reviewed financial statements",
      status: "Not yet available",
      detail:
        "No audited statements have been supplied. When available they will be published as accessible documents alongside a plain-language summary.",
    },
    {
      item: "Safeguarding policies",
      status: "Published — adoption pending",
      detail:
        "The safeguarding policy and the child protection policy are published in full on this site, together with a live reporting route. The board has not yet recorded formal adoption and counsel has not reviewed them; both pages state this. Concerns are logged and escalated now.",
    },
    {
      item: "Annual impact report",
      status: "First report pending",
      detail:
        "BBVF's first annual report will be published with dated, reconciled outputs and a methodology note. Until then, campaign snapshots are labelled with their source and date.",
    },
  ],
  documents: [
    {
      title: "Privacy notice",
      href: "/policies/privacy",
      note: "Draft for legal review",
    },
    {
      title: "Safeguarding policy summary",
      href: "/safeguarding",
      note: "Public summary",
    },
    {
      title: "Accessibility statement",
      href: "/policies/accessibility",
      note: "WCAG 2.2 AA target",
    },
    {
      title: "Donation terms",
      href: "/policies/donations",
      note: "Draft for legal review",
    },
    {
      title: "Media consent policy",
      href: "/policies/media-consent",
      note: "Draft for legal review",
    },
    {
      title: "Data retention schedule",
      href: "/policies/data-retention",
      note: "Draft for legal review",
    },
    {
      title: "Safeguarding policy",
      href: "/policies/safeguarding",
      note: "Published in full — adoption pending",
    },
    {
      title: "Child protection policy",
      href: "/policies/child-protection",
      note: "Published in full — adoption pending",
    },
  ],
} as const;
