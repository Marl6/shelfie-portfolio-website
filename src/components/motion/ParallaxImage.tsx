"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { blurDataURL } from "@/lib/blur";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/utils";
import type { ImageRef } from "@/types/project";

export function ParallaxImage({
  image,
  className,
  sizes = "100vw",
  priority = false,
  amount = 12,
}: {
  image: ImageRef;
  className?: string;
  sizes?: string;
  priority?: boolean;
  amount?: number;
}) {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : [`-${amount}%`, `${amount}%`],
  );

  const overscale = reduced ? 1 : 1 + (amount * 2) / 100;

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={{ y, scale: overscale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={blurDataURL()}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
