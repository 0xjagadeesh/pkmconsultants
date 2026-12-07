import type { Metadata } from "next";

import { PageCta2 } from "@/components/blocks/page-cta-2";
import {
  type ProjectRow,
  ProjectStack2,
} from "@/components/blocks/project-stack-2";
import {
  ALL_PROJECTS,
  type DisciplineScope,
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
 * Portfolio entries have no project photos, so each row shows the drawing
 * for its discipline. Alt text says so rather than implying a site photo.
 */
const DISCIPLINE_IMAGE: Record<DisciplineScope, { src: string; alt: string }> =
  {
    Plumbing: {
      src: "/images/building-white-concrete.webp",
      alt: "White residential tower with stacked balconies",
    },
    "Fire Fighting": {
      src: "/images/building-high-rise.webp",
      alt: "Glass high-rise office towers",
    },
    Electrical: { src: "/images/electrical.webp", alt: "Electrical panels" },
    "Plumbing & Fire Fighting": {
      src: "/images/building-glass-facades.webp",
      alt: "Glass facades of commercial buildings",
    },
    "Plumbing & Electrical": {
      src: "/images/building-teal-towers.webp",
      alt: "Twin residential high-rise towers",
    },
    "Comprehensive MEP": {
      src: "/images/building-glass-corner.webp",
      alt: "Modern glass office building",
    },
    Other: {
      src: "/images/building-dusk.webp",
      alt: "Commercial building at dusk",
    },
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
  image: DISCIPLINE_IMAGE[project.disciplineScope],
  consultant:
    project.mepConsultant.toUpperCase() === "PKM CONSULTANTS"
      ? undefined
      : project.mepConsultant,
}));

export default function ProjectsPage() {
  return (
    <>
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
