import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { resume } from "@/lib/resume";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-hero-top pb-block md:px-10 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-6 text-caption tracking-[0.14em] uppercase text-ink-muted">
            {resume.title}
          </p>
          <h1 className="font-display text-display-l font-medium text-ink text-balance md:text-display-xl">
            {resume.name}
          </h1>
          <p className="mt-8 max-w-[46ch] text-body-lg text-ink-secondary">
            Graphic designer focused on brand identity, print, and digital
            design.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/#work">View Work</Button>
            <Button href={resume.resumeFile} variant="secondary" external>
              Download Resume
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[520/560] w-full max-w-[420px] overflow-hidden rounded-image bg-bg-alt">
            <Image
              src="/portrait.jpg"
              alt={resume.name}
              fill
              priority
              sizes="(min-width: 1024px) 420px, 70vw"
              quality={95}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
