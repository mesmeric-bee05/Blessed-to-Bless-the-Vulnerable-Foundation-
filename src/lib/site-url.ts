/**
 * Canonical origin used for metadata, canonical tags, the sitemap and JSON-LD.
 *
 * Order matters: an explicit NEXT_PUBLIC_SITE_URL always wins. On Vercel the
 * preview/production hostname is supplied by the platform, so a deployment
 * without that variable still advertises its own origin instead of a domain
 * that may not point at it yet.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return "https://www.bbvf.org";
}

export function absoluteUrl(path = "/"): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
