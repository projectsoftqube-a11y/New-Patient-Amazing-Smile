import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Crawling stays allowed so Meta's ad reviewer and link previews can read the page; the
 * pages themselves carry noindex while site.indexable is false, which keeps them out of
 * Google. (Blocking crawling here would stop Google from ever seeing that noindex.)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/styleguide"] }],
    ...(site.indexable ? { sitemap: `${site.url}/sitemap.xml`, host: site.url } : {}),
  };
}
