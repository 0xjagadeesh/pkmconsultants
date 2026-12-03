# PKM Consultants

Website for PKM Consultants, an MEPF design consultancy in Chennai. Built with
Next.js 16, React 19, Tailwind CSS v4 and GSAP. There is no CMS: page content
lives in code and blog posts are Markdown files.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

No environment variables are needed to run locally.

## Where content lives

| Content | File |
| ------- | ---- |
| Services and service pages | `apps/web/src/data/pkm-services.ts` |
| Projects and disciplines | `apps/web/src/data/pkm-portfolio.ts` |
| FAQs and shared copy | `apps/web/src/data/pkm-content.ts` |
| How We Work | `apps/web/src/data/pkm-approach.ts` |
| Privacy and Terms | `apps/web/src/data/pkm-legal.ts` |
| Blog posts | `apps/web/content/blog/*.md` |
| Images | `apps/web/public/images/` |

## Writing a blog post

1. Copy `apps/web/content/blog/_template.md` to a new file, for example
   `hvac-load-basics.md`. The file name becomes the URL (`/blog/hvac-load-basics`).
2. Fill in the front matter (`title`, `description`, `date`, optional `image`,
   `featured`) and write the article in Markdown below it.
3. Put any cover image in `apps/web/public/images/blog/`.
4. Remove `draft: true`, commit and push.

The post then appears on `/blog`, in the home page's latest posts and in the
sitemap. Use `##` and `###` headings: they build the "In this article" list.

## Commands

```bash
pnpm dev            # dev server
pnpm build:web      # production build
pnpm check-types    # TypeScript
pnpm lint           # Biome lint
pnpm format         # Biome format
```
