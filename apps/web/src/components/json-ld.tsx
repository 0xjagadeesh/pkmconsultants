import type {
  Article,
  ContactPoint,
  Organization,
  Person,
  WebPage,
  WebSite,
  WithContext,
} from "schema-dts";

import { PKM_COMPANY, PKM_CONTACT } from "@/data/pkm-contact";
import type { BlogPost } from "@/lib/blog";
import { getBaseUrl } from "@/utils";

/** Site owner details used in structured data (matches footer / contact). */
const PKM_ORGANIZATION = {
  name: PKM_COMPANY.name,
  description:
    "PKM Consultants – MEPF design and engineering consultancy based in Chennai, India.",
  email: PKM_CONTACT.email.label,
  telephone: PKM_CONTACT.phone.e164,
  address: PKM_CONTACT.address,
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
    telephone: PKM_ORGANIZATION.telephone,
    foundingDate: String(PKM_COMPANY.foundingYear),
    founder: {
      "@type": "Person",
      name: PKM_COMPANY.founder.name,
      jobTitle: PKM_COMPANY.founder.role,
      sameAs: [PKM_COMPANY.founder.linkedin],
    } as Person,
    sameAs: [PKM_CONTACT.linkedin],
    address: {
      "@type": "PostalAddress",
      ...PKM_ORGANIZATION.address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: PKM_ORGANIZATION.email,
      telephone: PKM_ORGANIZATION.telephone,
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
