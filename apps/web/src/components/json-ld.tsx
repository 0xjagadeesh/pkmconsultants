import type {
  Article,
  CollectionPage,
  ContactPage,
  ContactPoint,
  ItemList,
  Organization,
  Person,
  ProfessionalService,
  WebPage,
  WebSite,
  WithContext,
} from "schema-dts";

import { PKM_COMPANY, PKM_CONTACT } from "@/data/pkm-contact";
import type { BlogPost } from "@/lib/blog";
import { DEFAULT_SHARE_IMAGE, shareImageUrl } from "@/lib/page-metadata";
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

/** Stable id so every page's structured data points at the same business */
const organizationId = () => `${getBaseUrl()}/#organization`;

// Organization JSON-LD Component — PKM Consultants details live in code.
// Typed as ProfessionalService (a LocalBusiness) so Google can use it for
// local searches such as "MEPF consultant in Chennai".
export function OrganizationJsonLd() {
  const baseUrl = getBaseUrl();

  const organizationJsonLd: WithContext<ProfessionalService> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId(),
    name: PKM_ORGANIZATION.name,
    image: `${baseUrl}${shareImageUrl(DEFAULT_SHARE_IMAGE.url)}`,
    logo: `${baseUrl}/icons/apple-touch-icon.png`,
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "MEPF design",
      "HVAC design",
      "Plumbing and public health engineering",
      "Fire protection design",
      "Electrical design",
      "ELV and fire alarm design",
    ],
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

type PageJsonLdProps = {
  /** "CollectionPage" for lists (projects, blog), "ContactPage" for contact */
  type: "CollectionPage" | "ContactPage";
  name: string;
  description: string;
  /** Route path, e.g. "/projects" */
  path: string;
  /** Items listed on the page; a link is optional */
  items?: { name: string; path?: string }[];
};

// Page-level JSON-LD for list and contact pages, tied to the business above
export function PageJsonLd({
  type,
  name,
  description,
  path,
  items,
}: PageJsonLdProps) {
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}${path}`;
  const itemList: ItemList | undefined = items?.length
    ? {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          url: item.path ? `${baseUrl}${item.path}` : undefined,
        })),
      }
    : undefined;

  const data: WithContext<CollectionPage | ContactPage> = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    isPartOf: { "@type": "WebSite", url: baseUrl } as WebSite,
    about: { "@id": organizationId() } as Organization,
    mainEntity: itemList,
  };

  return (
    <JsonLdScript data={data} id={`page-json-ld${path.replace(/\//g, "-")}`} />
  );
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
