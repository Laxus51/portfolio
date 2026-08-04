import { ProjectImage } from "../ProjectImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type {
  ProjectImage as ProjectImageType,
  ProjectSection,
} from "@/lib/types";

export function SplitLayout({
  section,
  allImages,
}: {
  section: ProjectSection;
  allImages: ProjectImageType[];
}) {
  const images = section.images;

  return (
    <RevealOnScroll>
      <div
        className={`grid gap-6 ${images.length > 1 ? "md:grid-cols-2" : "grid-cols-1"}`}
      >
        {images.map((image) => {
          const index = allImages.indexOf(image);
          return (
            <ProjectImage
              key={image.src}
              image={image}
              images={allImages}
              index={index}
              sizes="(min-width: 768px) 48vw, 100vw"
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
