import type { Metadata } from "next";

import { PageCta2 } from "@/components/blocks/page-cta-2";
import {
  type ProjectRow,
  ProjectStack2,
} from "@/components/blocks/project-stack-2";
import { PageJsonLd } from "@/components/json-ld";
import {
  ALL_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_SECTION_LABEL,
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

/**
 * Portfolio entries have no project photos, so every row shows the same
 * default image of a PKM-branded building.
 */
const PROJECT_DEFAULT_IMAGE = {
  src: "/images/pkm-building-default.webp",
  alt: "White office building with the PKM Consultants logo near the top",
};

/** Portfolio rows; PKM's role and the consultant of record are always shown. */
const PORTFOLIO_ROWS: ProjectRow[] = ALL_PROJECTS.map((project, i) => ({
  id: project.id,
  code: code(i),
  title: cleanTitle(project.projectName),
  category: project.category,
  scope: project.scopeOfWork,
  location: project.location,
  year: project.yearFrom,
  role: PROJECT_SECTION_LABEL[project.section],
  image: PROJECT_DEFAULT_IMAGE,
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
