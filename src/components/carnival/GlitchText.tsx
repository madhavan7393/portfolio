"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface GlitchTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  repeatDelay?: number;
}

/**
 * Kokonut UI Glitch-Text-inspired chromatic split + micro-jitter effect
 * tailored for dark carnival editorial chapters.
 */
export function GlitchText({
  children,
  className = "",
  delay = 0,
  repeatDelay = 3.2,
}: GlitchTextProps) {
  const prefersReduced = useReducedMotion();
  const [hoverPulse, setHoverPulse] = useState(0);

  return (
    <motion.span
      key={hoverPulse}
      onMouseEnter={() => {
        if (!prefersReduced) setHoverPulse((n) => n + 1);
      }}
      animate={
        prefersReduced
          ? undefined
          : {
              x: [0, -2, 2, -1, 1, 0],
              textShadow: [
                "0 0 0 transparent",
                "-2px 0 #FF2E26, 2px 0 #22D3EE",
                "2px 0 #FF2E26, -2px 0 #22D3EE",
                "-1px 0 #FF2E26, 1px 0 #22D3EE",
                "0 0 0 transparent",
              ],
            }
      }
      transition={{
        duration: 0.38,
        delay: hoverPulse > 0 ? 0 : delay,
        repeat: Infinity,
        repeatDelay,
        ease: "easeInOut",
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}
