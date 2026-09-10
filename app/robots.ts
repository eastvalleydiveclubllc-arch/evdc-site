import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// Required by `output: "export"` for metadata routes.
export const dynamic = "force-static";

// Static export: Next writes this out as /robots.txt at build time.
// /coach-publish/ is deliberately NOT disallowed here — it carries a noindex
// tag, and Google only honours noindex on pages it is allowed to fetch.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
