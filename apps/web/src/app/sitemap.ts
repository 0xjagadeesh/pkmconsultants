import type { MetadataRoute } from "next";

import { SCOPE_OF_SERVICES } from "@/data/pkm-portfolio";
import { getAllPosts } from "@/lib/blog";
import { getBaseUrl } from "@/utils";

const baseUrl = getBaseUrl();

/** Code-defined routes. */
const STATIC_PATHS = [
  "/about",
  "/how-we-work",
  "/services",
  ...SCOPE_OF_SERVICES.map((service) => `/services/${service.slug}`),
  "/projects",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...STATIC_PATHS.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path.startsWith("/services")
        ? 0.9
        : ["/privacy", "/terms"].includes(path)
          ? 0.3
          : 0.7,
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
