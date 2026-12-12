"use client";

import React, { useState } from "react";
import { Maximize2, MoveHorizontal } from "lucide-react";
import { useLightbox } from "./LightboxProvider";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  caption?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  title,
  caption,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const { openLightbox } = useLightbox();

  return (
    <figure className="my-8">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)]">
              Before ↔ After
            </span>
            <span className="text-xs sm:text-sm font-medium">{title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  [
                    { src: beforeSrc, title: `${title} — ${beforeLabel}`, tag: "Before" },
                    { src: afterSrc, title: `${title} — ${afterLabel}`, tag: "After" },
                  ],
                  position < 50 ? 1 : 0
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono-tech border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--fg)] transition cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" /> Compare Full-Res
            </button>
          </div>
        </div>

        {/* Interactive Overlay Stage */}
        <div className="relative w-full aspect-[16/10] bg-white select-none overflow-hidden">
          {/* After (base layer) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={afterSrc}
            alt={afterLabel}
            className="absolute inset-0 w-full h-full object-contain bg-white"
          />

          {/* Before (clipped layer) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={beforeSrc}
              alt={beforeLabel}
              className="absolute inset-0 w-full h-full object-contain bg-white"
            />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600/90 text-white font-mono-tech text-[11px] shadow">
            {beforeLabel}
          </div>
          <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white font-mono-tech text-[11px] shadow">
            {afterLabel}
          </div>

          {/* Vertical divider & handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--accent)] shadow-[0_0_0_1px_rgba(255,255,255,0.6)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shadow-lg border-2 border-white">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* Range input overlay for smooth mouse + touch + keyboard scrub */}
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            aria-label={`Scrub comparison between ${beforeLabel} and ${afterLabel}`}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
          />
        </div>
      </div>

      {caption && (
        <figcaption className="mt-2.5 text-xs text-[var(--fg-muted)] font-mono-tech">
          {caption} — Drag handle left or right to compare.
        </figcaption>
      )}
    </figure>
  );
}
