import type { Metadata } from "next";
import { site } from "@/content/site";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
import type { Campaign } from "@/content/campaigns";
import type { Story } from "@/content/stories";
import type { Faq } from "@/content/faqs";

/**
 * A document title is rendered as `<title>` plus the layout template's
 * " — BBVF", so the room left for the title itself is about 55 characters.
 * A longer story or campaign title is trimmed at a word boundary rather than
 * being cut mid-word by the browser or ignored by a search result.
 */
const TITLE_ROOM = 55;

/**
 * A search result and a social card both cut a description at roughly 160
 * characters. A policy summary written for the page can be longer than that,
 * so the metadata copy is trimmed at a word boundary instead of being lost
 * mid-sentence.
 */
const DESCRIPTION_ROOM = 158;

export function trimDescription(description: string): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_ROOM) return clean;
  const cut = clean.slice(0, DESCRIPTION_ROOM - 1);
  const boundary = cut.lastIndexOf(" ");
  const kept = boundary > 80 ? cut.slice(0, boundary) : cut;
  return `${kept.replace(/[\s\u2014\u2013,:;.]+$/, "")}\u2026`;
}

/** The brand card used when a page has no picture of its own. */
const DEFAULT_IMAGE = {
  url: "/og-brand.jpg",
  width: 1200,
  height: 630,
  alt: site.name,
};

function trimTitle(title: string): string {
  if (title.length <= TITLE_ROOM) return title;
  const cut = title.slice(0, TITLE_ROOM - 1);
  const boundary = cut.lastIndexOf(" ");
  const kept = boundary > 25 ? cut.slice(0, boundary) : cut;
  return `${kept.replace(/[\s—–,:;.]+$/, "")}…`;
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(input.path);
  const shortTitle = trimTitle(input.title);
  const description = trimDescription(input.description);
  const fullTitle =
    input.path === "/" ? input.title : `${shortTitle} — ${site.shortName}`;

  return {
    // The root layout's title template appends "— BBVF", so a page title that
    // already carried the suffix rendered as "… — BBVF — BBVF". The bare title
    // is used here and the full form only where a template does not apply.
    title: shortTitle,
    description,
    alternates: { canonical: url },
    robots: input.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_KE",
      // Next replaces this whole object per page, so the image must be named
      // here or every page except the home page shares a card with no picture.
      images: [DEFAULT_IMAGE],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_IMAGE.url],
    },
  };
}

/**
 * NGO/Organization entity. `sameAs`, registration numbers and contact details
 * are only emitted when BBVF has verified them — structured data must never
 * describe an entity more confidently than the visible page does.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${siteUrl()}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: siteUrl(),
    areaServed: {
      "@type": "Place",
      name: site.county,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    ...(site.contact.phone
      ? {
          telephone: site.contact.phone,
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: site.contact.phone,
              contactType: "customer service",
            },
          ],
        }
      : {}),
    knowsAbout: [
      "Children's education support",
      "Elderly care",
      "Disability inclusion",
      "Amputee veteran rehabilitation",
    ],
    ...(site.social.length > 0 ? { sameAs: site.social.map((s) => s.href) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    url: siteUrl(),
    name: site.name,
    inLanguage: "en-KE",
    publisher: { "@id": `${siteUrl()}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema(story: Story) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    datePublished: story.publishedOn,
    ...(story.updatedOn ? { dateModified: story.updatedOn } : {}),
    author: { "@type": "Organization", name: story.author },
    publisher: { "@id": `${siteUrl()}/#organization` },
    mainEntityOfPage: absoluteUrl(`/stories/${story.slug}`),
    inLanguage: "en-KE",
  };
}

export function donateActionSchema(campaign: Campaign) {
  return {
    "@context": "https://schema.org",
    "@type": "DonateAction",
    name: campaign.title,
    description: campaign.summary,
    target: {
      "@type": "EntryPoint",
      urlTemplate: absoluteUrl(`/campaigns/${campaign.slug}`),
      actionPlatform: "https://schema.org/DesktopWebPlatform",
    },
    recipient: { "@id": `${siteUrl()}/#organization` },
  };
}
