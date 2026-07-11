"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { easeHeavy } from "@/lib/motion";
import { blurDataURL } from "@/lib/blur";
import { site } from "@/content/site";

export function ShowreelModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="flex h-full w-full items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeHeavy }}
          >
            <motion.figure
              className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-ink"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.6, ease: easeHeavy }}
            >
              <Image
                src={site.showreel.poster}
                alt="Showreel — a sequence of the studio's built work"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                placeholder="blur"
                blurDataURL={blurDataURL()}
                className="object-cover opacity-90"
              />
              <figcaption className="eyebrow absolute bottom-4 left-5 text-canvas/80">
                Showreel — placeholder
              </figcaption>
              <button
                type="button"
                onClick={onClose}
                className="eyebrow absolute right-4 top-4 rounded-full bg-canvas/90 px-4 py-2 text-ink"
              >
                Close
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
