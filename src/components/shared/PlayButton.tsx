"use client";

import { cn } from "@/lib/utils";

export function PlayButton({
  onClick,
  className,
  label = "Watch showreel",
}: {
  onClick: () => void;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full border border-current/30 bg-black/10 px-5 py-3 backdrop-blur-sm transition-colors duration-500 ease-heavy hover:bg-black/25",
        className,
      )}
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-canvas text-ink transition-transform duration-500 ease-heavy group-hover:scale-110">
        <svg
          width="10"
          height="12"
          viewBox="0 0 10 12"
          fill="currentColor"
          aria-hidden
        >
          <path d="M0 0l10 6-10 6z" />
        </svg>
      </span>
      <span className="eyebrow text-current">{label}</span>
    </button>
  );
}
