"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  title: string;
  caption?: string;
  tag?: string;
}

interface LightboxContextValue {
  openLightbox: (items: LightboxItem[], startIndex?: number) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue>({
  openLightbox: () => {},
  closeLightbox: () => {},
});

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [index, setIndex] = useState<number>(0);
  const [actualSize, setActualSize] = useState<boolean>(false);

  const isOpen = items.length > 0;
  const current = isOpen ? items[index] : null;

  const openLightbox = useCallback((newItems: LightboxItem[], startIndex = 0) => {
    setItems(newItems);
    setIndex(startIndex);
    setActualSize(false);
  }, []);

  const closeLightbox = useCallback(() => {
    setItems([]);
    setActualSize(false);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length);
    setActualSize(false);
  }, [items.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
    setActualSize(false);
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft" && items.length > 1) goPrev();
      else if (e.key === "ArrowRight" && items.length > 1) goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, items.length, closeLightbox, goPrev, goNext]);

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}
      {isOpen && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 flex flex-col bg-black/88 backdrop-blur-md text-white"
          onClick={closeLightbox}
        >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-black/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              {current.tag && (
                <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-white/80 shrink-0">
                  {current.tag}
                </span>
              )}
              <div className="truncate">
                <p className="text-sm font-medium text-white truncate">{current.title}</p>
                {current.caption && (
                  <p className="text-xs text-white/65 truncate">{current.caption}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {items.length > 1 && (
                <span className="font-mono-tech text-xs text-white/60 mr-2">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
              )}
              <button
                type="button"
                onClick={() => setActualSize((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-tech bg-white/10 hover:bg-white/20 transition cursor-pointer"
                title="Toggle 100% zoom"
              >
                {actualSize ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" /> Fit Screen
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" /> 100% Zoom
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 transition cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main viewport */}
          <div
            className={`relative flex-1 flex items-center justify-center p-4 sm:p-8 ${
              actualSize ? "overflow-auto items-start justify-start" : "overflow-hidden"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.title}
              className={
                actualSize
                  ? "max-w-none w-auto h-auto rounded-lg bg-white shadow-2xl"
                  : "max-w-[92vw] max-h-[82vh] w-auto h-auto object-contain rounded-xl bg-white shadow-2xl"
              }
            />

            {items.length > 1 && !actualSize && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="fixed left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 border border-white/15 hover:bg-white hover:text-black flex items-center justify-center transition cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="fixed right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 border border-white/15 hover:bg-white hover:text-black flex items-center justify-center transition cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxContext);
}
