import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LineButton } from "@/components/blocks/line-button";
import {
  ArticleContents,
  MarkdownBody,
} from "@/components/blocks/markdown-body";
import { PageCta2 } from "@/components/blocks/page-cta-2";
import { type HeroMeta, PageHero } from "@/components/blocks/page-hero";
import { SectionLabel } from "@/components/blocks/section-label";
import { ArticleJsonLd } from "@/components/json-ld";
import { getAllPosts, getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";

type BlogSlugPageProps = { params: Promise<{ slug: string }> };

/** Every Markdown file becomes a static page at build time. */
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post._id }));
}

// Only files in content/blog exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description ?? post.title,
    path: post.slug,
    image: post.image
      ? { url: post.image.src, alt: post.image.alt }
      : undefined,
  });
  return {
    ...base,
    authors: [{ name: post.author }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: [post.author],
    },
  };
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default async function BlogSlugPage({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const meta: HeroMeta[] = [
    ...(post.publishedAt
      ? [
          {
            label: "Published",
            value: DATE_FORMAT.format(new Date(post.publishedAt)),
          },
        ]
      : []),
    { label: "Author", value: post.author },
  ];

  return (
    <>
      <ArticleJsonLd post={post} />
      <PageHero
        eyebrow="Blog"
        intro={post.description ?? undefined}
        meta={meta}
        title={post.title}
      />

      {post.image ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-[#121212]/15 border-b bg-[#f7fbff] sm:aspect-[21/9]">
          <Image
            alt={post.image.alt}
            className="rounded-none object-cover"
            fill
            priority
            sizes="100vw"
            src={post.image.src}
          />
        </div>
      ) : null}

      <section className="border-[#121212]/15 border-b bg-[#f7fbff] text-[#121212]">
        <div className="grid grid-cols-1 lg:grid-cols-[35%_minmax(0,1fr)] xl:grid-cols-[480px_minmax(0,1fr)]">
          <aside className="border-[#121212]/15 lg:border-r">
            <div className="flex flex-col gap-8 px-6 pt-12 pb-2 sm:px-10 lg:sticky lg:top-24 lg:px-10 lg:py-16">
              <SectionLabel>In this article</SectionLabel>
              <div className="hidden lg:block">
                <ArticleContents headings={post.headings} />
              </div>
              <div className="hidden lg:block">
                <LineButton href="/blog" label="All articles" />
              </div>
            </div>
          </aside>
          <article className="max-w-[760px] px-6 pb-14 sm:px-10 lg:px-12 lg:py-16">
            <MarkdownBody html={post.html} />
            <div className="mt-12 lg:hidden">
              <LineButton href="/blog" label="All articles" />
            </div>
          </article>
        </div>
      </section>

      <PageCta2 />
    </>
  );
}
