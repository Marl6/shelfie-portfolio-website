"use client";

import { useState } from "react";
import Image from "next/image";
import { gsap, useGsapContext } from "@/lib/gsap";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { blurDataURL } from "@/lib/blur";
import { PlayButton } from "@/components/shared/PlayButton";
import { ShowreelModal } from "./ShowreelModal";
import { site } from "@/content/site";

export function Hero() {
  const reduced = useReducedMotionSafe();
  const [showreelOpen, setShowreelOpen] = useState(false);

  const scopeRef = useGsapContext(
    (scope) => {
      if (reduced) return;

      const frame = scope.querySelector<HTMLElement>(".hero-frame");
      const img = scope.querySelector<HTMLElement>(".hero-img");
      const overlay = scope.querySelector<HTMLElement>(".hero-overlay");
      if (!frame || !img || !overlay) return;

      const state = { p: 0 };

      const apply = () => {
        const p = state.p;
        const x = 16 * (1 - p);
        const top = 9 * (1 - p);
        const bottom = 12 * (1 - p);
        const radius = 22 * (1 - p);
        frame.style.clipPath = `inset(${top}% ${x}% ${bottom}% ${x}% round ${radius}px)`;
        img.style.transform = `scale(${1.2 - 0.2 * p})`;
        overlay.style.transform = `translateY(${-32 * p}%)`;
        overlay.style.opacity = String(1 - Math.min(1, p * 1.5));
      };

      apply();

      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    },
    [reduced],
  );

  return (
    <>
      <section
        ref={scopeRef}
        aria-labelledby="hero-heading"
        className={reduced ? "relative h-screen" : "relative h-screen md:h-[250vh]"}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            className="hero-frame absolute inset-0"
            style={
              reduced
                ? undefined
                : { clipPath: "inset(9% 16% 12% 16% round 22px)" }
            }
          >
            <div className="hero-img relative h-full w-full will-change-transform">
              <Image
                src={site.hero.image.src}
                alt={site.hero.image.alt}
                fill
                priority
                sizes="100vw"
                placeholder="blur"
                blurDataURL={blurDataURL()}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-ink/20" />
            </div>
          </div>

          <div className="hero-overlay absolute inset-0 flex flex-col justify-end will-change-transform">
            <div className="mx-auto w-full max-w-editorial px-6 pb-16 md:px-10 md:pb-24">
              <p className="eyebrow mb-5 text-canvas/80">
                {site.role} — {site.base}
              </p>
              <h1
                id="hero-heading"
                className="font-serif text-[15vw] font-light leading-[0.92] tracking-tight text-canvas md:text-[10vw]"
              >
                {site.name}
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <PlayButton
                  onClick={() => setShowreelOpen(true)}
                  className="text-canvas"
                />
                <p className="max-w-sm font-sans text-sm leading-relaxed text-canvas/75">
                  {site.tagline}
                </p>
              </div>
            </div>
          </div>

          {!reduced && (
            <span className="eyebrow absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-canvas/70 md:block">
              Scroll
            </span>
          )}
        </div>
      </section>

      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </>
  );
}
