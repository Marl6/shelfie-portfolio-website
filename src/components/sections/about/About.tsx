"use client";

import { motion } from "framer-motion";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { RevealText } from "@/components/motion/RevealText";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { riseIn, staggerParent, viewportOnce } from "@/lib/motion";
import { site } from "@/content/site";

export function About() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="scroll-mt-24 py-24 md:py-40"
    >
      <div className="mx-auto grid max-w-editorial grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-5">
          <ParallaxImage
            image={site.about.portrait}
            sizes="(max-width: 768px) 100vw, 42vw"
            className="aspect-[4/5] w-full"
            amount={10}
          />
        </div>

        <div className="flex flex-col justify-center md:col-span-7">
          <SectionLabel className="mb-8">The Studio</SectionLabel>
          <RevealText
            as="h2"
            lines={[site.about.lead]}
            id="studio-heading"
            className="font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl"
          />

          <div className="mt-8 flex max-w-xl flex-col gap-5">
            {site.about.body.map((p) => (
              <motion.p
                key={p.slice(0, 24)}
                variants={riseIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-sans text-lg leading-relaxed text-ink/70"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.dl
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-hairline pt-10"
          >
            {site.about.stats.map((stat) => (
              <motion.div key={stat.label} variants={riseIn}>
                <dd className="font-serif text-5xl font-light tracking-tight md:text-6xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="eyebrow mt-3 text-muted">{stat.label}</dt>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
