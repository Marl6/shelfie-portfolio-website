"use client";

import { useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeHeavy } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { site } from "@/content/site";

const SESSION_KEY = "em_preloaded";

function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden>
      {/* left loop */}
      <path
        d="M60 45C48 20 12 18 8 40c-4 22 34 30 52 5Z"
        stroke="#FF69B4"
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="#FFC1DE"
      />
      {/* right loop */}
      <path
        d="M60 45C72 20 108 18 112 40c4 22-34 30-52 5Z"
        stroke="#FF69B4"
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="#FFC1DE"
      />
      {/* left tail */}
      <path
        d="M60 48C50 62 42 74 34 86"
        stroke="#FF69B4"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* right tail */}
      <path
        d="M60 48C70 62 78 74 86 86"
        stroke="#FF69B4"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* center knot */}
      <ellipse cx="60" cy="45" rx="9" ry="12" fill="#FF8AC4" stroke="#FF69B4" strokeWidth="3.5" />
    </svg>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 90" fill="none" className={className} aria-hidden>
      <path
        d="M50 82C50 82 8 56 8 30C8 16 19 6 32 6C40 6 47 10 50 18C53 10 60 6 68 6C81 6 92 16 92 30C92 56 50 82 50 82Z"
        stroke="#FF69B4"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="#FFC1DE"
      />
    </svg>
  );
}

export function Preloader() {
  const reduced = useReducedMotionSafe();
  const [active, setActive] = useState(true);

  useLayoutEffect(() => {
    if (reduced || sessionStorage.getItem(SESSION_KEY)) {
      setActive(false);
      return;
    }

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
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-gradient-to-b from-white via-[#FFF0F6] to-[#FFC1DE]"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: easeHeavy }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: easeHeavy }}
          >
            <Bow className="mb-6 w-24 md:w-32" />
          </motion.div>
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: easeHeavy, delay: 0.15 }}
            >
              <Heart className="w-6 md:w-8" />
            </motion.div>
            <div className="overflow-hidden">
              <motion.span
                className="block font-serif text-4xl tracking-tight text-hotpink md:text-6xl"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: easeHeavy, delay: 0.15 }}
              >
                {site.name}
              </motion.span>
            </div>
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: easeHeavy, delay: 0.15 }}
            >
              <Heart className="w-6 md:w-8" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
