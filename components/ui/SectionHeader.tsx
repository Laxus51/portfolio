import { RevealOnScroll } from "./RevealOnScroll";

export function SectionHeader({
  label,
  heading,
  description,
  align = "left",
}: {
  label?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <RevealOnScroll
      className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}
    >
      {label && (
        <p className="mb-4 text-caption tracking-[0.14em] uppercase text-ink-muted">
          {label}
        </p>
      )}
      <h2 className="font-display text-h2 font-medium text-ink text-balance">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 max-w-[45ch] text-body text-ink-secondary">
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
