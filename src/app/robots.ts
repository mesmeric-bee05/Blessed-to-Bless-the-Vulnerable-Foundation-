import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const prelaunch = site.status !== "live";

  return {
    rules: prelaunch
      ? [{ userAgent: "*", disallow: "/" }]
      : [
          {
            userAgent: "*",
            allow: "/",
            // /handover/ holds a client's unlisted handover pack. It is not
            // secret, but it is not for search engines either: the link is
            // sent to BBVF directly and can be withdrawn by deleting the folder.
            disallow: ["/api/", "/investors", "/admin", "/handover/"],
          },
        ],
    sitemap: prelaunch ? undefined : `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  };
}
