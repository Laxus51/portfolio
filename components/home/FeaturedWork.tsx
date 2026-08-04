import { CuratedGrid } from "@/components/ui/CuratedGrid";
import { getFeaturedProjects } from "@/lib/projects";

export function FeaturedWork() {
  const featured = getFeaturedProjects();

  return (
    <section id="work" className="mx-auto max-w-[1440px] px-6 pt-8 md:px-10 lg:px-16">
      <p className="mb-16 text-caption tracking-[0.14em] uppercase text-ink-muted">
        Featured Work
      </p>
      <CuratedGrid items={featured} gap="gap-x-8 gap-y-24" />
    </section>
  );
}
