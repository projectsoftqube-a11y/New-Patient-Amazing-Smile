import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Crawling stays allowed for Google, Meta's ad reviewer and link previews. Pages that must
 * stay out of Google (/terms, /thanks) carry a noindex tag instead of a Disallow here,
 * because blocking crawling would stop Google from ever seeing that noindex. The sitemap
 * is listed only while site.indexable is true.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/styleguide"] }],
    ...(site.indexable ? { sitemap: `${site.url}/sitemap.xml`, host: site.url } : {}),
  };
}
