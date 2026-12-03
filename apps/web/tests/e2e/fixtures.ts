import fs from "node:fs";
import path from "node:path";
import { test as base } from "@playwright/test";

interface SlugPages {
  pages: string[];
  blogs: string[];
}

/** Code-defined routes (keep in step with src/app/sitemap.ts). */
const PAGES = [
  "/about",
  "/how-we-work",
  "/services",
  "/services/hvac",
  "/services/phe",
  "/services/fps",
  "/services/elv",
  "/services/electrical",
  "/projects",
  "/contact",
  "/privacy",
  "/terms",
];

/** One URL per published Markdown post in content/blog. */
function blogSlugs(): string[] {
  const dir = path.join(process.cwd(), "content", "blog");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .filter((file) => !/^draft:\s*true\s*$/m.test(fs.readFileSync(path.join(dir, file), "utf8")))
    .map((file) => `/blog/${file.replace(/\.md$/, "")}`);
}

export const test = base.extend<{ slugPages: SlugPages }>({
  // biome-ignore lint/correctness/noEmptyPattern: Playwright fixture signature
  slugPages: async ({}, use) => {
    await use({ pages: PAGES, blogs: blogSlugs() });
  },
});

export { expect } from "@playwright/test";
