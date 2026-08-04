import Image from "next/image";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { printEventDesign } from "@/lib/galleries";

export function PrintEventDesign() {
  const spread = printEventDesign[0];

  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16">
      <RevealOnScroll>
        <p className="mb-14 text-caption tracking-[0.14em] uppercase text-ink-muted">
          Print &amp; Event Design
        </p>
      </RevealOnScroll>
      <RevealOnScroll>
        <div
          className="relative w-full overflow-hidden rounded-image bg-bg-alt"
          style={{ aspectRatio: `${spread.width} / ${spread.height}` }}
        >
          <Image
            src={spread.src}
            alt={spread.alt}
            fill
            sizes="90vw"
            quality={95}
            className="object-cover"
          />
        </div>
      </RevealOnScroll>
    </section>
  );
}
