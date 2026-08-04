import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { resume } from "@/lib/resume";

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-6 pt-section pb-section md:px-10 lg:px-16"
    >
      <RevealOnScroll>
        <p className="mb-6 text-caption tracking-[0.14em] uppercase text-ink-muted">
          Contact
        </p>
        <h2 className="font-display text-h1 font-medium text-ink text-balance max-w-2xl">
          For freelance inquiries and collaboration, reach out directly.
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button href={`mailto:${resume.email}`}>{resume.email}</Button>
          <Button href={`tel:${resume.phone.replace(/\s/g, "")}`} variant="secondary">
            {resume.phone}
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  );
}
