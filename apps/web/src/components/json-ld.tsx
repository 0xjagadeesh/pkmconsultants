import type {
  Article,
  ContactPoint,
  Organization,
  Person,
  WebPage,
  WebSite,
  WithContext,
} from "schema-dts";

import type { BlogPost } from "@/lib/blog";
import { getBaseUrl } from "@/utils";

/** Site owner details used in structured data (matches footer / contact). */
const PKM_ORGANIZATION = {
  name: "PKM Consultants",
  description:
    "PKM Consultants – MEPF design and engineering consultancy based in Chennai, India.",
  email: "info@pkmconsultants.in",
  address: {
    streetAddress: "Plot No. 34, Rayal Castle Phase 1, Kolapancheri",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600072",
    addressCountry: "IN",
  },
};

// Utility function to safely render JSON-LD
export function JsonLdScript<T>({ data, id }: { data: T; id: string }) {
  return (
    <script id={id} type="application/ld+json">
      {JSON.stringify(data, null, 0)}
    </script>
  );
}

// Article JSON-LD for a Markdown blog post
export function ArticleJsonLd({ post }: { post: BlogPost }) {
  const baseUrl = getBaseUrl();
  const articleUrl = `${baseUrl}${post.slug}`;

  const articleJsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description ?? undefined,
    image: post.image ? [`${baseUrl}${post.image.src}`] : undefined,
    author: [
      {
        "@type":
          post.author === PKM_ORGANIZATION.name ? "Organization" : "Person",
        name: post.author,
        url: baseUrl,
      } as Person,
    ],
    publisher: {
      "@type": "Organization",
      name: PKM_ORGANIZATION.name,
      url: baseUrl,
    } as Organization,
    datePublished: post.publishedAt ?? post.updatedAt,
    dateModified: post.updatedAt,
    url: articleUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    } as WebPage,
  };

  return (
    <JsonLdScript data={articleJsonLd} id={`article-json-ld-${post._id}`} />
  );
}

// Organization JSON-LD Component — PKM Consultants details live in code.
export function OrganizationJsonLd() {
  const baseUrl = getBaseUrl();

  const organizationJsonLd: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: PKM_ORGANIZATION.name,
    description: PKM_ORGANIZATION.description,
    url: baseUrl,
    email: PKM_ORGANIZATION.email,
    address: {
      "@type": "PostalAddress",
      ...PKM_ORGANIZATION.address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: PKM_ORGANIZATION.email,
      contactType: "customer service",
      areaServed: "IN",
    } as ContactPoint,
  };

  return <JsonLdScript data={organizationJsonLd} id="organization-json-ld" />;
}

// Website JSON-LD Component
export function WebSiteJsonLd() {
  const baseUrl = getBaseUrl();

  const websiteJsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PKM_ORGANIZATION.name,
    description: PKM_ORGANIZATION.description,
    url: baseUrl,
    publisher: {
      "@type": "Organization",
      name: PKM_ORGANIZATION.name,
    } as Organization,
  };

  return <JsonLdScript data={websiteJsonLd} id="website-json-ld" />;
}

// Combined JSON-LD Component for site-wide structured data
type CombinedJsonLdProps = {
  includeWebsite?: boolean;
  includeOrganization?: boolean;
};

export function CombinedJsonLd({
  includeWebsite = false,
  includeOrganization = false,
}: CombinedJsonLdProps) {
  return (
    <>
      {includeWebsite && <WebSiteJsonLd />}
      {includeOrganization && <OrganizationJsonLd />}
    </>
  );
}
