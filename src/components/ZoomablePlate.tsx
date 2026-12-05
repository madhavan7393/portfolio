"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Maximize2 } from "lucide-react";
import { useLightbox } from "./LightboxProvider";

export interface SpecAnnotation {
  id: number;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
}

interface ZoomablePlateProps {
  src: string;
  alt?: string;
  title?: string;
  caption?: string;
  tag?: string;
  inkNote?: string;
  annotations?: SpecAnnotation[];
  defaultAnnotations?: boolean;
  frameTone?: "light" | "neutral";
}

export function ZoomablePlate({
  src,
  alt,
  title: titleProp,
  caption,
  tag,
  inkNote,
  annotations = [],
  defaultAnnotations = true,
  frameTone = "light",
}: ZoomablePlateProps) {
  const title = titleProp ?? alt ?? caption ?? "";
  const { openLightbox } = useLightbox();
  const [showPins, setShowPins] = useState(defaultAnnotations);
  const [activePin, setActivePin] = useState<number | null>(
    annotations.length > 0 ? annotations[0].id : null
  );

  return (
    <figure className="my-8">
      <div className="border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden">
        {/* Archival top strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="flex items-center gap-3 min-w-0">
            {tag && (
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] shrink-0">
                {tag}
              </span>
            )}
            <span className="text-xs font-medium truncate">{title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {annotations.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPins((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] uppercase border transition cursor-pointer ${showPins
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
              >
                {showPins ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                NOTES {showPins ? "ON" : "OFF"}
              </button>
            )}
            <button
              type="button"
              onClick={() => openLightbox([{ src, title, caption, tag }], 0)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] uppercase border border-[var(--border-strong)] bg-[var(--bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              ZOOM
            </button>
          </div>
        </div>

        {/* Crisp UI Plate */}
        <div
          className={`relative group cursor-zoom-in ${frameTone === "light" ? "bg-white" : "bg-[#0d0a08]"
            }`}
          onClick={() => openLightbox([{ src, title, caption, tag }], 0)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            loading="lazy"
            className="w-full h-auto block object-contain"
          />

          {showPins &&
            annotations.map((pin) => {
              const isSelected = activePin === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePin(pin.id);
                  }}
                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                  aria-label={`Annotation ${pin.id}: ${pin.title}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 font-mono-tech text-[11px] font-bold flex items-center justify-center shadow-lg border border-white transition-transform cursor-pointer ${isSelected
                    ? "bg-[#d96b34] text-white scale-115 ring-4 ring-[#d96b34]/35"
                    : "bg-[#14100b] text-white hover:scale-110"
                    }`}
                >
                  {String(pin.id).padStart(2, "0")}
                </button>
              );
            })}

          <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 px-2.5 py-1 bg-[#0d0a08]/90 text-[#f2e9dc] text-[10px] font-mono-tech uppercase tracking-[0.14em] border border-white/20">
            INSPECT FULL SCALE ⤢
          </div>
        </div>

        {/* Spec Legend */}
        {showPins && annotations.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)] border-t border-[var(--border)]">
            {annotations.map((pin) => {
              const isSelected = activePin === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActivePin(pin.id)}
                  className={`text-left p-4 transition cursor-pointer ${isSelected
                    ? "bg-[var(--bg-elevated)]"
                    : "bg-[var(--bg)] hover:bg-[var(--bg-elevated)]/60"
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`font-mono-tech text-[10px] font-bold px-1.5 py-0.5 ${isSelected
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[var(--fg)] text-[var(--bg)]"
                        }`}
                    >
                      {String(pin.id).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-semibold">{pin.title}</span>
                  </div>
                  <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                    {pin.detail}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {(caption || inkNote) && (
        <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          {caption && (
            <span className="font-mono-tech text-[11px] text-[var(--fg-muted)]">
              {caption}
            </span>
          )}
          {inkNote && (
            <span className="font-ink-note text-xl sm:text-2xl text-[var(--accent-bright)]">
              {inkNote}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
