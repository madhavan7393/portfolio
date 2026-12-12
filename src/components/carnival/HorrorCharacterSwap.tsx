"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface HorrorCharacterSwapProps {
  baseSrc: string;
  hoverSrc: string;
  alt?: string;
  className?: string;
  forcedHover?: boolean;
  /** Disables mouse hover triggers so swaps only happen via `forcedHover`. */
  disableHover?: boolean;
  priority?: boolean;
  /** Transform anchor used when enlarging 1.5x on hover so standing figures grow upward cleanly. */
  origin?: "bottom" | "bottom-left" | "bottom-right" | "center";
}

const ORIGIN_MAP: Record<NonNullable<HorrorCharacterSwapProps["origin"]>, string> = {
  bottom: "bottom center",
  "bottom-left": "bottom left",
  "bottom-right": "bottom right",
  center: "center center",
};

/**
 * Interactive horror character figure that preloads its alternate expression
 * (`characterhover*`), snapping cleanly to the angry portrait at 1.5x scale
 * with a quick 160ms horizontal + skewX glitch flicker.
 */
export function HorrorCharacterSwap({
  baseSrc,
  hoverSrc,
  alt = "",
  className = "",
  forcedHover = false,
  disableHover = false,
  priority = false,
  origin = "bottom",
}: HorrorCharacterSwapProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const active = (!disableHover && hovered) || forcedHover;

  return (
    <motion.div
      onMouseEnter={disableHover ? undefined : () => setHovered(true)}
      onMouseLeave={disableHover ? undefined : () => setHovered(false)}
      style={{ transformOrigin: ORIGIN_MAP[origin] }}
      animate={
        active && !prefersReduced
          ? { scale: 1.5, y: -4, x: [0, -6, 5, 0], skewX: [0, -8, 6, 0] }
          : { scale: 1, y: 0, x: 0, skewX: 0 }
      }
      transition={
        prefersReduced
          ? { duration: 0 }
          : active
            ? { duration: 0.16, ease: "linear" }
            : { duration: 0.2, ease: "easeOut" }
      }
      className={`relative select-none ${disableHover ? "cursor-default" : "cursor-pointer"} ${
        active ? "z-40" : ""
      } ${className}`}
    >
      {/* Pre-rendered Base & Hover Layers Prevent Any Flash When Swapping */}
      <img
        src={baseSrc}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`w-full h-auto object-contain transition-opacity duration-100 ${
          active ? "opacity-0" : "opacity-100"
        } drop-shadow-[0_22px_38px_rgba(0,0,0,0.96)]`}
      />

      <img
        src={hoverSrc}
        alt=""
        aria-hidden="true"
        loading={priority ? "eager" : "lazy"}
        className={`pointer-events-none absolute inset-0 w-full h-full object-contain transition-opacity duration-100 ${
          active ? "opacity-100" : "opacity-0"
        } drop-shadow-[0_0_26px_rgba(255,46,38,0.48)]`}
      />
    </motion.div>
  );
}
