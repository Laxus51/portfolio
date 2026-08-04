import { CuratedGrid } from "@/components/ui/CuratedGrid";
import { getStandardProjects } from "@/lib/projects";

export function CreativeWork() {
  const standard = getStandardProjects();

  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16">
      <p className="mb-14 text-caption tracking-[0.14em] uppercase text-ink-muted">
        Creative Work
      </p>
      <CuratedGrid items={standard} gap="gap-x-8 gap-y-20" />
    </section>
  );
}
