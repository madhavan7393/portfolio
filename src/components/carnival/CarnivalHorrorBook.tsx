"use client";

import React from "react";
import PageFlip from "@/components/kokonutui/page-flip";

const BOOK_PAGES = [
  {
    src: "/assets/carnival/cover.webp",
    alt: "The Dollmaker's Sketchbook — Cover",
    isCover: true,
  },
  {
    src: "/assets/carnival/page-1.webp",
    alt: "Sketchbook Page 1 — To Make The Perfect Doll",
  },
  {
    src: "/assets/carnival/page-2.webp",
    alt: "Sketchbook Page 2 — Mechanical Eye & Cranial Socket",
  },
  {
    src: "/assets/carnival/page-3.webp",
    alt: "Sketchbook Page 3 — Full-Body Doll Anatomy",
  },
  {
    src: "/assets/carnival/page-4.webp",
    alt: "Sketchbook Page 4 — Perfect Design Cranial Study",
  },
  {
    src: "/assets/carnival/page-5.webp",
    alt: "Sketchbook Page 5 — Porcelain Face & Dress Studies",
  },
  {
    src: "/assets/carnival/page-6.webp",
    alt: "Sketchbook Page 6 — Hinged Jaw & Voice Box Mechanism",
  },
  {
    src: "/assets/carnival/page-7.webp",
    alt: "Sketchbook Page 7 — Articulated Hands & Ball Joints",
  },
];

export function CarnivalHorrorBook() {
  const pages = BOOK_PAGES.map((page, index) => (
    <div
      key={page.src}
      className="relative h-full w-full overflow-hidden bg-[#0c0e12] select-none"
    >
      <img
        src={page.src}
        alt={page.alt}
        draggable={false}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover pointer-events-none select-none"
      />
      {!page.isCover && (
        <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] tracking-[0.2em] text-zinc-400/70">
          {String(index).padStart(2, "0")}
        </span>
      )}
    </div>
  ));

  return (
    <section
      aria-labelledby="horror-book-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-zinc-400/80">
          Recovered Artifact
        </p>
        <h2
          id="horror-book-heading"
          className="mt-2 font-serif text-3xl tracking-tight text-zinc-100 sm:text-4xl"
        >
          The Dollmaker&apos;s Sketchbook
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Drag a corner or use arrow keys to turn the pages.
        </p>
      </div>

      <div className="relative flex justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-2xl rounded-full bg-slate-900/40 blur-3xl"
        />
        <PageFlip pages={pages} className="w-full max-w-3xl" />
      </div>
    </section>
  );
}
