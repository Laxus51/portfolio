import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center gap-2 rounded-button px-6 py-3 text-small font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2";

const variants = {
  primary: "bg-ink text-bg-primary hover:bg-ink/85",
  secondary:
    "border border-border-medium text-ink hover:border-ink bg-transparent",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
