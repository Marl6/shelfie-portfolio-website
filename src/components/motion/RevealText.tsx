"use client";

import { motion } from "framer-motion";
import { staggerParent, lineReveal, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function RevealText({
  lines,
  as: Tag = "p",
  className,
  lineClassName,
  id,
}: {
  lines: string[];
  as?: "p" | "h2" | "h3" | "div";
  className?: string;
  lineClassName?: string;
  id?: string;
}) {
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      id={id}
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={className}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            variants={lineReveal}
            className={cn("block", lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
