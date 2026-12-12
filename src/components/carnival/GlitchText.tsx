"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface GlitchTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Kokonut UI Glitch-Text-inspired chromatic split + micro-jitter effect
 * tailored for dark carnival editorial chapters.
 */
export function GlitchText({ children, className = "" }: GlitchTextProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={
        hovered && !prefersReduced
          ? {
              x: [0, -2, 2, -1, 1, 0],
              textShadow: [
                "0 0 0 transparent",
                "-2px 0 #FF2E26, 2px 0 #22D3EE",
                "2px 0 #FF2E26, -2px 0 #22D3EE",
                "-1px 0 #FF2E26, 1px 0 #22D3EE",
                "0 0 0 transparent",
              ],
            }
          : { x: 0, textShadow: "0 0 0 transparent" }
      }
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}
