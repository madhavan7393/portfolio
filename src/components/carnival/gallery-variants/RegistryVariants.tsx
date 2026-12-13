"use client";

import React, { useMemo } from "react";
import { InfiniteGrid, type GridItem } from "@/components/infinite-grid";
import type { CarnivalPainting } from "@/data/carnival-paintings";

export interface GalleryVariantProps {
  paintings: CarnivalPainting[];
  onSelect: (painting: CarnivalPainting) => void;
}

const GRID_COLUMNS = 6;

export function InfiniteGridVariant({ paintings, onSelect }: GalleryVariantProps) {
  const items: GridItem[] = useMemo(() => {
    const remainder = paintings.length % GRID_COLUMNS;
    const padCount = remainder === 0 ? 0 : GRID_COLUMNS - remainder;
    const filled = [
      ...paintings,
      ...paintings.slice(0, padCount),
    ];

    return filled.map((p, idx) => ({
      id: idx >= paintings.length ? `${p.id}-repeat-${idx}` : p.id,
      title: p.title,
      subtitle: p.plate,
      imageUrl: p.src,
      customContent: (
        <div className="group flex w-full flex-col items-center gap-2.5 select-none">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
            <img
              src={p.src}
              alt={p.title}
              draggable={false}
              className="h-full w-full object-contain pointer-events-none select-none transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex items-center font-mono text-[11px] uppercase tracking-[0.2em] text-red-400/85">
            <span>{p.plate}</span>
          </div>
        </div>
      ),
    }));
  }, [paintings]);

  const handleClick = (item: GridItem) => {
    const rawId = String(item.id).split("-repeat-")[0];
    const match = paintings.find((p) => p.id === rawId);
    if (match) onSelect(match);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <InfiniteGrid
        items={items}
        columns={GRID_COLUMNS}
        gapVw={2.4}
        cardWidthVw={15}
        enableLiquidBlobs={false}
        onItemClick={handleClick}
        className="h-full w-full !bg-transparent text-zinc-200"
      />
    </div>
  );
}
