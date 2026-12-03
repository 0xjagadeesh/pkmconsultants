import { cn } from "@workspace/ui/lib/utils";

import type { BlogHeading } from "@/lib/blog";

/**
 * Renders a blog post's HTML (from our own Markdown files in content/blog)
 * in the site's editorial style: Metropolis headings, sharp corners,
 * brand-blue links and 1px technical rules. The HTML comes from Markdown
 * files in the repo, never from visitors.
 */
export function MarkdownBody({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-[#121212] text-[1.05rem] leading-[1.8]",
        // Headings
        "[&_h2]:mt-14 [&_h2]:mb-5 [&_h2]:scroll-mt-28 [&_h2]:border-[#121212]/15 [&_h2]:border-b [&_h2]:pb-3 [&_h2]:font-extrabold [&_h2]:font-metropolis [&_h2]:text-[clamp(1.5rem,2.6vw,2rem)] [&_h2]:leading-[1.15] [&_h2]:tracking-[-0.03em] first:[&_h2]:mt-0",
        "[&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:scroll-mt-28 [&_h3]:font-bold [&_h3]:font-metropolis [&_h3]:text-[1.3rem] [&_h3]:leading-[1.25] [&_h3]:tracking-[-0.02em]",
        "[&_h4]:mt-8 [&_h4]:mb-2 [&_h4]:font-bold [&_h4]:text-[1.1rem]",
        // Text
        "[&_p]:my-5 [&_p]:text-[#121212]/85",
        "[&_strong]:font-bold [&_strong]:text-[#121212]",
        "[&_a]:text-[#261CC1] [&_a]:underline [&_a]:decoration-[#261CC1]/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#261CC1]",
        // Lists
        "[&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2 [&_li]:pl-1 [&_li]:text-[#121212]/85 marker:[&_li]:text-[#261CC1]",
        // Quote
        "[&_blockquote]:my-8 [&_blockquote]:border-[#261CC1] [&_blockquote]:border-l-2 [&_blockquote]:bg-[#dedcff]/30 [&_blockquote]:px-6 [&_blockquote]:py-4 [&_blockquote_p]:my-0 [&_blockquote_p]:text-[#121212]",
        // Images
        "[&_img]:my-8 [&_img]:h-auto [&_img]:w-full [&_img]:border [&_img]:border-[#121212]/15",
        // Code
        "[&_code]:bg-[#dedcff]/50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em]",
        "[&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-[#121212]/15 [&_pre]:bg-[#0d0c11] [&_pre]:p-5 [&_pre]:text-[#f7fbff] [&_pre_code]:bg-transparent [&_pre_code]:p-0",
        // Tables
        "[&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-[0.95rem]",
        "[&_th]:border [&_th]:border-[#121212]/15 [&_th]:bg-[#dedcff]/40 [&_th]:px-4 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-bold",
        "[&_td]:border [&_td]:border-[#121212]/15 [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top",
        // Rule
        "[&_hr]:my-12 [&_hr]:border-[#121212]/15",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** "In this article" list built from the post's H2/H3 headings. */
export function ArticleContents({ headings }: { headings: BlogHeading[] }) {
  if (headings.length === 0) return null;
  return (
    <nav aria-label="In this article">
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {headings.map((heading) => (
          <li
            className={heading.level === 3 ? "pl-4" : undefined}
            key={heading.id}
          >
            <a
              className="text-[#121212]/70 text-[0.95rem] leading-[1.4] transition-colors hover:text-[#261CC1]"
              href={`#${heading.id}`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
