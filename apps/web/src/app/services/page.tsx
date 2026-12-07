import type { Metadata } from "next";
import type { FAQPage, WithContext } from "schema-dts";

import { FaqBlock } from "@/components/blocks/faq-block";
import { IntroBlock } from "@/components/blocks/intro-block";
import { PageCta2 } from "@/components/blocks/page-cta-2";
import { PageHeroCrosshair } from "@/components/blocks/page-hero-crosshair";
import { PostItGrid } from "@/components/blocks/post-it-grid";
import { ImageRevealCrosshair } from "@/components/image-reveal-crosshair";
import { JsonLdScript } from "@/components/json-ld";
import { SERVICE_FAQS } from "@/data/pkm-content";
import { SCOPE_OF_SERVICES } from "@/data/pkm-portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "MEPF Design Services in Chennai",
  description:
    "MEPF design services by PKM Consultants: HVAC, plumbing and public health, HT/LT electrical, fire protection and ELV for buildings across India.",
  path: "/services",
  image: {
    url: "/images/electrical.webp",
    alt: "Electrical panels designed by PKM Consultants",
  },
});

/** One compact card per discipline; the full scope lives on /services/[slug]. */
const DISCIPLINES = SCOPE_OF_SERVICES.map((service) => ({
  title: service.discipline,
  description: service.benefit,
  href: `/services/${service.slug}`,
}));

const FAQ_JSON_LD: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SERVICE_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLdScript data={FAQ_JSON_LD} id="services-faq-json-ld" />

      <PageHeroCrosshair
        eyebrow="Services"
        intro="One coordinated process for HVAC, plumbing, electrical, fire and ELV design, from load calculations to site support."
        title={[
          "MEPF design that is",
          "coordinated, compliant",
          "and constructible",
        ]}
      />

      <IntroBlock
        body={[
          "We draw every service together against the architecture and structure, so clashes are solved on screen, not on site.",
        ]}
        image={{
          src: "/images/building-glass-corner.webp",
          alt: "Modern glass office building with coordinated MEPF services",
        }}
        label="Approach"
        link={{ href: "/approach", label: "See our approach" }}
        statement="Five disciplines, one coordinated set of drawings."
      />

      <PostItGrid
        items={DISCIPLINES}
        label="Disciplines"
        title="What we design"
      />

      <ImageRevealCrosshair
        alt="Residential tower with stacked balconies and louvred facade"
        src="/images/residential-tower-balconies.webp"
      />

      <FaqBlock items={SERVICE_FAQS} title="Questions about our services" />

      <PageCta2 />
    </>
  );
}
