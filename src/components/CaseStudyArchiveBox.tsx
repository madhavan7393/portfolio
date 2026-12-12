"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workshopAudio } from "@/lib/workshopAudio";

export interface ShippedCard {
  no: string;
  tag: string;
  title: string;
  company: string;
  stat: string;
  statLabel: string;
  summary: string;
  worldFeel: string;
  href: string;
  gradient: string;
  accentHex: string;
}

export const SHIPPED_CARDS: ShippedCard[] = [
  {
    no: "01",
    tag: "CLINIC OS",
    title: "Clinic Operating System",
    company: "Māvanta · Solo Product & Code",
    stat: "89.2K",
    statLabel: "LOC across 4 isolated portals",
    summary:
      "Multi-tenant clinic OS with custom brand theme tokens, Non-EMR terminology guards, GST BOS/INV billing splits, and 2ms vector PDFs.",
    worldFeel: "Under the Hood",
    href: "/work/mavanta",
    gradient: "linear-gradient(145deg, #0b4632 0%, #06281c 62%, #031710 100%)",
    accentHex: "#6ee7b7",
  },
  {
    no: "02",
    tag: "GOVTECH",
    title: "State Farmer AgriCart",
    company: "TNAU · Coimbatore Field Immersion",
    stat: "₹77L/mo",
    statLabel: "Scaled 70 → 1,000+ FPO vendors",
    summary:
      "Replaced single-vendor manual phone ordering causing 26.83% drops with automated Org–Branch–POS routing and 97.2% Maze-tested flows.",
    worldFeel: "Pressure & Time",
    href: "/work/tnau-agricart",
    gradient: "linear-gradient(145deg, #b86814 0%, #7d4008 62%, #472103 100%)",
    accentHex: "#fcd34d",
  },
  {
    no: "03",
    tag: "EDTECH",
    title: "Cross-Org O3 Mentoring",
    company: "Skill-Lync LMS · Telemetric Audit",
    stat: "+34%",
    statLabel: "1-on-1 mentoring · +40% completion",
    summary:
      "Unified 5 siloed teams without prior specs—auditing 2,141 NPS surveys, calling 152 students, and fixing 13 O3 failure states.",
    worldFeel: "Diagnostic Radar",
    href: "/work/skill-lync",
    gradient: "linear-gradient(145deg, #1d57b8 0%, #10326e 62%, #07193a 100%)",
    accentHex: "#7dd3fc",
  },
  {
    no: "04",
    tag: "RETAIL POS",
    title: "50K-SKU Web & Khata",
    company: "QueueBuster · Android & Web v2",
    stat: "2×",
    statLabel: "Merchant retention · 30K+ stores",
    summary:
      "Rebuilt 11 high-density retail modules, HUL B2B sub-stockist ordering, and Kirana credit ledgers calibrated for low-end shop hardware.",
    worldFeel: "Counter Velocity",
    href: "/work/queuebuster",
    gradient: "linear-gradient(145deg, #9d2f23 0%, #681b13 62%, #3a0b07 100%)",
    accentHex: "#fca5a5",
  },
  {
    no: "05",
    tag: "ASSISTIVE AI",
    title: "Kural Offline 3D AAC",
    company: "Tamil, Hindi & English Speech",
    stat: "₹0",
    statLabel: "113 offline voices · SOV Grammar",
    summary:
      "Free offline Progressive Web App giving children natural Indian Subject–Object–Verb speech without ₹30,000+ hardware locks.",
    worldFeel: "Home Verandah",
    href: "/experiments/kural-aac",
    gradient: "linear-gradient(145deg, #6b2135 0%, #451120 62%, #240710 100%)",
    accentHex: "#fda4af",
  },
];

interface CaseStudyArchiveBoxProps {
  audioEnabled: boolean;
}

export function CaseStudyArchiveBox({ audioEnabled }: CaseStudyArchiveBoxProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const inspected = activeIdx !== null ? SHIPPED_CARDS[activeIdx] : null;

  return (
    <section
      id="work-archive"
      className="relative bg-[#0f171f] text-[#ede6d6] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#d4a44a]/30 overflow-hidden scroll-mt-10"
    >
      {/* Subtle kintsugi radial warm backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[820px] h-[460px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212,164,74,0.28) 0%, rgba(15,23,31,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto space-y-12">
        {/* Header inspired directly by jameschugh.com Selected Work */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#d4a44a]">
            Selected Work · Five Distinct Worlds
          </p>
          <h2 className="font-monument text-3xl sm:text-5xl font-bold tracking-[0.04em] text-[#f3ece0] leading-[1.06]">
            Things I shipped, and the pressure they held.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#9eb0bf]">
            Real systems live in clinics, mandis, classrooms, and kirana counters. Lift any dossier from the chest.
          </p>
        </div>

        {/* 3D Perspective Carved Stone & Bronze Chest (Desktop & Tablet) */}
        <div className="hidden md:flex flex-col items-center pt-8 pb-4">
          <div
            className="relative w-full max-w-[780px] h-[360px]"
            style={{ perspective: "1300px" }}
          >
            {/* Back Chest Lid / Carved Wall */}
            <div
              className="absolute bottom-[78px] left-1/2 w-[660px] h-[220px] rounded-t-2xl border border-[#d4a44a]/40 shadow-[0_-18px_50px_rgba(0,0,0,0.55)] z-10"
              style={{
                background:
                  "linear-gradient(180deg, #1b2a38 0%, #111b24 100%)",
                transform: "translateX(-50%) rotateX(14deg) scale(0.96)",
                transformOrigin: "bottom center",
              }}
            >
              <div className="absolute inset-3 border border-[#d4a44a]/20 rounded-xl pointer-events-none" />
            </div>

            {/* 5 Fanned Rounded Case Study Cards Standing Inside Box */}
            <div className="absolute bottom-[48px] left-1/2 z-20 flex items-end justify-center gap-3 w-max px-4" style={{ transform: "translateX(-50%)" }}>
              {SHIPPED_CARDS.map((card, idx) => {
                const isSelected = activeIdx === idx;
                const baseAngle = (idx - 2) * 4.5;
                const yOffset = Math.abs(idx - 2) * 5;
                return (
                  <Link
                    key={card.no}
                    href={card.href}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      if (audioEnabled) workshopAudio.playDialDetent();
                    }}
                    onMouseLeave={() => setActiveIdx(null)}
                    onFocus={() => setActiveIdx(idx)}
                    className="group relative w-[118px] lg:w-[130px] h-[218px] rounded-[20px] p-3.5 flex flex-col justify-between text-left border border-white/25 shadow-[0_22px_36px_rgba(0,0,0,0.65)] transition-all duration-250 ease-out cursor-pointer"
                    style={{
                      background: card.gradient,
                      transform: isSelected
                        ? `translate3d(0, -56px, 40px) rotate(0deg) scale(1.08)`
                        : `translate3d(0, ${yOffset}px, 0) rotate(${baseAngle}deg)`,
                      zIndex: isSelected ? 40 : 20 + idx,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono-tech text-[8.5px] uppercase tracking-[0.12em] text-white/75 truncate">
                        {card.tag}
                      </span>
                      <span
                        className="font-mono-tech text-[10px] font-bold shrink-0"
                        style={{ color: card.accentHex }}
                      >
                        {card.no}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-sans text-[11.5px] font-semibold text-white leading-tight">
                        {card.title}
                      </p>
                      <p
                        className="font-monument text-xl lg:text-2xl font-bold tracking-tight leading-none"
                        style={{ color: card.accentHex }}
                      >
                        {card.stat}
                      </p>
                      <p className="text-[10px] text-white/75 leading-snug line-clamp-2">
                        {card.worldFeel}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Front Carved Bronze/Stone Box Lip (masks bottom fifth of fanned cards squarely) */}
            <div
              className="absolute bottom-0 left-1/2 z-30 w-[680px] h-[88px] rounded-b-2xl border-t-2 border-x border-b border-[#d4a44a]/55 shadow-[0_26px_65px_rgba(0,0,0,0.8)] flex items-center justify-between px-8 gap-4"
              style={{
                background:
                  "linear-gradient(180deg, #253646 0%, #172430 65%, #101922 100%)",
                transform: "translateX(-50%)",
              }}
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4a44a]/85 whitespace-nowrap">
                Archive · 2019–2027
              </span>
              <span className="font-monument text-sm tracking-[0.14em] uppercase text-[#ede6d6] font-semibold whitespace-nowrap">
                Systems I Built
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4a44a]/85 whitespace-nowrap">
                05 Dossiers
              </span>
            </div>
          </div>

          {/* Live Hover Telemetry Readout Bar */}
          <div className="h-[58px] flex items-center justify-center mt-4 px-4 text-center">
            {inspected ? (
              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#d4a44a]/35 bg-[#16232f]/90 px-5 py-2 text-xs text-[#e2d8c5]">
                <span className="font-mono-tech text-[#d4a44a] font-semibold">
                  [{inspected.no}] {inspected.company}
                </span>
                <span className="text-[#8e9fae]">—</span>
                <span>{inspected.summary}</span>
              </div>
            ) : (
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#788796]">
                Hover a card inside the vault to preview its engineering notes · Click to open full dossier
              </p>
            )}
          </div>
        </div>

        {/* Clean 5-Column Horizontal / Responsive Index Strip (Accessible on both Desktop bottom + Mobile cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2 border-t border-white/10">
          {SHIPPED_CARDS.map((card, idx) => {
            const isActive = activeIdx === idx;
            return (
              <Link
                key={card.no}
                href={card.href}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                className={`group rounded-2xl border p-4 transition-all duration-150 flex flex-col justify-between gap-3 ${
                  isActive
                    ? "border-[#d4a44a] bg-[#172634] -translate-y-0.5"
                    : "border-white/10 bg-[#131e28]/80 hover:border-[#d4a44a]/50"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span style={{ color: card.accentHex }} className="font-semibold">
                      {card.no} · {card.tag}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#788796] group-hover:text-[#d4a44a] transition-colors" />
                  </div>
                  <h3 className="font-sans text-base font-semibold text-[#f3ece0] group-hover:text-[#d4a44a] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#8f9fae] leading-snug">
                    {card.company}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-baseline justify-between gap-2">
                  <span
                    className="font-monument text-xl font-bold"
                    style={{ color: card.accentHex }}
                  >
                    {card.stat}
                  </span>
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[#788796] text-right">
                    {card.worldFeel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
