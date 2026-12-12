"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface ScrollIndexItem {
  id: string;
  num: string;
  label: string;
}

interface ScrollIndexProps {
  items: ScrollIndexItem[];
  activeId: string;
  onSelect: (id: string) => void;
  accentColor?: string;
  className?: string;
}

export function ScrollIndex({
  items,
  activeId,
  onSelect,
  accentColor = "#9A3F1B",
  className,
}: ScrollIndexProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (items.length === 0) return null;

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  const scrubFromPointer = (clientY: number) => {
    const rail = railRef.current;
    if (!rail || items.length === 0) return;
    const rect = rail.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const idx = Math.min(items.length - 1, Math.floor(ratio * items.length));
    setHoveredIdx(idx);
    const target = items[idx];
    if (target) onSelect(target.id);
  };

  return (
    <aside
      aria-label="Section scroll index"
      className={cn(
        "hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 select-none flex-col items-end",
        className
      )}
    >
      <div
        ref={railRef}
        onPointerDown={(e) => {
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          scrubFromPointer(e.clientY);
        }}
        onPointerMove={(e) => {
          if (isDragging) {
            scrubFromPointer(e.clientY);
          }
        }}
        onPointerUp={(e) => {
          if (isDragging) {
            setIsDragging(false);
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerLeave={() => {
          if (!isDragging) setHoveredIdx(null);
        }}
        className="group/rail relative flex flex-col items-end gap-2.5 rounded-2xl border border-[#E6DEC9]/80 bg-white/80 px-2.5 py-3.5 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(31,26,20,0.18)] touch-none cursor-ns-resize"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          const isHovered = idx === hoveredIdx;
          const dist = hoveredIdx !== null ? Math.abs(hoveredIdx - idx) : null;
          const isNeighbor = dist === 1;

          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={() => onSelect(item.id)}
              aria-label={`Jump to ${item.num} ${item.label}`}
              aria-current={isActive ? "true" : undefined}
              className="relative flex items-center justify-end py-0.5 pl-3 cursor-pointer focus:outline-none"
            >
              {/* Floating Label Pill on Hover / Drag */}
              {(isHovered || (isDragging && isActive)) && (
                <span className="pointer-events-none absolute right-9 whitespace-nowrap rounded-full border border-[#E6DEC9] bg-[#FAF8F4] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1F1A14] shadow-md">
                  <span style={{ color: accentColor }} className="mr-1.5 font-semibold">
                    {item.num}
                  </span>
                  {item.label}
                </span>
              )}

              {/* Tick Mark */}
              <span
                className={cn(
                  "block rounded-full transition-all duration-200",
                  isHovered || isActive
                    ? "h-[2.5px] w-6"
                    : isNeighbor
                      ? "h-[2px] w-4 bg-[#8B7D6B]"
                      : "h-[1.5px] w-2.5 bg-[#C8B99B]"
                )}
                style={
                  isHovered || isActive
                    ? { backgroundColor: accentColor }
                    : undefined
                }
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
