export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type PolicyAdoption = {
  /** ISO date on which the board adopted the policy. */
  adoptedOn: string;
  /** Minute or resolution reference, e.g. "Minute 4/2026, board meeting of 9 December 2026". */
  minute: string;
  /** Who adopted it. Defaults to the board of BBVF on the page. */
  adoptedBy?: string;
};

export type Policy = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  /** The date BBVF published the document, where that is different to `updated`. */
  publishedOn?: string;
  status: "draft-legal-review" | "published";
  /** Set when a published document still awaits legal review, or a similar caveat. */
  reviewNote?: string;
  /**
   * The board's adoption record. Leave null until BBVF supplies the date and
   * the minute or resolution reference: an adoption date is a fact the board
   * creates, so the site does not guess one. When it is set, the policy page
   * shows an adoption block and the status changes from "Published" to
   * "Adopted by the board", and the caveat text stops saying the board has
   * not adopted it.
   */
  adoption?: PolicyAdoption | null;
  sections: PolicySection[];
};

export const policies: Policy[] = [
  {
    slug: "privacy",
    title: "Privacy notice",
    summary:
      "What personal data BBVF collects through this website, why, how long it is kept and how to exercise your rights under Kenya's Data Protection Act, 2019.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "Who is responsible for your data",
        paragraphs: [
          "Blessed to Bless the Vulnerable Foundation (BBVF) is the data controller for personal data collected through this website. BBVF is in the process of confirming its registration with the Office of the Data Protection Commissioner (ODPC). The registration number and a named privacy contact will be published here once verified.",
          "This notice describes the data practices actually implemented in this application. It has not yet been reviewed by Kenyan counsel and is not a substitute for legal advice.",
        ],
      },
      {
        heading: "What we collect",
        list: [
          "Contact enquiries: your name, email address, optional phone number, subject and message.",
          "Donation notifications: your name, email address, amount band, preferred payment method and optional message. We do not collect card numbers, M-Pesa PINs or bank credentials on this site.",
          "Volunteer and partnership enquiries: your name, email address, organisation (if any), the skills or support you are offering and your message.",
          "Safeguarding reports: the details you choose to provide, which may include sensitive information about a vulnerable person. These are handled under a separate restricted process.",
          "Newsletter sign-ups: your email address and the date and version of the consent you gave.",
          "Technical data: a hashed, truncated network identifier and a timestamp used only for abuse prevention and rate limiting. We do not use advertising cookies or third-party tracking scripts.",
        ],
      },
      {
        heading: "Why we use it, and our lawful basis",
        paragraphs: [
          "We process enquiry and notification data to respond to you and to administer the relationship you initiated. We process newsletter data only on the basis of your separate, explicit consent, which you can withdraw at any time.",
          "Safeguarding reports may involve sensitive personal data. We process them to protect a vulnerable person and to meet our safeguarding duties, with access restricted to the safeguarding reviewer and, where necessary, the appropriate authorities.",
          "We do not sell personal data, do not use it for automated decision-making, and do not send beneficiary case information to third-party AI services.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "General enquiries are kept for up to 24 months after the last contact. Newsletter records are kept until you unsubscribe, plus a short suppression record so that you are not re-added by mistake. Safeguarding records are kept only as long as necessary for the concern and any legal obligation. Financial records, once direct giving is live, will be kept for the period required by Kenyan accounting and tax law.",
        ],
      },
      {
        heading: "Who we share it with",
        paragraphs: [
          "We use a small number of processors: a managed database provider (Supabase) to store submissions, a transactional email provider to deliver notifications, and a hosting provider to serve this site. Each processor is bound to process data only on our instructions. We do not share donor or enquirer data with advertisers or data brokers.",
          "We may disclose information where required by law, or where necessary to protect a person from serious harm, in line with our safeguarding policy.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under the Data Protection Act, 2019 you may request access to your personal data, correction of inaccurate data, deletion where there is no legal obligation to retain it, restriction of processing, and portability of data you provided. You may also object to processing and withdraw consent for marketing at any time.",
          "To make a request, use the contact form and select 'Privacy request'. We will verify your identity before acting and respond within the period required by law. If you are not satisfied, you may complain to the Office of the Data Protection Commissioner.",
        ],
      },
      {
        heading: "Security and breaches",
        paragraphs: [
          "We apply access controls, encryption in transit, server-side validation, rate limiting and audit logging. No system is perfectly secure. If a breach creates a risk to your rights, we will notify the ODPC within 72 hours of becoming aware and inform affected individuals without undue delay where required.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie notice",
    summary:
      "This site is designed to work without advertising or analytics cookies. Here is exactly what is stored and why.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "What we use today",
        paragraphs: [
          "This website does not set advertising cookies, does not embed third-party tracking pixels and does not run cross-site analytics. Any cookie required for the site to function securely is strictly necessary and is exempt from consent under a consent-based regime.",
        ],
      },
      {
        heading: "If analytics are added",
        paragraphs: [
          "If BBVF adopts analytics, we will prefer a privacy-respecting, cookieless option. If a cookie-based tool is used, it will load only after you give consent, and you will be able to refuse without losing access to any part of the site. The consent choice will be recorded with a timestamp and policy version.",
        ],
      },
      {
        heading: "Managing cookies",
        paragraphs: [
          "You can block or delete cookies through your browser settings. Because this site does not depend on non-essential cookies, blocking them will not prevent you from donating, contacting us or reading any page.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    summary:
      "The basis on which you may use this website, and the limits of the information published on it.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "Using this site",
        paragraphs: [
          "You may read, print and share the public content of this website for personal, educational or charitable purposes, provided you do not alter it or present it as your own. Commercial reuse, scraping at scale and automated bulk download require written permission.",
        ],
      },
      {
        heading: "Accuracy",
        paragraphs: [
          "We work to keep published information accurate and dated. Organisational and campaign figures are snapshots and may change after reconciliation. Nothing on this site is a promise of a particular outcome, a guarantee of support, or an offer of employment.",
        ],
      },
      {
        heading: "Acceptable use",
        list: [
          "Do not attempt to gain unauthorised access to any part of the site or its systems.",
          "Do not submit unlawful, abusive or knowingly false information through any form.",
          "Do not submit another person's personal data without their permission.",
          "Do not use the site to impersonate BBVF, a partner organisation or a beneficiary.",
        ],
      },
      {
        heading: "External links",
        paragraphs: [
          "Where we link to a third-party platform, including Our Jamii, that platform's own terms and privacy notice apply. We are not responsible for content we do not control.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of Kenya. Any dispute will be subject to the jurisdiction of the Kenyan courts. This clause is pending confirmation by counsel.",
        ],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility statement",
    summary:
      "BBVF's commitment to WCAG 2.2 AA, what has been built in, known limitations and how to report a barrier.",
    updated: "2026-11-21",
    status: "published",
    sections: [
      {
        heading: "Our commitment",
        paragraphs: [
          "BBVF's mission includes persons with disabilities, so an inaccessible website would contradict the organisation's own purpose. We aim to meet WCAG 2.2 Level AA and to align with Kenya's Persons with Disabilities Act, 2025 (section 26) and the national ICT accessibility standard KS 2952-1:2022.",
          "Accessibility is treated as an engineering requirement in this build, not a retrofit: semantic landmarks, a skip link, visible focus states, keyboard-operable navigation, reduced-motion support, labelled form fields, specific error messages and text alternatives are part of the component library.",
        ],
      },
      {
        heading: "What we have implemented",
        list: [
          "A skip-to-content link and a single, logical H1 on every page.",
          "Full keyboard operation of navigation, accordions, forms and the mobile menu.",
          "Visible focus indicators with sufficient contrast.",
          "Colour combinations chosen to meet or exceed 4.5:1 for body text and 3:1 for large text and interface boundaries.",
          "Respect for the operating system's reduced-motion setting: all 3D and scroll motion is disabled.",
          "Form fields with persistent labels, autocomplete hints and programmatically associated error messages.",
          "No time-limited interaction anywhere in the site, including the giving enquiry flow.",
        ],
      },
      {
        heading: "Known limitations",
        paragraphs: [
          "No full manual screen-reader audit has yet been completed by an independent auditor, so this statement does not yet claim verified conformance. Automated checks cannot detect every barrier. A manual audit against WCAG 2.2 AA is scheduled before launch, and its findings will be published here.",
          "Some content is deliberately withheld pending verification. Where a page shows a 'pending' state, that is a content decision, not an accessibility defect.",
        ],
      },
      {
        heading: "Reporting a barrier",
        paragraphs: [
          "If any part of this site prevents you from getting information or completing an action, please use the contact form and select 'Accessibility'. Tell us the page and what happened. We aim to acknowledge accessibility reports within five working days and to provide the information in an alternative format if needed.",
        ],
      },
    ],
  },
  {
    slug: "donations",
    title: "Donation terms",
    summary:
      "How giving works, what is and is not live, refunds, receipts and the promises we will not make.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "Current giving routes",
        paragraphs: [
          "The giving route live today is BBVF's campaign profile on Our Jamii, which accepts M-Pesa and issues its own receipt.",
          "Direct card payment, bank transfer, PayPal and BBVF's own M-Pesa paybill are being prepared. None of them is live on this website until the provider account, settlement currency, refund procedure and reconciliation are in place and tested. The donate page labels each route as available or pending, and the label is read from the server, not written by hand.",
          "We do not display bank, paybill or PayPal details until the account has been verified as belonging to BBVF. A payment is never described as successful because a browser reached a thank-you page; only a verified provider confirmation counts.",
        ],
      },
      {
        heading: "No tax claims",
        paragraphs: [
          "BBVF does not claim that donations are tax-deductible in Kenya or any other jurisdiction. Any future tax statement will be published only after legal confirmation of BBVF's status.",
        ],
      },
      {
        heading: "Receipts and records",
        paragraphs: [
          "Donations made on a third-party platform are receipted by that platform under its terms. When BBVF processes gifts directly, each completed gift will receive an automated receipt and a server-side reconciliation record. A gift is only marked complete after a verified provider confirmation — never on the basis of a browser redirect.",
        ],
      },
      {
        heading: "Refunds and errors",
        paragraphs: [
          "If you believe you have given in error or been charged twice, contact us with the date, amount and provider reference. We will investigate with the provider. Refunds are made to the original payment method where the provider supports it. Our full refund procedure will be published before direct card giving goes live.",
        ],
      },
      {
        heading: "Designation and use of funds",
        paragraphs: [
          "Where you designate a campaign, BBVF will apply your gift to that campaign. If a campaign closes or is oversubscribed, we will contact donors before applying the gift to a closely related programme, and we will report the change publicly.",
        ],
      },
      {
        heading: "Fraud warning",
        paragraphs: [
          "BBVF will never ask for your M-Pesa PIN, card number, password or a copy of your ID by phone, WhatsApp, email or social media. If someone does, stop and report it through the contact form. Do not send money to any account that is not published on this website or on BBVF's published Our Jamii profile.",
        ],
      },
    ],
  },
  {
    slug: "media-consent",
    title: "Media consent & ethical storytelling",
    summary:
      "How BBVF decides whether a photograph, name or story may be published, and how a person can withdraw consent.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "Consent is a record, not a conversation",
        paragraphs: [
          "Every photograph, video or written story involving an identifiable beneficiary must carry a recorded consent before publication: who consented, on what date, for which specific uses, and — for anyone under 18 — the consent of a parent or guardian. A named safeguarding reviewer must approve the record.",
        ],
      },
      {
        heading: "What we will not publish",
        list: [
          "Home addresses, precise GPS coordinates or school schedules.",
          "Unredacted medical records, diagnoses or disability details beyond what the person has approved.",
          "Identity document numbers, case files or court records.",
          "Images that frame a person's distress as spectacle, or language that treats poverty as a spectacle.",
          "The name or image of a child without guardian consent and safeguarding approval.",
        ],
      },
      {
        heading: "Anonymisation",
        paragraphs: [
          "Pseudonyms, face-blurring and cropping are first-class options, not last resorts. A person may ask to be described by their situation rather than their name. Where we use a pseudonym, we say so.",
        ],
      },
      {
        heading: "Withdrawal and takedown",
        paragraphs: [
          "A beneficiary, family member or guardian may ask us to remove an image or story at any time. Use the safeguarding or contact route. We will remove the content from public view promptly, record the request, and confirm what was done. Removal does not require the person to explain themselves.",
        ],
      },
    ],
  },
  {
    slug: "data-retention",
    title: "Data retention schedule",
    summary:
      "How long different categories of data are kept, and what happens at the end of the retention period.",
    updated: "2026-11-21",
    status: "published",
    publishedOn: "2026-12-02",
    reviewNote:
      "Published for transparency. This document describes what the site actually does, but it has not yet been reviewed by Kenyan counsel.",
    sections: [
      {
        heading: "Schedule",
        list: [
          "General enquiries: 24 months after last contact, then deleted.",
          "Volunteer and partnership enquiries: 24 months after the relationship ends, then deleted.",
          "Donation notifications and pledges: 24 months, or longer if converted into a financial record.",
          "Newsletter subscriptions: until withdrawal, plus a suppression record to honour the withdrawal.",
          "Safeguarding reports: as long as needed for the concern and any legal obligation, reviewed at least annually.",
          "Financial and donation records (once direct giving is live): the period required by Kenyan accounting and tax law.",
          "Server security logs: 90 days, with personal data minimised and access restricted.",
        ],
      },
      {
        heading: "Deletion",
        paragraphs: [
          "At the end of a retention period, records are deleted or irreversibly anonymised. Backups are rotated on a schedule so that deleted records do not persist indefinitely. Where a legal hold applies, the affected records are separated and documented.",
        ],
      },
      {
        heading: "Review",
        paragraphs: [
          "This schedule is reviewed annually by the privacy lead and whenever a new data category is introduced. The review date is recorded on this page.",
        ],
      },
    ],
  },
];

const safeguardingReviewNote =
  "Published in full on 9 December 2026 for public reading and consultation. Kenyan counsel has not reviewed this version. The reporting route it describes is the one this website actually operates today. Whether the board has adopted it is recorded separately on this page, from the board's own minute.";

policies.push(
  {
    slug: "safeguarding",
    title: "Safeguarding policy",
    summary:
      "How BBVF prevents harm to children, older persons, persons with disabilities and veterans, how a concern is raised and what happens after it is recorded. Published in full; board adoption pending.",
    updated: "2026-12-09",
    publishedOn: "2026-12-09",
    status: "published",
    reviewNote: safeguardingReviewNote,
    adoption: null,
    sections: [
      {
        heading: "Purpose and scope",
        paragraphs: [
          "This policy applies to everyone who acts for BBVF: board members, staff, volunteers, interns, contractors and partners delivering work with BBVF. It covers children under 18, older persons, persons with disabilities, amputee veterans and anyone else made vulnerable by their circumstances.",
          "It sits alongside the child protection policy and the media consent policy. Where two documents appear to conflict, the interpretation that better protects the person at risk applies.",
        ],
      },
      {
        heading: "Our commitments",
        list: [
          "The safety and dignity of the person come before the reputation of the organisation.",
          "Harm and the risk of harm are treated as reportable, including harm caused by someone inside BBVF.",
          "No image, name or story of an identifiable person is published without a recorded consent and safeguarding approval.",
          "A person may ask for an image or story to be removed at any time, without having to justify the request.",
          "No one is penalised for raising a concern in good faith, even if it later proves unfounded.",
        ],
      },
      {
        heading: "Who is responsible",
        paragraphs: [
          "BBVF appoints a named safeguarding reviewer with authority to act on a concern and to report it outside the organisation where necessary. The reviewer's name and a monitored contact route will be published on this page once the board confirms the appointment; until then, reports go through the safeguarding form and are routed to the reviewer role, not to a general inbox.",
          "The board is responsible for adopting this policy, reviewing it at least annually and ensuring that the reviewer has the time and authority to act.",
        ],
      },
      {
        heading: "How to raise a concern",
        list: [
          "Use the safeguarding form on this website. It records the concern separately from general enquiries and issues a reference.",
          "If the form cannot send, email the same details with 'Safeguarding' in the subject line, or call the published number. A call is only logged as a report when someone answers it, so follow up in writing.",
          "If someone is in immediate danger, contact the Kenyan emergency services first (999 or 112). This website is not an emergency response channel.",
          "Anonymous reports are accepted. They may limit what BBVF can verify or do, but they are still recorded and assessed.",
        ],
      },
      {
        heading: "What happens after a concern is raised",
        paragraphs: [
          "The reviewer records the concern with a reference, assesses immediate risk, and decides whether a statutory authority, a partner organisation or a family member must be informed. Where the concern involves BBVF activity or a partner home, the relevant leadership is told on a need-to-know basis only.",
          "BBVF does not conduct its own criminal investigation. Where an allegation may amount to a crime, the reviewer's role is to preserve records and cooperate with the appropriate authority, not to establish guilt internally.",
          "The outcome and the action taken are recorded. The person who raised the concern is told what can be shared, within the limits of confidentiality and the law.",
        ],
      },
      {
        heading: "Confidentiality and information sharing",
        paragraphs: [
          "Safeguarding records are stored separately from general enquiries and are visible only to the reviewer and, where necessary, the appropriate authorities. BBVF does not promise absolute confidentiality where a person is at risk or where disclosure is required by law, and says so before a report is made.",
          "Safeguarding reports are never used in fundraising content and are never sent to a third-party AI service.",
        ],
      },
      {
        heading: "Partners, volunteers and safer recruitment",
        paragraphs: [
          "Partners and volunteers working directly with beneficiaries are expected to accept this policy in writing before contact begins. BBVF intends to apply identity checks, references and, where the role involves unsupervised contact with children, a certificate of good conduct before appointment.",
          "Because this section describes a standard BBVF is still putting in place, it is part of what the board must confirm before adoption. Until then, BBVF does not claim that every volunteer has completed vetting.",
        ],
      },
      {
        heading: "Media, storytelling and takedown",
        paragraphs: [
          "Consent for a photograph, name or story is recorded separately from consent to receive support, and may be withdrawn at any time. Removal requests are acted on promptly and confirmed in writing. The media consent policy sets out what BBVF will not publish, including home addresses, school schedules and unnecessary medical detail.",
        ],
      },
      {
        heading: "Adoption and review",
        paragraphs: [
          "This version is published so that partners, funders and the people BBVF serves can read it without asking for a copy. It becomes the board-adopted policy only when the adoption date and minute reference are recorded here. Until then the commitments above are the standard BBVF applies in practice. It will be reviewed at least annually and after any serious incident, and the review date will be published on this page.",
        ],
      },
    ],
  },
  {
    slug: "child-protection",
    title: "Child protection policy",
    summary:
      "How BBVF safeguards children it meets through programmes, partner homes and school support, including disclosure handling, escalation and the use of photographs. Published in full; board adoption pending.",
    updated: "2026-12-09",
    publishedOn: "2026-12-09",
    status: "published",
    reviewNote: safeguardingReviewNote,
    adoption: null,
    sections: [
      {
        heading: "Scope",
        paragraphs: [
          "This policy applies to every child under 18 who comes into contact with BBVF, whether through a partner children's home, a school-support programme, a care outreach, an event or a photograph. It applies to board members, staff, volunteers, interns, contractors and partner organisations.",
        ],
      },
      {
        heading: "Principles",
        list: [
          "The best interests of the child guide every decision, including decisions about publicity and fundraising.",
          "Children have a right to be heard and to have their account taken seriously.",
          "BBVF does not investigate allegations itself and does not ask a child to repeat an account unnecessarily.",
          "No child is asked to perform gratitude, distress or poverty for a photograph, video or campaign.",
          "A child's safety is never traded for a donor's preference or a partner's convenience.",
        ],
      },
      {
        heading: "What counts as a concern",
        paragraphs: [
          "A concern is any reasonable belief that a child has been harmed or is at risk of harm. This includes physical, emotional and sexual abuse, neglect, exploitation, online harm, and harmful practices such as female genital mutilation and child marriage. It also includes a concern about the behaviour of an adult towards a child, including someone acting for BBVF.",
          "A concern does not have to be proven, and does not have to be witnessed first-hand. Suspicion is enough to report.",
        ],
      },
      {
        heading: "Responding to a disclosure",
        list: [
          "Listen calmly and without leading questions. Do not promise secrecy; explain that you must tell someone who can help.",
          "Do not interview the child, ask for repeated detail, or confront the person accused.",
          "Record what was said in the child's own words as soon as possible, with the date, time and who was present.",
          "Record the concern through the safeguarding form the same day, and tell the safeguarding reviewer directly if the risk is immediate.",
          "If a child is in immediate danger, contact the Kenyan emergency services first (999 or 112).",
        ],
      },
      {
        heading: "Escalation",
        paragraphs: [
          "The safeguarding reviewer assesses the concern and decides whether to involve the statutory child protection authorities, the police, a partner home's management or a child's guardian. Where a criminal offence may have been committed, the matter is referred to the appropriate authority and BBVF preserves its records rather than conducting its own inquiry.",
          "A concern about a member of staff, a volunteer or a partner is treated exactly like any other concern. The person concerned is not given advance notice of a referral where that would place a child at risk or undermine an investigation.",
        ],
      },
      {
        heading: "Consent, confidentiality and records",
        paragraphs: [
          "A child's guardian may give consent for support and for media use, but guardian consent does not override the child's own wishes where the child is old enough to express them. Where consent for support and consent for publicity are both sought, they are recorded separately, and refusing publicity never affects access to support.",
          "Records are restricted to the safeguarding reviewer and, where necessary, the authorities. They are retained only as long as the concern and any legal obligation require, and are reviewed at least annually.",
        ],
      },
      {
        heading: "Photographs and stories of children",
        paragraphs: [
          "No identifiable child is published without a recorded guardian consent and approval by the safeguarding reviewer. BBVF does not publish a child's full name alongside their image, their school, their home area or identifying medical detail. Where an image is used, the caption says who supplied it and whether consent is recorded; where consent is still being reviewed, the page says so.",
          "A child, guardian or partner home may ask for an image to be removed at any time. BBVF removes it promptly and confirms what was done, without requiring an explanation.",
        ],
      },
      {
        heading: "Adoption and review",
        paragraphs: [
          "This version is published so that partners, funders and the families BBVF serves can read it in full. It becomes the board-adopted policy only when the adoption date and minute reference are recorded here. Until then the commitments above are the standard BBVF applies in practice. It will be reviewed at least annually, and after any serious incident, with the review date published on this page.",
        ],
      },
    ],
  },
);

export function getPolicy(slug: string): Policy | undefined {
  return policies.find((p) => p.slug === slug);
}
