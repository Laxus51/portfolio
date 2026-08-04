import Image from "next/image";
import Link from "next/link";
import { getAdjacentProjects } from "@/lib/projects";
import type { Project } from "@/lib/types";

export function ProjectNavigation({ slug }: { slug: string }) {
  const { previous, next } = getAdjacentProjects(slug);

  return (
    <section className="mt-section border-t border-border-light">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <NavCard project={previous} label="Previous Project" />
        <NavCard project={next} label="Next Project" />
      </div>
    </section>
  );
}

function NavCard({ project, label }: { project: Project; label: string }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group border-b border-border-light p-8 first:sm:border-r last:border-b-0 md:p-12"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-image bg-bg-alt">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          sizes="(min-width: 640px) 48vw, 100vw"
          quality={95}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-6">
        <p className="text-caption uppercase tracking-[0.1em] text-ink-muted">
          {label}
        </p>
        <h3 className="mt-2 font-display text-h3 text-ink">{project.title}</h3>
      </div>
    </Link>
  );
}
