import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { resume } from "@/lib/resume";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16"
    >
      <SectionHeader label="About" heading="A little about my process" />

      <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <RevealOnScroll className="lg:col-span-7">
          <div className="max-w-[60ch] space-y-6 text-body text-ink-secondary">
            <p>
              I work mostly in brand identity, logo design, and print —
              building marks and systems that hold up across stationery,
              packaging, and everyday applications. Most projects start with
              a wordmark or a monogram and work outward from there: a color
              palette, a handful of mockups, and enough restraint to let the
              identity carry itself.
            </p>
            <p>
              Outside of identity work, I spend time on poster design and
              photo compositing — mainly as a way to practice typography and
              lighting at a different scale.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.05} className="lg:col-span-5">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div>
              <p className="mb-4 text-caption tracking-[0.1em] uppercase text-ink-muted">
                Focus
              </p>
              <ul className="space-y-2 text-small text-ink-secondary">
                {resume.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-caption tracking-[0.1em] uppercase text-ink-muted">
                Software
              </p>
              <ul className="space-y-2 text-small text-ink-secondary">
                {resume.software.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
