import type { Metadata } from "next";

import { getBaseUrl } from "@/utils";

export const SITE_NAME = "PKM Consultants";
/** Share image used when a page has no photo of its own (JPEG for wide support) */
export const DEFAULT_SHARE_IMAGE = {
  url: "/images/building-1.webp",
  alt: "PKM Consultants: MEPF design for commercial and high-rise buildings",
};

type PageMetadataInput = {
  /** Page title; the root template appends " | PKM Consultants" */
  title: string;
  /** Set when `title` already contains the brand (skips the template) */
  absoluteTitle?: boolean;
  /** 150–160 characters max so Google does not cut it off */
  description: string;
  /** Route path, e.g. "/services" */
  path: string;
  image?: { url: string; alt: string };
};

/**
 * Canonical URL + Open Graph + Twitter tags for a static page, so every
 * route shares and indexes with its own title, description and image.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
}: PageMetadataInput): Metadata {
  const url = `${getBaseUrl()}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [{ url: image.url, alt: image.alt }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
