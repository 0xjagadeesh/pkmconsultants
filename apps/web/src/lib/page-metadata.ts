import type { Metadata } from "next";

import { getBaseUrl } from "@/utils";

export const SITE_NAME = "PKM Consultants";
/**
 * Share image for link previews. Site photos are WebP, which WhatsApp and
 * LinkedIn do not always show, so each one has a 1200×630 JPEG copy in
 * public/og (made from public/images; regenerate when adding a photo).
 */
export function shareImageUrl(src: string) {
  const match = src.match(/^\/images\/(.+)\.webp$/);
  return match ? `/og/${match[1]}.jpg` : src;
}

/** Share image used when a page has no photo of its own */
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
  const shareUrl = shareImageUrl(image.url);
  const images = [{ url: shareUrl, alt: image.alt, width: 1200, height: 630 }];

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
      images: [shareUrl],
    },
  };
}
