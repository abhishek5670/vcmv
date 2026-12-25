import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { SITE_URL } from "@/lib/seo";

// The date the content last changed, not the build date: search engines stop
// trusting "last modified" when it moves on every deploy. Update it with the copy.
const LAST_UPDATED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: LAST_UPDATED,
  }));
}
