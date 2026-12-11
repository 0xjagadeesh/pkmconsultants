import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";

import type { Blog } from "@/types";
import { convertToSlug } from "@/utils";

/**
 * Blog posts are Markdown files in apps/web/content/blog/<slug>.md.
 * The file name is the URL: content/blog/hvac-load-basics.md → /blog/hvac-load-basics.
 *
 * Front matter (between the --- lines at the top of the file):
 *   title:       required
 *   seoTitle:    optional, short title for Google (≤ 42 characters, the
 *                " | PKM Consultants" suffix brings it to about 60)
 *   description: required, 150–160 characters (shown on cards and in Google)
 *   date:        required, YYYY-MM-DD
 *   author:      optional, defaults to "PKM Consultants"
 *   image:       optional, e.g. /images/blog/my-photo.webp (put the file in public/images/blog)
 *   imageAlt:    optional, describes the image
 *   featured:    optional, true shows the post large at the top of /blog
 *   draft:       optional, true hides the post everywhere
 */

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const DEFAULT_AUTHOR = "PKM Consultants";

export type BlogHeading = { id: string; text: string; level: 2 | 3 };

export type BlogPost = Blog & {
  /** Rendered HTML of the Markdown body */
  html: string;
  /** H2/H3 headings for the "In this article" list */
  headings: BlogHeading[];
  /** File modified time, used as dateModified and in the sitemap */
  updatedAt: string;
  /** Short title for the browser tab and Google (≤ 42 characters) */
  seoTitle: string | null;
};

type FrontMatter = {
  title?: string;
  seoTitle?: string;
  description?: string;
  date?: string | Date;
  author?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  draft?: boolean;
};

function toIsoDate(value: FrontMatter["date"]): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function plainText(tokens: Tokens.Heading["tokens"]): string {
  return tokens
    .map((token) =>
      "tokens" in token && token.tokens
        ? plainText(token.tokens)
        : "text" in token
          ? token.text
          : ""
    )
    .join("");
}

function renderMarkdown(markdown: string) {
  const headings: BlogHeading[] = [];
  const used = new Map<string, number>();

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = plainText(tokens);
        const base = convertToSlug(text, { fallback: "section" }) ?? "section";
        const count = used.get(base) ?? 0;
        used.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count}`;
        if (depth === 2 || depth === 3)
          headings.push({ id, text, level: depth });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const label = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const titleAttr = title ? ` title="${title}"` : "";
        const rel = external
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        return `<a href="${href}"${titleAttr}${rel}>${label}</a>`;
      },
    },
  });

  const html = marked.parse(markdown, { async: false });
  return { html, headings };
}

function readPost(fileName: string): BlogPost | null {
  const slug = fileName.replace(/\.md$/, "");
  const filePath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const front = data as FrontMatter;

  if (front.draft || !front.title) return null;

  const { html, headings } = renderMarkdown(content);
  return {
    _id: slug,
    slug: `/blog/${slug}`,
    title: front.title,
    seoTitle: front.seoTitle ?? null,
    description: front.description ?? null,
    publishedAt: toIsoDate(front.date),
    author: front.author ?? DEFAULT_AUTHOR,
    featured: front.featured === true,
    image: front.image
      ? { src: front.image, alt: front.imageAlt ?? front.title }
      : null,
    html,
    headings,
    updatedAt: fs.statSync(filePath).mtime.toISOString(),
  };
}

/** All published posts, newest first. */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readPost)
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** One post by its URL slug ("hvac-load-basics"), or null. */
export function getPost(slug: string): BlogPost | null {
  return getAllPosts().find((post) => post._id === slug) ?? null;
}

/** Card data only (no HTML), safe to pass to client components. */
export function toBlogCard(post: BlogPost): Blog {
  const {
    html: _html,
    headings: _headings,
    updatedAt: _updatedAt,
    ...card
  } = post;
  return card;
}
