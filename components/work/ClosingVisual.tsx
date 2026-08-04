import { ProjectImage } from "./ProjectImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project, ProjectImage as ProjectImageType } from "@/lib/types";

export function ClosingVisual({
  project,
  allImages,
}: {
  project: Project;
  allImages: ProjectImageType[];
}) {
  const image = project.closingImage;
  if (!image) return null;
  const index = allImages.indexOf(image);

  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16">
      <RevealOnScroll>
        <ProjectImage image={image} images={allImages} index={index} sizes="100vw" />
      </RevealOnScroll>
    </section>
  );
}
