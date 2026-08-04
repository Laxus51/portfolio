import Image from "next/image";
import type { Project } from "@/lib/types";

export function ProjectHero({ project }: { project: Project }) {
  const { coverImage } = project;
  const bounds =
    project.importance === "featured"
      ? { min: "420px", max: "88vh" }
      : { min: "360px", max: "72vh" };

  return (
    <header>
      <div
        className="relative w-full overflow-hidden bg-bg-alt"
        style={{
          aspectRatio: `${coverImage.width} / ${coverImage.height}`,
          minHeight: bounds.min,
          maxHeight: bounds.max,
        }}
      >
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          fill
          priority
          sizes="100vw"
          quality={95}
          className="object-cover"
        />
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline justify-between gap-4 px-6 pt-10 md:px-10 lg:px-16">
        <h1 className="font-display text-h1 font-medium text-ink text-balance">
          {project.title}
        </h1>
        <p className="whitespace-nowrap text-small text-ink-muted">
          {project.category} · {project.year}
        </p>
      </div>
    </header>
  );
}
