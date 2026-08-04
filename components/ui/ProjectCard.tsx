"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const { coverImage } = project;
  const accent = project.accentColor ?? "#111111";

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4"
      style={{ ["--accent" as string]: accent }}
    >
      <div
        className="relative w-full overflow-hidden rounded-image bg-bg-alt"
        style={{ aspectRatio: `${coverImage.width} / ${coverImage.height}` }}
      >
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          priority={priority}
          quality={95}
          className="object-cover transition-transform duration-[250ms] ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-5">
        <span className="block h-[2px] w-8 bg-border-medium transition-colors duration-200 ease-out group-hover:bg-[var(--accent)]" />
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-h4 text-ink">{project.title}</h3>
          <p className="whitespace-nowrap text-caption text-ink-muted">
            {project.category} · {project.year}
          </p>
        </div>
      </div>
    </Link>
  );
}
