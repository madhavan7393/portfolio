"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Skiper19-inspired scroll-driven SVG stroke divider:
 * draws an Egyptian Nile-wave / stylus line across the divider as the user scrolls.
 */
export function ScrollSvgDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.35"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className="max-w-5xl mx-auto px-5 sm:px-8 py-6 flex items-center gap-4 select-none"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#D9CEB8]" />

      <div className="w-64 sm:w-80">
        <svg
          viewBox="0 0 360 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
        >
          {/* Faint guide line underneath */}
          <path
            d="M4 22 L34 22 L48 10 L62 34 L76 10 L90 34 L104 10 L118 34 L132 10 L146 34 L160 22 L200 22 L214 10 L228 34 L242 10 L256 34 L270 10 L284 34 L298 10 L312 34 L326 22 L356 22"
            stroke="#D9CEB8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scroll-drawn terracotta/gold ink stroke */}
          <motion.path
            d="M4 22 L34 22 L48 10 L62 34 L76 10 L90 34 L104 10 L118 34 L132 10 L146 34 L160 22 L200 22 L214 10 L228 34 L242 10 L256 34 L270 10 L284 34 L298 10 L312 34 L326 22 L356 22"
            stroke="#9A3F1B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={prefersReduced ? undefined : { pathLength: smoothProgress }}
          />

          {/* Center scarab/sun diamond accent */}
          <motion.circle
            cx="180"
            cy="22"
            r="4"
            fill="#C49A3A"
            style={prefersReduced ? undefined : { scale: smoothProgress }}
          />
        </svg>
      </div>

      <div className="h-px flex-1 bg-[#D9CEB8]" />
    </div>
  );
}
