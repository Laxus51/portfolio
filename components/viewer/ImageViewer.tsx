"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useImageViewer } from "./ImageViewerContext";
import { easeEditorial } from "@/lib/motion";
import type { ProjectImage } from "@/lib/types";

/** Keyed by image.src from the parent — remounting on image change is what
 *  resets zoom, instead of syncing it back with an effect. */
function ViewerSlide({
  image,
  canSwipe,
  onNext,
  onPrev,
}: {
  image: ProjectImage;
  canSwipe: boolean;
  onNext: () => void;
  onPrev: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (zoomed || !canSwipe) return;
    const threshold = 80;
    if (info.offset.x < -threshold || info.velocity.x < -500) onNext();
    else if (info.offset.x > threshold || info.velocity.x > 500) onPrev();
  }

  return (
    <motion.div
      className="relative flex h-full w-full items-center justify-center px-6 py-20 md:px-20"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: easeEditorial }}
      onClick={(e) => e.stopPropagation()}
      drag={zoomed ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
    >
      <motion.div
        className={`relative h-full w-full ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
        onDoubleClick={() => setZoomed((z) => !z)}
        animate={{ scale: zoomed ? 1.8 : 1 }}
        drag={zoomed}
        dragConstraints={{ left: -320, right: 320, top: -320, bottom: 320 }}
        transition={{ duration: 0.3, ease: easeEditorial }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="90vw"
          quality={100}
          className="object-contain"
          priority
        />
      </motion.div>
    </motion.div>
  );
}

export function ImageViewer() {
  const { images, index, isOpen, close, next, prev } = useImageViewer();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, next, prev]);

  if (images.length === 0) return null;
  const image = images[index];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: easeEditorial }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Close"
            className="absolute right-6 top-6 z-10 rounded-full p-2 text-bg-primary/80 transition-colors duration-150 hover:text-bg-primary"
          >
            <X size={28} strokeWidth={1.5} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-bg-primary/70 transition-colors duration-150 hover:text-bg-primary md:left-8"
              >
                <ChevronLeft size={32} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-bg-primary/70 transition-colors duration-150 hover:text-bg-primary md:right-8"
              >
                <ChevronRight size={32} strokeWidth={1.5} />
              </button>
            </>
          )}

          <ViewerSlide
            key={image.src}
            image={image}
            canSwipe={images.length > 1}
            onNext={next}
            onPrev={prev}
          />

          {image.caption && (
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 text-center text-caption text-bg-primary/70">
              {image.caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
