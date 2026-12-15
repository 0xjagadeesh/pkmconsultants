import type { Metadata } from "next";

import { PageCta2 } from "@/components/blocks/page-cta-2";
import {
  type ProjectRow,
  ProjectStack2,
} from "@/components/blocks/project-stack-2";
import { PageJsonLd } from "@/components/json-ld";
import {
  JS_PROJECTS,
  OTHER_PROJECTS,
  PKM_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_SECTION_LABEL,
  REVIEW_CONSULTANT_PROJECTS,
} from "@/data/pkm-portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "MEPF Design Projects Portfolio",
  description:
    "MEPF design projects by PKM Consultants: residential, commercial, metro & transit, industrial, healthcare and institutional buildings across India.",
  path: "/projects",
});

const code = (index: number) => `P${String(index + 1).padStart(3, "0")}`;
const cleanTitle = (title: string) => title.trim().replace(/\.$/, "");

/** Shown for projects that have no photo of their own. */
const PROJECT_DEFAULT_IMAGE = {
  src: "/images/pkm-building-default.webp",
  alt: "White office building with the PKM Consultants logo near the top",
};

/**
 * Each section's list runs oldest (top) to newest (bottom), as in the
 * source list, so it is reversed to show the newest projects first.
 */
const NEWEST_FIRST = [
  PKM_PROJECTS,
  REVIEW_CONSULTANT_PROJECTS,
  JS_PROJECTS,
  OTHER_PROJECTS,
].flatMap((section) => [...section].reverse());

/** Projects with a photo come first, each group newest first. */
const SORTED_PROJECTS = [
  ...NEWEST_FIRST.filter((project) => project.image),
  ...NEWEST_FIRST.filter((project) => !project.image),
];

/**
 * Portfolio rows; PKM's role and the consultant of record are always shown.
 * Years are left out until the correct project years are confirmed.
 */
const PORTFOLIO_ROWS: ProjectRow[] = SORTED_PROJECTS.map((project, i) => ({
  id: project.id,
  code: code(i),
  title: cleanTitle(project.projectName),
  category: project.category,
  scope: project.scopeOfWork,
  location: project.location,
  role: PROJECT_SECTION_LABEL[project.section],
  image: project.image
    ? { src: project.image, alt: cleanTitle(project.projectName) }
    : PROJECT_DEFAULT_IMAGE,
  ongoing: project.ongoing,
  consultant:
    project.mepConsultant.toUpperCase() === "PKM CONSULTANTS"
      ? undefined
      : project.mepConsultant,
}));

export default function ProjectsPage() {
  return (
    <>
      <PageJsonLd
        description="MEPF design projects by PKM Consultants across residential, commercial, metro, industrial, healthcare and institutional buildings."
        items={PORTFOLIO_ROWS.map((row) => ({
          name: row.location ? `${row.title} (${row.location})` : row.title,
        }))}
        name="MEPF Design Projects Portfolio"
        path="/projects"
        type="CollectionPage"
      />
      <ProjectStack2
        categories={[...PROJECT_CATEGORIES]}
        projects={PORTFOLIO_ROWS}
        subtitle="The method, applied to real buildings."
        title="Projects"
      />

      <PageCta2 />
    </>
  );
}
