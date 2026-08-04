import Image from "next/image";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { logoCollection } from "@/lib/galleries";

export function LogoCollection() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16">
      <RevealOnScroll>
        <p className="mb-14 text-caption tracking-[0.14em] uppercase text-ink-muted">
          Logo Collection
        </p>
      </RevealOnScroll>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
        {logoCollection.map((logo, i) => (
          <RevealOnScroll key={logo.src} delay={Math.min(i, 3) * 0.05}>
            <div
              className="relative w-full overflow-hidden rounded-image bg-bg-alt"
              style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                quality={95}
                className="object-cover"
              />
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
