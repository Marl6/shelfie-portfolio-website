"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  motion,
} from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

export function AnimatedCounter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2000, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toString());

  useEffect(() => {
    if (reduced) return;
    if (inView) mv.set(value);
  }, [inView, value, reduced, mv]);

  return (
    <span ref={ref} className={className}>
      {reduced ? value : <motion.span>{display}</motion.span>}
      {suffix}
    </span>
  );
}
