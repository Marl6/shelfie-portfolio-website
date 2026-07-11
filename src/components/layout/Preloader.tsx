"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeHeavy } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { site } from "@/content/site";

const SESSION_KEY = "em_preloaded";

export function Preloader() {
  const reduced = useReducedMotionSafe();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    setActive(true);
    document.body.style.overflow = "hidden";

    const done = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setActive(false);
      document.body.style.overflow = "";
    }, 1900);

    return () => {
      clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink text-canvas"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: easeHeavy }}
        >
          <div className="overflow-hidden">
            <motion.span
              className="block font-serif text-2xl tracking-tight md:text-4xl"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, ease: easeHeavy, delay: 0.15 }}
            >
              {site.name}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
