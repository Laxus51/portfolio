import { ProjectImage } from "../ProjectImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type {
  ProjectImage as ProjectImageType,
  ProjectSection,
} from "@/lib/types";

export function GalleryLayout({
  section,
  allImages,
}: {
  section: ProjectSection;
  allImages: ProjectImageType[];
}) {
  const images = section.images;
  const cols =
    images.length >= 3
      ? "sm:grid-cols-3"
      : images.length === 2
        ? "sm:grid-cols-2"
        : "grid-cols-1";

  return (
    <RevealOnScroll>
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
      {section.caption && (
        <p className="mt-4 text-caption text-ink-muted">{section.caption}</p>
      )}
    </RevealOnScroll>
  );
}
