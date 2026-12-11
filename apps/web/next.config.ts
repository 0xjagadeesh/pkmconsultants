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
    minimumCacheTTL: 31_536_000,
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
  ],
};

export default nextConfig;
