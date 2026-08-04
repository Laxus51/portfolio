import { ProjectCard } from "./ProjectCard";
import { RevealOnScroll } from "./RevealOnScroll";
import type { Project } from "@/lib/types";

const spanClass: Record<Project["composition"]["span"], string> = {
  12: "col-span-12",
  8: "col-span-12 lg:col-span-8",
  6: "col-span-12 md:col-span-6",
  4: "col-span-12 sm:col-span-6 lg:col-span-4",
};

export function CuratedGrid({
  items,
  gap = "gap-x-8 gap-y-16",
}: {
  items: Project[];
  gap?: string;
}) {
  return (
    <div className={`grid grid-cols-12 ${gap}`}>
      {items.map((project, i) => (
        <div key={project.slug} className={spanClass[project.composition.span]}>
          <RevealOnScroll delay={Math.min(i, 2) * 0.05}>
            <ProjectCard project={project} priority={i === 0} />
          </RevealOnScroll>
        </div>
      ))}
    </div>
  );
}
