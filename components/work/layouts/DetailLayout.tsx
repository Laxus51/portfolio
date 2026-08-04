import { ProjectImage } from "../ProjectImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type {
  ProjectImage as ProjectImageType,
  ProjectSection,
} from "@/lib/types";

export function DetailLayout({
  section,
  allImages,
}: {
  section: ProjectSection;
  allImages: ProjectImageType[];
}) {
  const image = section.images[0];
  const index = allImages.indexOf(image);

  return (
    <RevealOnScroll className="mx-auto max-w-(--container-reading)">
      <ProjectImage
        image={image}
        images={allImages}
        index={index}
        sizes="(min-width: 768px) 60vw, 100vw"
      />
      {section.caption && (
        <p className="mt-4 text-caption text-ink-muted">{section.caption}</p>
      )}
    </RevealOnScroll>
  );
}
