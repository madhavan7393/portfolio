"use client";

import React, { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

/**
 * Animates a metric string (e.g. "30,000+", "₹77L+/mo", "2,141", "15×")
 * by counting up its leading/primary number when mounted, while preserving
 * prefixes, commas, and suffixes. Non-numeric labels smoothly slide-reveal.
 */
export function AnimatedMetric({ value, className }: AnimatedMetricProps) {
  const prefersReduced = useReducedMotion();
  const match = value.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  const hasCountableNumber = Boolean(match && !value.includes("–") && !value.includes("-"));

  const prefix = match?.[1] ?? "";
  const rawDigits = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const hadCommas = rawDigits.includes(",");
  const targetNum = parseInt(rawDigits.replace(/,/g, ""), 10);

  const [displayNum, setDisplayNum] = useState<number>(() =>
    prefersReduced || !hasCountableNumber ? targetNum : 0
  );

  useEffect(() => {
    if (prefersReduced || !hasCountableNumber || Number.isNaN(targetNum)) {
      return;
    }

    const controls = animate(0, targetNum, {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayNum(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, targetNum, hasCountableNumber, prefersReduced]);

  if (prefersReduced) {
    return <span className={className}>{value}</span>;
  }

  if (!hasCountableNumber || Number.isNaN(targetNum)) {
    return (
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {value}
      </motion.span>
    );
  }

  const formatted = hadCommas ? displayNum.toLocaleString("en-IN") : String(displayNum);

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
