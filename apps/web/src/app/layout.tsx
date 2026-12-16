import "@workspace/ui/globals.css";

import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import Script from "next/script";

import { Footer } from "@/components/footer";
import { CombinedJsonLd } from "@/components/json-ld";
import { Navbar2 } from "@/components/navbar-2";
import { NoImageDrag } from "@/components/no-image-drag";
import { PageTransition2 } from "@/components/page-transition-2";
import { Providers } from "@/components/providers";
import {
  DEFAULT_SHARE_IMAGE,
  SITE_NAME,
  shareImageUrl,
} from "@/lib/page-metadata";
import { getBaseUrl } from "@/utils";

const GA_MEASUREMENT_ID = "G-Z9L94ZCP94";

const SITE_DESCRIPTION =
  "PKM Consultants – MEP design and engineering consultancy based in Chennai, India.";

// Site-wide defaults; pages override title, description, canonical and image
// through pageMetadata() in lib/page-metadata.ts.
export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  applicationName: SITE_NAME,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: shareImageUrl(DEFAULT_SHARE_IMAGE.url),
        alt: DEFAULT_SHARE_IMAGE.alt,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [shareImageUrl(DEFAULT_SHARE_IMAGE.url)],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icons/pkm-icon.svg", type: "image/svg+xml" },
      { url: "/icons/pkm-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icons/pkm-apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Preload critical local fonts to prevent layout shifts (CLS) and FOIT */}
        <link
          rel="preload"
          href="/fonts/metropolis/Metropolis-Regular.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/metropolis/Metropolis-Bold.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/mosvita/Mosvita-Bold.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/mosvita/Mosvita-Regular.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/piller/Pillar.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        {/* MaskRevealText starts hidden; show it when JavaScript is off */}
        <noscript>
          <style>{"[data-mask-text]{opacity:1!important}"}</style>
        </noscript>
      </head>
      {/*
        No Next.js font variables needed — Metropolis is loaded via @font-face
        in globals.css and set as --font-sans (the Tailwind default sans).
        Use font-lumierepolis or font-mosvita anywhere via Tailwind class.
      */}
      <body className="antialiased">
        <Providers>
          <Navbar2 />
          {children}
          <Footer />
          <PageTransition2 />
          <NoImageDrag />
          <CombinedJsonLd includeOrganization includeWebsite />
        </Providers>
        {/* Google Analytics (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
        {/* Vercel Web Analytics (cookieless page views) */}
        <Analytics />
      </body>
    </html>
  );
}
