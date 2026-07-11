import { SectionLabel } from "@/components/shared/SectionLabel";
import { RevealText } from "@/components/motion/RevealText";
import { WorkCard } from "./WorkCard";
import type { ProjectMeta } from "@/types/project";

export function SelectedWorks({ projects }: { projects: ProjectMeta[] }) {
  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="scroll-mt-24 py-24 md:py-40"
    >
      <div className="mx-auto mb-16 max-w-editorial px-6 md:mb-28 md:px-10">
        <SectionLabel className="mb-8">Selected Works</SectionLabel>
        <RevealText
          as="h2"
          lines={["A small number of", "buildings, made slowly."]}
          className="font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl"
        />
        <p className="sr-only" id="works-heading">
          Selected works
        </p>
      </div>

      <div className="flex flex-col gap-28 md:gap-44">
        {projects.map((project, i) => (
          <WorkCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
