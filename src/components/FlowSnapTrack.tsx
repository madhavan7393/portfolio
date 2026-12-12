"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Maximize2 } from "lucide-react";
import { useLightbox } from "./LightboxProvider";

export interface FlowStep {
  step: string;
  title: string;
  src: string;
  note: string;
  decision?: string;
}

interface FlowSnapTrackProps {
  trackTitle: string;
  subtitle?: string;
  steps: FlowStep[];
}

export function FlowSnapTrack({ trackTitle, subtitle, steps }: FlowSnapTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const { openLightbox } = useLightbox();

  const scrollToStep = (idx: number) => {
    const bounded = Math.max(0, Math.min(idx, steps.length - 1));
    setActiveIndex(bounded);
    const el = trackRef.current?.children[bounded] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const lightboxItems = steps.map((s) => ({
    src: s.src,
    title: `${s.step} · ${s.title}`,
    caption: s.note,
    tag: trackTitle,
  }));

  return (
    <div className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div>
          <h4 className="text-sm font-semibold">{trackTitle}</h4>
          {subtitle && (
            <p className="text-xs text-[var(--fg-muted)] mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono-tech border transition cursor-pointer ${
              showNotes
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] text-[var(--fg-muted)]"
            }`}
          >
            {showNotes ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            Annotations {showNotes ? "On" : "Off"}
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center disabled:opacity-35 hover:border-[var(--fg)] transition cursor-pointer"
              aria-label="Previous flow screen"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex + 1)}
              disabled={activeIndex === steps.length - 1}
              className="w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center disabled:opacity-35 hover:border-[var(--fg)] transition cursor-pointer"
              aria-label="Next flow screen"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal snap track (renders each 1440px screen large and legible!) */}
      <div ref={trackRef} className="snap-track p-4 sm:p-6">
        {steps.map((step, i) => (
          <div
            key={step.step}
            className="snap-slide w-[86vw] sm:w-[680px] lg:w-[760px] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden flex flex-col"
          >
            {/* Top label strip */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-card)]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                  {step.step}
                </span>
                <span className="text-xs font-medium truncate">{step.title}</span>
              </div>
              <button
                type="button"
                onClick={() => openLightbox(lightboxItems, i)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono-tech border border-[var(--border)] hover:border-[var(--fg)] transition cursor-pointer shrink-0"
              >
                <Maximize2 className="w-3 h-3" /> Zoom
              </button>
            </div>

            {/* Crisp Screen Image */}
            <div
              className="relative bg-white cursor-zoom-in border-b border-[var(--border)]"
              onClick={() => openLightbox(lightboxItems, i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={step.src}
                alt={`${step.step} - ${step.title}`}
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-contain object-top bg-white"
              />
            </div>

            {/* Outside-screen annotation card (Shivam principle: never obscure UI text) */}
            {showNotes && (
              <div className="p-4 text-xs leading-relaxed space-y-1.5 bg-[var(--bg-card)]">
                <p className="text-[var(--fg)]">{step.note}</p>
                {step.decision && (
                  <p className="font-mono-tech text-[11px] text-[var(--accent)]">
                    UX Decision → {step.decision}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Step progress rail */}
      <div className="flex items-center gap-2 overflow-x-auto px-4 sm:px-5 py-3 border-t border-[var(--border)] bg-[var(--bg-elevated)]">
        {steps.map((s, idx) => (
          <button
            key={s.step}
            type="button"
            onClick={() => scrollToStep(idx)}
            className={`shrink-0 px-3 py-1 rounded-full font-mono-tech text-[11px] border transition cursor-pointer ${
              activeIndex === idx
                ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {s.step} · {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
