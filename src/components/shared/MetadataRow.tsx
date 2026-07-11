"use client";

import { motion } from "framer-motion";
import { staggerParent, riseIn, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Item = { term: string; value: string | number };

export function MetadataRow({
  items,
  className,
  animate = true,
}: {
  items: Item[];
  className?: string;
  animate?: boolean;
}) {
  const motionProps = animate
    ? {
        variants: staggerParent,
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: viewportOnce,
      }
    : {};

  return (
    <motion.dl
      {...motionProps}
      className={cn("flex flex-wrap gap-x-10 gap-y-4", className)}
    >
      {items.map((item) => (
        <motion.div
          key={item.term}
          variants={animate ? riseIn : undefined}
          className="flex flex-col gap-1"
        >
          <dt className="eyebrow text-muted">{item.term}</dt>
          <dd className="font-sans text-sm text-ink">{item.value}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}
