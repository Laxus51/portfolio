import { FullWidthLayout } from "./layouts/FullWidthLayout";
import { SplitLayout } from "./layouts/SplitLayout";
import { GalleryLayout } from "./layouts/GalleryLayout";
import { DetailLayout } from "./layouts/DetailLayout";
import type { ProjectImage, ProjectSection, SectionType } from "@/lib/types";

const renderers: Record<
  SectionType,
  (props: { section: ProjectSection; allImages: ProjectImage[] }) => React.JSX.Element
> = {
  full: FullWidthLayout,
  split: SplitLayout,
  grid: GalleryLayout,
  detail: DetailLayout,
};

export function SectionRenderer({
  section,
  allImages,
}: {
  section: ProjectSection;
  allImages: ProjectImage[];
}) {
  const Renderer = renderers[section.type];
  return <Renderer section={section} allImages={allImages} />;
}
