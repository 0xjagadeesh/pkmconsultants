import "@workspace/env/client";
import "@workspace/env/server";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  reactCompiler: true,
  experimental: {
    inlineCss: true,
  },
  logging: {
    fetches: {},
  },
  images: {
    // Serve the files in /public as they are, without Vercel Image
    // Optimization. Images are already compressed WebP.
    unoptimized: true,
  },
  redirects: async () => [
    // The method page moved from /how-we-work to /approach
    { source: "/how-we-work", destination: "/approach", permanent: true },
    // Old site URL that search engines still list
    {
      source: "/plumbing-design",
      destination: "/services/phe",
      permanent: true,
    },
    // Printed QR codes point to the old site's /profile page. Temporary, so
    // /profile can become a real page later without browsers caching this.
    ...["/profile", "/Profile", "/PROFILE"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    })),
  ],
};

export default nextConfig;
