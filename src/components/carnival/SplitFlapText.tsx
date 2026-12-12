"use client";

import React, { useEffect, useState } from "react";

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ?!";

interface SplitFlapTextProps {
  text: string;
  className?: string;
}

/**
 * Kokonut UI Split-Flap-inspired mechanical Ouija board display:
 * cycles each tile through random glyphs before locking into the target character.
 */
export function SplitFlapText({ text, className = "" }: SplitFlapTextProps) {
  const target = text.toUpperCase();
  const [display, setDisplay] = useState<string[]>(() =>
    target.split("").map((ch) => (ch === " " ? " " : FLAP_CHARS[0]))
  );

  useEffect(() => {
    let frame = 0;
    const totalFrames = 14;
    const id = window.setInterval(() => {
      frame += 1;
      setDisplay(
        target.split("").map((ch, idx) => {
          if (ch === " ") return " ";
          const lockAt = Math.min(totalFrames, 3 + Math.floor((idx / target.length) * 10));
          if (frame >= lockAt) return ch;
          return FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
        })
      );
      if (frame >= totalFrames) {
        window.clearInterval(id);
      }
    }, 36);

    return () => window.clearInterval(id);
  }, [target]);

  return (
    <div
      aria-live="polite"
      className={`inline-flex flex-wrap items-center justify-center gap-[3px] ${className}`}
    >
      {display.map((ch, idx) =>
        ch === " " ? (
          <span key={idx} className="w-2 sm:w-2.5" />
        ) : (
          <span
            key={idx}
            className="inline-flex h-7 w-5 sm:h-8 sm:w-6 items-center justify-center rounded-[3px] border border-[#3B1E1E] bg-[#0B0808]/95 font-rye text-xs sm:text-sm text-[#FF2E26] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_4px_12px_rgba(0,0,0,0.9)]"
          >
            {ch}
          </span>
        )
      )}
    </div>
  );
}
