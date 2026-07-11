import Link from "next/link";
import type { ProjectMeta } from "@/types/project";

export function ProjectNav({
  prev,
  next,
}: {
  prev: ProjectMeta;
  next: ProjectMeta;
}) {
  return (
    <nav
      aria-label="More projects"
      className="mx-auto grid max-w-editorial grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline sm:grid-cols-2"
    >
      <Link
        href={`/projects/${prev.slug}`}
        className="group flex flex-col gap-2 bg-canvas p-8 transition-colors duration-500 ease-heavy hover:bg-ink hover:text-canvas md:p-10"
      >
        <span className="eyebrow text-muted group-hover:text-canvas/70">
          ← Previous
        </span>
        <span className="font-serif text-2xl font-light md:text-3xl">
          {prev.title}
        </span>
      </Link>
      <Link
        href={`/projects/${next.slug}`}
        className="group flex flex-col items-end gap-2 bg-canvas p-8 text-right transition-colors duration-500 ease-heavy hover:bg-ink hover:text-canvas md:p-10"
      >
        <span className="eyebrow text-muted group-hover:text-canvas/70">
          Next →
        </span>
        <span className="font-serif text-2xl font-light md:text-3xl">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}
