"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

interface TextBoxRevealProps {
  paragraphs: string[];
  className?: string;
  paragraphClassName?: string;
}

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const [start, end] = range;
  const mid = start + (end - start) * 0.55;

  const textOpacity = useTransform(progress, [start, end], [0.22, 1]);
  const boxOpacity = useTransform(progress, [start, mid, end], [0.85, 0.9, 0]);

  return (
    <span className="relative inline-block mr-[0.28em] mb-[0.06em] align-baseline">
      <motion.span
        aria-hidden="true"
        style={{ opacity: boxOpacity }}
        className="pointer-events-none absolute inset-x-[-2px] inset-y-[2px] rounded-[5px] bg-[#D9CEB8]"
      />
      <motion.span style={{ opacity: textOpacity }} className="relative z-10">
        {word}
      </motion.span>
    </span>
  );
}

export function TextBoxReveal({
  paragraphs,
  className,
  paragraphClassName,
}: TextBoxRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.52"],
  });

  if (prefersReduced) {
    return (
      <div ref={containerRef} className={cn("space-y-4", className)}>
        {paragraphs.map((text, idx) => (
          <p key={idx} className={paragraphClassName}>
            {text}
          </p>
        ))}
      </div>
    );
  }

  const paragraphWords = paragraphs.map((p) => p.split(" "));
  const totalWords = paragraphWords.reduce((acc, words) => acc + words.length, 0);

  let runningIndex = 0;

  return (
    <div ref={containerRef} className={cn("space-y-4", className)}>
      {paragraphWords.map((words, pIdx) => (
        <p key={pIdx} className={paragraphClassName}>
          {words.map((word, wIdx) => {
            const wordIndex = runningIndex++;
            const start = wordIndex / Math.max(totalWords, 1);
            const end = Math.min(1, start + 2.4 / Math.max(totalWords, 1));
            return (
              <RevealWord
                key={`${pIdx}-${wIdx}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      ))}
    </div>
  );
}
