import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/lib/types";

export function ProjectOverview({ project }: { project: Project }) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-block md:px-10 lg:px-16">
      <RevealOnScroll>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {project.role && (
            <div className="lg:col-span-3">
              <p className="text-caption tracking-[0.1em] uppercase text-ink-muted">
                Role
              </p>
              <p className="mt-2 text-small text-ink-secondary">
                {project.role}
              </p>
            </div>
          )}
          <p
            className={`max-w-[65ch] text-body-lg text-ink-secondary ${
              project.role ? "lg:col-span-9" : "lg:col-span-12"
            }`}
          >
            {project.overview}
          </p>
        </div>
      </RevealOnScroll>
    </section>
  );
}
