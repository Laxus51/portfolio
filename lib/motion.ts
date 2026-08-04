import type { Variants } from "framer-motion";

export const easeEditorial = [0, 0, 0.2, 1] as const;

/** Scroll-reveal: gentle opacity + translateY, once only. Per interaction-motion.md. */
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeEditorial },
  },
};

export const revealUpSmall: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: easeEditorial },
  },
};

/** Hero-only entrance. */
export const heroEnter: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeEditorial },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: easeEditorial } },
};

export const durations = {
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
};
