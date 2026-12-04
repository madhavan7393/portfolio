"use client";

import React, { useState } from "react";
import { Maximize2 } from "lucide-react";
import { useLightbox, LightboxItem } from "./LightboxProvider";

type VisualFilter = "All" | "TNAU Gov" | "Clinic OS" | "Skill-Lync";

interface VisualPlate extends LightboxItem {
  category: Exclude<VisualFilter, "All">;
}

const VISUAL_PLATES: VisualPlate[] = [
  {
    category: "TNAU Gov",
    tag: "FIG. 01 // TNAU 1440px",
    title: "Multi-Vendor Sub-Order Breakdown",
    caption: "Single customer checkout split into autonomous vendor fulfillment panels without manual TNAU calls.",
    src: "/assets/tnau/screens/suborders-1.svg",
  },
  {
    category: "TNAU Gov",
    tag: "FIG. 02 // TNAU 1440px",
    title: "Vendor Rejection & Instant Re-Assignment",
    caption: "Redesigned after Maze testing flagged a 36.8% drop-off on sub-order reassignment.",
    src: "/assets/tnau/screens/merchant-reassign-2.svg",
  },
  {
    category: "TNAU Gov",
    tag: "FIG. 03 // TNAU 1440px",
    title: "Order Status, Shipping & Refund Timeline",
    caption: "Clear state badges replacing manual spreadsheets and untracked phone follow-ups.",
    src: "/assets/tnau/screens/order-assign-2.svg",
  },
  {
    category: "TNAU Gov",
    tag: "FIG. 04 // TNAU ANALYTICS",
    title: "Executive Sales & Vendor Performance",
    caption: "Consolidated revenue & order-tracking clarity across 1,000+ FPOs and agricultural vendors.",
    src: "/assets/tnau/screens/sales-report-1.svg",
  },
  {
    category: "TNAU Gov",
    tag: "FIG. 05 // SYSTEM IA",
    title: "New Multi-Tenant Product Architecture",
    caption: "Stripped unused Zoho settings (SEO/SSL) to foreground Catalog, Orders, Vendors, and POS.",
    src: "/assets/tnau/new-architecture.svg",
  },
  {
    category: "Clinic OS",
    tag: "FIG. 06 // VECTOR JSPDF",
    title: "Automated Clinical Assessment Report (<5ms)",
    caption: "Pure in-memory jsPDF rendering multi-axis radar charts & severity bands—immune to iOS dark-mode capture bugs.",
    src: "/assets/mavanta/Assessment_Mani_Vasanth_CLIENT-0926-0001.pdf.png",
  },
  {
    category: "Clinic OS",
    tag: "FIG. 07 // CLINICAL ROADMAP",
    title: "Universal Clinical Program Care Roadmap",
    caption: "Parent-friendly milestone and SMART goal visualization generated directly from structured therapy sessions.",
    src: "/assets/mavanta/Program_Mani_Vasanth_CLIENT-0926-0001.pdf.png",
  },
  {
    category: "Skill-Lync",
    tag: "FIG. 08 // UX AUDIT",
    title: "Dashboard Navigation & Search Audit",
    caption: "Diagnostic breakdown exposing duplicate search bars, overloaded course cards, and buried mentoring CTAs.",
    src: "/assets/skilllync/dashboard-audit.png",
  },
  {
    category: "Skill-Lync",
    tag: "FIG. 09 // UX AUDIT",
    title: "Course Video & Doubt Resolution Clutter",
    caption: "Audit mapping distractions around core video playback before consolidating actions (+40% completion).",
    src: "/assets/skilllync/video-audit.png",
  },
  {
    category: "Skill-Lync",
    tag: "FIG. 10 // UX AUDIT",
    title: "Information & Help Tab Fragmentation",
    caption: "Consolidated duplicate left-rail navigation and fragmented FAQ panes into a focused workspace.",
    src: "/assets/skilllync/info-audit.png",
  },
  {
    category: "Skill-Lync",
    tag: "FIG. 11 // UX AUDIT",
    title: "Peer Forum & Thread Hierarchy",
    caption: "Structured post hierarchy and solved-state indicators so students resolve doubts faster.",
    src: "/assets/skilllync/forums-audit.png",
  },
  {
    category: "Skill-Lync",
    tag: "FIG. 12 // UX AUDIT",
    title: "1-on-1 Mentoring Session Booking Audit",
    caption: "Moving the mentoring CTA inline into empty states lifted 1-on-1 student meetings by +34%.",
    src: "/assets/skilllync/mentoring-audit.png",
  },
];

const FILTERS: VisualFilter[] = ["All", "TNAU Gov", "Clinic OS", "Skill-Lync"];

export function VisualsGallery() {
  const [filter, setFilter] = useState<VisualFilter>("All");
  const { openLightbox } = useLightbox();

  const visible =
    filter === "All"
      ? VISUAL_PLATES
      : VISUAL_PLATES.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] border transition cursor-pointer ${filter === f
                ? "border-[#14100b] bg-[#14100b] text-[#f4efe6]"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[#14100b]"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          CLICK ANY PLATE TO INSPECT ⤢
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((plate, i) => (
          <button
            key={plate.title}
            type="button"
            onClick={() => openLightbox(visible, i)}
            className="group text-left bg-[var(--bg-card)] overflow-hidden border border-[var(--border)] hover:border-[#b84a24] transition cursor-zoom-in flex flex-col"
          >
            <div className="relative aspect-[16/11] bg-white overflow-hidden border-b border-[var(--border)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={plate.src}
                alt={plate.title}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-[#14100b]/90 text-[#f4efe6] font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                <Maximize2 className="w-3 h-3" /> ZOOM
              </span>
            </div>

            <div className="p-4 space-y-1 flex-1">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#b84a24]">
                {plate.tag}
              </span>
              <h4 className="font-serif-display text-2xl text-[#14100b] group-hover:text-[#b84a24] transition">
                {plate.title}
              </h4>
              {plate.caption && (
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed line-clamp-2 pt-0.5">
                  {plate.caption}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
