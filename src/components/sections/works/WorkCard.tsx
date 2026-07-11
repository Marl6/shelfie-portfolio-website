"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { MetadataRow } from "@/components/shared/MetadataRow";
import { riseIn, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ProjectMeta } from "@/types/project";

export function WorkCard({
  project,
  index,
}: {
  project: ProjectMeta;
  index: number;
}) {
  const right = project.align === "right";

  return (
    <article className="group">
      <Link
        href={`/projects/${project.slug}`}
        className="block"
        aria-label={`${project.title} — ${project.typology}, ${project.year}`}
      >
        <div
          className={cn(
            "mx-auto flex max-w-editorial flex-col gap-6 px-6 md:px-10",
            right ? "md:items-end" : "md:items-start",
          )}
        >
          <motion.div
            initial={{ clipPath: "inset(8% 0% 8% 0%)", opacity: 0.4 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "w-full overflow-hidden md:w-[82%]",
              right ? "md:ml-auto" : "md:mr-auto",
            )}
          >
            <ParallaxImage
              image={project.heroImage}
              sizes="(max-width: 768px) 100vw, 82vw"
              className="aspect-[16/10] w-full transition-transform duration-700 ease-heavy group-hover:scale-[1.01]"
            />
          </motion.div>

          <motion.div
            variants={riseIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className={cn(
              "flex w-full flex-col gap-4 md:w-[82%]",
              right ? "md:ml-auto md:items-end md:text-right" : "",
            )}
          >
            <div
              className={cn(
                "flex items-baseline gap-4",
                right && "md:flex-row-reverse",
              )}
            >
              <span className="eyebrow text-terracotta">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-4xl font-light leading-none tracking-tight md:text-6xl">
                <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-heavy group-hover:bg-[length:100%_1px]">
                  {project.title}
                </span>
              </h3>
            </div>
            <p
              className={cn(
                "max-w-md font-sans leading-relaxed text-ink/70",
                right && "md:ml-auto",
              )}
            >
              {project.summary}
            </p>
            <MetadataRow
              animate={false}
              className={cn("mt-2", right && "md:justify-end")}
              items={[
                { term: "Year", value: project.year },
                { term: "Location", value: project.location },
                { term: "Typology", value: project.typology },
              ]}
            />
          </motion.div>
        </div>
      </Link>
    </article>
  );
}
