/**
 * Canonical origin used for metadata, canonical tags, the sitemap and JSON-LD.
 *
 * Order matters: an explicit NEXT_PUBLIC_SITE_URL always wins. On Vercel the
 * preview/production hostname is supplied by the platform, so a deployment
 * without that variable still advertises its own origin instead of a domain
 * that may not point at it yet.
 *
 * The last fallback is the address the site is actually served from. It must
 * never be a domain BBVF does not own: a canonical tag or sitemap entry that
 * points at an unregistered domain tells a search engine to index nothing.
 * When BBVF's own domain is live, change this one constant (or set
 * NEXT_PUBLIC_SITE_URL) and every canonical, sitemap entry and structured-data
 * URL follows.
 */
export const PRODUCTION_URL = "https://bbvf-website-z2zbp7.freebuff.site";

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return PRODUCTION_URL;
}

export function absoluteUrl(path = "/"): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
