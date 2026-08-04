import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { resume } from "@/lib/resume";

export function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16"
    >
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeader label="Resume" heading="Experience & education" />
        <RevealOnScroll>
          <Button href={resume.resumeFile} variant="secondary" external>
            Download Resume
          </Button>
        </RevealOnScroll>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RevealOnScroll>
            <p className="mb-8 text-caption tracking-[0.1em] uppercase text-ink-muted">
              Experience
            </p>
          </RevealOnScroll>
          <div className="space-y-12">
            {resume.experience.map((entry) => (
              <RevealOnScroll key={entry.role + entry.organization}>
                <div className="flex flex-col gap-1 border-b border-divider pb-8 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="font-display text-h4 text-ink">
                      {entry.role}
                    </h3>
                    <p className="mt-1 text-small text-ink-secondary">
                      {entry.organization}
                    </p>
                  </div>
                  {entry.dates && (
                    <p className="whitespace-nowrap text-caption text-ink-muted">
                      {entry.dates}
                    </p>
                  )}
                </div>
                <ul className="mt-4 space-y-2">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-small text-ink-secondary"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <RevealOnScroll>
            <p className="mb-8 text-caption tracking-[0.1em] uppercase text-ink-muted">
              Education
            </p>
          </RevealOnScroll>
          <div className="space-y-10">
            {resume.education.map((entry) => (
              <RevealOnScroll key={entry.program}>
                <h3 className="font-display text-h4 text-ink">
                  {entry.program}
                </h3>
                <p className="mt-1 text-small text-ink-secondary">
                  {entry.institution}
                </p>
                <p className="mt-1 text-caption text-ink-muted">
                  {entry.dates}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
