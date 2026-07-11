import type { Variants } from "framer-motion";

export const easeHeavy = [0.16, 1, 0.3, 1] as const;
export const easeHeavyIn = [0.7, 0, 0.84, 0] as const;
export const gsapEaseHeavy = "power3.out";
export const gsapEaseInOut = "power3.inOut";

export const duration = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  reveal: 1.0,
} as const;

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.reveal, ease: easeHeavy },
  },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: duration.slow, ease: easeHeavy },
  },
};

export const viewportOnce = { once: true, amount: 0.3 } as const;
