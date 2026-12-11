import type { Metadata } from "next";

import { BlogPageContent } from "@/components/blog-page-content";
import { PageJsonLd } from "@/components/json-ld";
import { getAllPosts, toBlogCard } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";
import {
  calculatePaginationMetadata,
  getBlogPaginationStartEnd,
} from "@/utils";

const BLOG_TITLE = "Insights from our engineers";
const BLOG_DESCRIPTION =
  "Practical notes on HVAC, plumbing, electrical, fire protection and ELV design from the PKM Consultants engineering team in Chennai.";

export const metadata: Metadata = pageMetadata({
  title: "MEPF Design Blog",
  description: BLOG_DESCRIPTION,
  path: "/blog",
});

type BlogPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function BlogIndexPage({ searchParams }: BlogPageProps) {
  const { page } = await searchParams;
  const requested = Number(page);
  const currentPage =
    Number.isInteger(requested) && requested > 1 ? requested : 1;

  const posts = getAllPosts().map(toBlogCard);

  // Featured posts sit above the grid on page 1 and are not paginated.
  const featured = posts.filter((post) => post.featured);
  const rest = posts.filter((post) => !post.featured);

  const pagination = calculatePaginationMetadata(rest.length, currentPage);
  const { start, end } = getBlogPaginationStartEnd(currentPage);

  return (
    <>
      <PageJsonLd
        description={BLOG_DESCRIPTION}
        items={posts.map((post) => ({
          name: post.title ?? "",
          path: post.slug ?? undefined,
        }))}
        name="MEPF Design Blog"
        path="/blog"
        type="CollectionPage"
      />
      <BlogPageContent
        allPosts={posts}
        description={BLOG_DESCRIPTION}
        featured={currentPage === 1 ? featured : []}
        paginationMetadata={pagination}
        posts={rest.slice(start, end)}
        title={BLOG_TITLE}
      />
    </>
  );
}
