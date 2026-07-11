"use client";

import { cn } from "@/lib/utils";

export function RollingText({
  text,
  className,
  durationSec = 22,
}: {
  text: string;
  className?: string;
  durationSec?: number;
}) {
  const items = Array.from({ length: 4 });

  return (
    <div
      className={cn("relative flex w-full overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="flex shrink-0 animate-[rolling_var(--dur)_linear_infinite] items-center"
        style={{ ["--dur" as string]: `${durationSec}s` }}
      >
        {items.map((_, i) => (
          <span
            key={i}
            className="whitespace-nowrap pr-12 font-serif text-[13vw] font-light leading-none tracking-tight text-canvas md:text-[9vw]"
          >
            {text}
            <span className="px-8 text-terracotta">—</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes rolling {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
