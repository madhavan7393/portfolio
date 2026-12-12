"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface TextRollProps {
  children: string;
  className?: string;
  /** Trigger roll on parent group hover (`group-hover`) rather than direct hover */
  groupHover?: boolean;
}

export function TextRoll({
  children,
  className,
  groupHover = true,
}: TextRollProps) {
  const prefersReduced = useReducedMotion();
  const letters = Array.from(children);

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span
      className={cn(
        "relative inline-flex overflow-hidden leading-[1.15]",
        !groupHover && "group/roll",
        className
      )}
    >
      <span className="sr-only">{children}</span>
      {letters.map((char, idx) => {
        const displayChar = char === " " ? "\u00A0" : char;
        const delayMs = idx * 22;
        return (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-block overflow-hidden"
          >
            <span
              className={cn(
                "inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                groupHover
                  ? "group-hover:-translate-y-full"
                  : "group-hover/roll:-translate-y-full"
              )}
              style={{ transitionDelay: `${delayMs}ms` }}
            >
              {displayChar}
            </span>
            <span
              className={cn(
                "absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                groupHover
                  ? "group-hover:translate-y-0"
                  : "group-hover/roll:translate-y-0"
              )}
              style={{ transitionDelay: `${delayMs}ms` }}
            >
              {displayChar}
            </span>
          </span>
        );
      })}
      {/* Keep motion imported for consistent hydration/tree */}
      <motion.span className="hidden" aria-hidden="true" />
    </span>
  );
}
