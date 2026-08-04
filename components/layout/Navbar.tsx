"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] transition-colors duration-200 ease-out ${
        scrolled
          ? "border-b border-border-light bg-bg-primary/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
        <Link
          href="/"
          className="font-display text-body-lg font-medium text-ink"
        >
          Muhammad Danyal
        </Link>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-small text-ink-secondary transition-colors duration-150 hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="rounded-button bg-ink px-5 py-2.5 text-small font-medium text-bg-primary transition-colors duration-150 hover:bg-ink/85 md:hidden"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
