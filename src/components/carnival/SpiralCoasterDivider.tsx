"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { HorrorCharacterSwap } from "@/components/carnival/HorrorCharacterSwap";

/**
 * Scroll-driven spiral coaster track flanked by enlarged opaque cutouts of the Grinning Barker (character2)
 * and Sideshow Siren (character5) standing flush on the bottom stage edge right above The Six Booths.
 */
export function SpiralCoasterDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.25"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const rotate = useTransform(smooth, [0, 1], [-18, 28]);

  const spiralPath =
    "M 140 140 C 140 130, 152 130, 152 140 C 152 156, 128 156, 128 138 C 128 114, 166 114, 166 142 C 166 174, 112 174, 112 136 C 112 96, 184 96, 184 144 C 184 196, 92 196, 92 134 C 92 74, 206 74, 206 146 C 206 220, 70 220, 70 132 C 70 50, 232 50, 232 148 C 232 246, 46 246, 46 130 C 46 24, 260 24, 260 150";

  return (
    <div
      ref={ref}
      className="relative w-full overflow-x-clip bg-transparent pt-8 pb-0 flex items-end justify-center select-none"
    >
      <div className="relative w-full max-w-6xl px-6 flex items-end justify-between gap-6">
        {/* Character 2: Grinning Barker Swaps to Cold Scowl on Hover (1.5x scale) */}
        <HorrorCharacterSwap
          baseSrc="/assets/carnival/character2.webp"
          hoverSrc="/assets/carnival/characterhover2.webp"
          origin="bottom-left"
          soundType="laugh"
          className="hidden md:block w-44 lg:w-56 xl:w-64 shrink-0 self-end z-20"
        />

        {/* Center Spiral Coaster Motif */}
        <div aria-hidden="true" className="flex-1 flex items-center gap-6 self-center py-10">
          <div
            className="h-px flex-1"
            style={{
              background: "linear-gradient(90deg, transparent, var(--c-border), var(--c-accent))",
            }}
          />

          <motion.div
            style={prefersReduced ? undefined : { rotate }}
            className="relative h-24 w-24 sm:h-32 sm:w-32 shrink-0"
          >
            <svg viewBox="0 0 280 280" fill="none" className="h-full w-full overflow-visible">
              <path
                d={spiralPath}
                stroke="#2C1B1A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <motion.path
                d={spiralPath}
                stroke="var(--c-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={prefersReduced ? undefined : { pathLength: smooth }}
              />
              <circle cx="140" cy="140" r="3.5" fill="var(--c-accent)" />
            </svg>
          </motion.div>

          <div
            className="h-px flex-1"
            style={{
              background: "linear-gradient(270deg, transparent, var(--c-border), var(--c-accent))",
            }}
          />
        </div>

        {/* Character 5: Sideshow Siren Lunges Screaming on Hover (1.5x scale) */}
        <HorrorCharacterSwap
          baseSrc="/assets/carnival/character5.webp"
          hoverSrc="/assets/carnival/characterhover5.webp"
          origin="bottom-right"
          soundType="violin"
          className="hidden md:block w-48 lg:w-60 xl:w-72 shrink-0 self-end z-20"
        />
      </div>
    </div>
  );
}
