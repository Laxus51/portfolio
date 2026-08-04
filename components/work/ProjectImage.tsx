"use client";

import Image from "next/image";
import type { ProjectImage as ProjectImageType } from "@/lib/types";
import { useImageViewer } from "@/components/viewer/ImageViewerContext";

export function ProjectImage({
  image,
  images,
  index,
  sizes = "100vw",
  priority = false,
}: {
  image: ProjectImageType;
  images: ProjectImageType[];
  index: number;
  sizes?: string;
  priority?: boolean;
}) {
  const { open } = useImageViewer();

  return (
    <button
      type="button"
      onClick={() => open(images, Math.max(index, 0))}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-image bg-bg-alt focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4"
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
      aria-label={`View larger: ${image.alt}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={95}
        className="object-cover transition-transform duration-[250ms] ease-out group-hover:scale-[1.015]"
      />
    </button>
  );
}
