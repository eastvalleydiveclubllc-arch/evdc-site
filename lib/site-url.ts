// The site's public origin, shared by the OG metadata, robots.txt and
// sitemap.xml so all three agree. Netlify sets `URL` to the project's primary
// domain at build time (verified on prod: og:image resolves to
// eastvalleydiving.com). The fallback only applies to local builds.
export const SITE_URL = process.env.URL ?? "https://eastvalleydiving.com";
