"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CARNIVAL_PAINTINGS,
  type CarnivalPainting,
} from "@/data/carnival-paintings";
import { InfiniteGridVariant } from "./gallery-variants/RegistryVariants";

export function CarnivalPaintingsGallery() {
  const [selected, setSelected] = useState<CarnivalPainting | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") {
        const nextIdx = selected.index % CARNIVAL_PAINTINGS.length;
        setSelected(CARNIVAL_PAINTINGS[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const prevIdx =
          (selected.index - 2 + CARNIVAL_PAINTINGS.length) %
          CARNIVAL_PAINTINGS.length;
        setSelected(CARNIVAL_PAINTINGS[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="paintings-gallery"
      aria-labelledby="paintings-gallery-heading"
      className="relative z-10 h-[100dvh] w-full overflow-hidden"
    >
      {/* Floating Top Header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center bg-gradient-to-b from-black/85 via-black/45 to-transparent px-4 pt-6 pb-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-red-500/85">
          Exhibition Hall
        </p>
        <h2
          id="paintings-gallery-heading"
          className="mt-1 font-serif text-2xl tracking-tight text-zinc-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-3xl"
        >
          Hand Paintings
        </h2>
      </div>

      {/* Full-Viewport Infinite Grid */}
      <div className="h-full w-full">
        <InfiniteGridVariant
          paintings={CARNIVAL_PAINTINGS}
          onSelect={(p) => setSelected(p)}
        />
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-4xl flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute -top-11 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-zinc-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[78vh] w-auto rounded-lg border border-white/15 object-contain shadow-2xl"
              />

              <div className="mt-4 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (selected.index - 2 + CARNIVAL_PAINTINGS.length) %
                      CARNIVAL_PAINTINGS.length;
                    setSelected(CARNIVAL_PAINTINGS[prevIdx]);
                  }}
                  aria-label="Previous painting"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-zinc-200 hover:border-red-500/60"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="text-center">
                  <p className="font-mono text-xs tracking-[0.2em] text-red-400">
                    {selected.plate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = selected.index % CARNIVAL_PAINTINGS.length;
                    setSelected(CARNIVAL_PAINTINGS[nextIdx]);
                  }}
                  aria-label="Next painting"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-zinc-200 hover:border-red-500/60"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
