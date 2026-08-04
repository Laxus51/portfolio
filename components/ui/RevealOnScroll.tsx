"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { easeEditorial } from "@/lib/motion";

export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: easeEditorial, delay }}
    >
      {children}
    </motion.div>
  );
}
