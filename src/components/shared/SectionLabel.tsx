"use client";

import { motion } from "framer-motion";
import { riseIn, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={riseIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn("flex items-center gap-4", className)}
    >
      <span className="h-px w-8 bg-terracotta" />
      <span className="eyebrow text-terracotta">{children}</span>
    </motion.div>
  );
}
