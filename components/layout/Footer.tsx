import Link from "next/link";
import { resume } from "@/lib/resume";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-light">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <p className="text-caption text-ink-muted">
          {resume.name} · &copy; {year}
        </p>
        <nav className="flex gap-6">
          <Link
            href="/#work"
            className="text-caption text-ink-secondary hover:text-ink"
          >
            Work
          </Link>
          <Link
            href="/#about"
            className="text-caption text-ink-secondary hover:text-ink"
          >
            About
          </Link>
          <Link
            href="/#contact"
            className="text-caption text-ink-secondary hover:text-ink"
          >
            Contact
          </Link>
          <a
            href={`mailto:${resume.email}`}
            className="text-caption text-ink-secondary hover:text-ink"
          >
            {resume.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
