"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type LenisApi = {
  scrollToHash: (hash: string, targetPathname: string) => void;
};

const LenisContext = createContext<LenisApi | null>(null);

export function useLenisScroll() {
  return useContext(LenisContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionSafe();
  const lenisRef = useRef<Lenis | null>(null);
  const pendingHashRef = useRef<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollToTarget = (el: HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  const scrollToHash: LenisApi["scrollToHash"] = (hash, targetPathname) => {
    const id = hash.replace(/^#/, "");
    const el = targetPathname === pathname ? document.getElementById(id) : null;
    if (el) {
      pendingHashRef.current = null;
      scrollToTarget(el);
    } else {
      pendingHashRef.current = id;
    }
  };

  useEffect(() => {
    if (!pendingHashRef.current) return;
    const id = pendingHashRef.current;
    let raf: number;
    let stableFrames = 0;
    let lastHeight = -1;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (!el) {
        raf = requestAnimationFrame(tryScroll);
        return;
      }

      const height = document.documentElement.scrollHeight;
      stableFrames = height === lastHeight ? stableFrames + 1 : 0;
      lastHeight = height;

      if (stableFrames < 6) {
        raf = requestAnimationFrame(tryScroll);
        return;
      }

      pendingHashRef.current = null;
      lenisRef.current?.resize();
      scrollToTarget(el);
    };
    raf = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <LenisContext.Provider value={{ scrollToHash }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
