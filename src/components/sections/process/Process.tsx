"use client";

import { gsap, useGsapContext } from "@/lib/gsap";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { site } from "@/content/site";

export function Process() {
  const scopeRef = useGsapContext((scope) => {
    const viewport = scope.querySelector<HTMLElement>(".process-viewport");
    const track = scope.querySelector<HTMLElement>(".process-track");
    if (!viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        viewport.style.overflowX = "hidden";

        const getDistance = () => track.scrollWidth - viewport.clientWidth;

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: () => `+=${getDistance()}`,
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          viewport.style.overflowX = "";
        };
      },
    );
  }, []);

  return (
    <section
      ref={scopeRef}
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 overflow-hidden bg-canvas py-24 md:py-0"
    >
      <div className="flex h-full flex-col justify-center md:h-screen md:py-24">
        <div className="mx-auto mb-14 w-full max-w-editorial px-6 md:mb-16 md:px-10">
          <SectionLabel className="mb-6">{site.process.label}</SectionLabel>
          <h2
            id="process-heading"
            className="font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl"
          >
            {site.process.heading}
          </h2>
        </div>

        <div className="process-viewport overflow-x-auto pb-4">
          <ol className="process-track flex w-max gap-6 px-6 md:gap-10 md:px-10">
            {site.process.steps.map((step, i) => (
              <li
                key={step.n}
                className="flex w-[78vw] shrink-0 flex-col sm:w-[52vw] md:w-[34vw] lg:w-[26vw]"
              >
                <div className="mb-6 flex items-center gap-4">
                  <span className="font-serif text-2xl text-terracotta">
                    {step.n}
                  </span>
                  <span className="h-px flex-1 bg-hairline">
                    <span
                      className="block h-px bg-terracotta"
                      style={{
                        width: `${((i + 1) / site.process.steps.length) * 100}%`,
                      }}
                    />
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-light tracking-tight md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-xs font-sans leading-relaxed text-ink/70">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
