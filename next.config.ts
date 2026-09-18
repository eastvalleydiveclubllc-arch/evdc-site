import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export. The site has no API routes, server actions or ISR
  // (the review form posts to Netlify Forms, not to us), so there is nothing
  // to run on a server. This keeps the Netlify deploy
  // off the Next.js runtime entirely — no serverless functions, so effectively
  // no compute credits burned against the plan's monthly allowance.
  output: "export",

  // Required by `output: "export"`. Images ship as prepared files
  // (PNG/JPEG/WebP, sized by hand — see README "Image credits"), not through
  // the optimizer.
  images: { unoptimized: true },
};

export default nextConfig;
