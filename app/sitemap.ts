import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// Required by `output: "export"` for metadata routes.
export const dynamic = "force-static";

// The homepage and the Photos page (since 2026-10-21) are the URLs that should
// be indexed. /coach-publish/ is noindex and stays out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/photos`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
