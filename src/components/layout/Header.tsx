"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { AnimatedUnderlineLink } from "@/components/motion/AnimatedUnderlineLink";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const { scrollY } = useScroll();
  const [engaged, setEngaged] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setEngaged(y > 80);
  });

  useEffect(() => {
    setEngaged(window.scrollY > 80);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "progressive-blur pointer-events-none absolute inset-x-0 top-0 h-24 transition-opacity duration-700 ease-heavy",
          engaged ? "opacity-100" : "opacity-0",
        )}
        aria-hidden
      />
      <nav className="relative mx-auto flex max-w-editorial items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className="font-serif tracking-tight transition-all duration-500 ease-heavy"
          style={{ fontSize: engaged ? "1.15rem" : "1.35rem" }}
        >
          {site.name}
        </Link>

        <motion.ul className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <li key={item.href} className="eyebrow text-ink">
              <AnimatedUnderlineLink href={item.href}>
                {item.label}
              </AnimatedUnderlineLink>
            </li>
          ))}
        </motion.ul>

        <AnimatedUnderlineLink
          href="/#contact"
          className="eyebrow text-ink md:hidden"
        >
          Menu
        </AnimatedUnderlineLink>
      </nav>
    </header>
  );
}
