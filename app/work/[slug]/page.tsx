import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProject,
  getProjectGalleryImages,
  projects,
} from "@/lib/projects";
import { ProjectHero } from "@/components/work/ProjectHero";
import { ProjectOverview } from "@/components/work/ProjectOverview";
import { SectionRenderer } from "@/components/work/SectionRenderer";
import { ProjectSubsectionBlock } from "@/components/work/ProjectSubsectionBlock";
import { ClosingVisual } from "@/components/work/ClosingVisual";
import { ProjectNavigation } from "@/components/work/ProjectNavigation";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Muhammad Danyal`,
    description: project.overview,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const allImages = getProjectGalleryImages(project);
  const sectionGap =
    project.importance === "featured" ? "space-y-section" : "space-y-block";

  return (
    <article>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />

      <div
        className={`mx-auto mt-block max-w-[1440px] px-6 md:px-10 lg:px-16 ${sectionGap}`}
      >
        {project.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} allImages={allImages} />
        ))}
        {project.subsections?.map((sub) => (
          <ProjectSubsectionBlock
            key={sub.title}
            subsection={sub}
            allImages={allImages}
          />
        ))}
      </div>

      <ClosingVisual project={project} allImages={allImages} />
      <ProjectNavigation slug={project.slug} />
    </article>
  );
}
