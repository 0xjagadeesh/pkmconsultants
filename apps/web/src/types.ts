/** A blog post as shown on cards (lists, home page, search results). */
export type Blog = {
  /** File name without .md */
  _id: string;
  /** Full path, e.g. "/blog/hvac-load-basics" */
  slug: string;
  title: string;
  description: string | null;
  /** ISO date string */
  publishedAt: string | null;
  author: string;
  featured: boolean;
  image: { src: string; alt: string } | null;
};

export type Maybe<T> = T | null | undefined;
