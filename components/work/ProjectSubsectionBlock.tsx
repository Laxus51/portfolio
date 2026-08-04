import { ProjectImage } from "./ProjectImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type {
  ProjectImage as ProjectImageType,
  ProjectSubsection,
} from "@/lib/types";

export function ProjectSubsectionBlock({
  subsection,
  allImages,
}: {
  subsection: ProjectSubsection;
  allImages: ProjectImageType[];
}) {
  const images = subsection.images;
  const cols =
    images.length >= 3
      ? "sm:grid-cols-3"
      : images.length === 2
        ? "sm:grid-cols-2"
        : "grid-cols-1 max-w-xl";

  return (
    <RevealOnScroll>
      <h3 className="mb-6 font-display text-h4 text-ink">{subsection.title}</h3>
      <div className={`grid grid-cols-1 gap-6 ${cols}`}>
        {images.map((image) => {
          const index = allImages.indexOf(image);
          return (
            <ProjectImage
              key={image.src}
              image={image}
              images={allImages}
              index={index}
              sizes="(min-width: 640px) 30vw, 100vw"
            />
          );
        })}
      </div>
    </RevealOnScroll>
  );
}
