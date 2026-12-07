"use client";

import Fuse from "fuse.js";
import { useMemo, useState } from "react";

import { BlogGrid, FeaturedBlogPost } from "@/components/blocks/blog-grid";
import { PageCta2 } from "@/components/blocks/page-cta-2";
import { PageHeroCrosshair } from "@/components/blocks/page-hero-crosshair";
import { SectionLabel } from "@/components/blocks/section-label";
import { BlogPagination } from "@/components/blog-pagination";
import { useDebounce } from "@/hooks/use-debounce";
import type { Blog } from "@/types";
import type { PaginationMetadata } from "@/utils";

const SEARCH_DEBOUNCE_MS = 250;

type BlogPageContentProps = {
  title: string;
  description: string;
  /** Featured posts shown large above the grid (page 1 only) */
  featured: Blog[];
  /** Posts for the current page */
  posts: Blog[];
  /** Every post, searched in the browser */
  allPosts: Blog[];
  paginationMetadata: PaginationMetadata;
};

/** Fuzzy search over every post, in the browser (no server needed). */
function useLocalBlogSearch(allPosts: Blog[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS).trim();
  const hasQuery = debouncedQuery.length > 0;

  const fuse = useMemo(
    () =>
      new Fuse(allPosts, {
        keys: ["title", "description", "author"],
        threshold: 0.3,
        // Match words anywhere in the text, not only near the start
        ignoreLocation: true,
      }),
    [allPosts]
  );
  const results = useMemo(
    () =>
      hasQuery
        ? fuse.search(debouncedQuery, { limit: 12 }).map((r) => r.item)
        : [],
    [fuse, debouncedQuery, hasQuery]
  );

  return { searchQuery, setSearchQuery, debouncedQuery, hasQuery, results };
}

/** Search input with a clear (×) button once something is typed. */
function BlogSearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full md:max-w-[420px]">
      <label className="sr-only" htmlFor="blog-search">
        Search articles
      </label>
      <input
        className="w-full border-[#121212]/25 border-b bg-transparent py-3 pr-10 text-[#121212] text-[1.05rem] outline-none transition-colors placeholder:text-[#121212]/40 focus:border-[#261CC1]"
        id="blog-search"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search articles"
        type="search"
        value={value}
      />
      {value ? (
        <button
          aria-label="Clear search"
          className="absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center text-[#121212]/60 hover:text-[#261CC1]"
          onClick={() => onChange("")}
          type="button"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}

export function BlogPageContent({
  title,
  description,
  featured,
  posts,
  allPosts,
  paginationMetadata,
}: BlogPageContentProps) {
  const { searchQuery, setSearchQuery, debouncedQuery, hasQuery, results } =
    useLocalBlogSearch(allPosts);

  return (
    <>
      <PageHeroCrosshair eyebrow="Blog" intro={description} title={title} />

      <section className="border-[#121212]/15 border-b bg-[#f7fbff] text-[#121212]">
        {/* Toolbar: label + search */}
        <div className="flex flex-col gap-6 px-6 pt-10 pb-8 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-12">
          <SectionLabel>{hasQuery ? "Search" : "Latest articles"}</SectionLabel>
          {allPosts.length > 0 ? (
            <BlogSearchField onChange={setSearchQuery} value={searchQuery} />
          ) : null}
        </div>

        <div className="px-6 pb-14 sm:px-10 lg:px-12 lg:pb-20">
          {hasQuery ? (
            <div aria-live="polite">
              <p className="m-0 mb-6 text-[#5b5a8a] text-[0.95rem]">
                {`${results.length} article${results.length === 1 ? "" : "s"} for “${debouncedQuery}”`}
              </p>
              {results.length > 0 ? <BlogGrid blogs={results} /> : null}
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {featured.map((blog) => (
                <FeaturedBlogPost blog={blog} key={blog._id} />
              ))}
              {posts.length > 0 ? (
                <BlogGrid blogs={posts} />
              ) : featured.length === 0 ? (
                <p className="m-0 text-[#555555]">No articles published yet.</p>
              ) : null}
              {paginationMetadata.totalPages > 1 ? (
                <BlogPagination
                  className="flex justify-center"
                  currentPage={paginationMetadata.currentPage}
                  hasNextPage={paginationMetadata.hasNextPage}
                  hasPreviousPage={paginationMetadata.hasPreviousPage}
                  totalPages={paginationMetadata.totalPages}
                />
              ) : null}
            </div>
          )}
        </div>
      </section>

      <PageCta2 />
    </>
  );
}
