"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workshopAudio } from "@/lib/workshopAudio";

interface DoorProject {
  no: string;
  glyph: string;
  domain: string;
  title: string;
  metric: string;
  summary: string;
  href: string;
}

const DOOR_PROJECTS: DoorProject[] = [
  {
    no: "01",
    glyph: "\u{13250}",
    domain: "Clinic OS · Solo Product & Code",
    title: "Māvanta Clinic Operating System",
    metric: "89.2K LOC · 4 Isolated Portals",
    summary:
      "Multi-tenant clinic OS with brand theme tokens, Non-EMR terminology guards, GST BOS/INV billing splits, and 2ms vector PDFs.",
    href: "/work/mavanta",
  },
  {
    no: "02",
    glyph: "\u{131C5}",
    domain: "GovTech · Coimbatore Field Immersion",
    title: "TNAU State Farmer AgriCart",
    metric: "₹77L/mo · 1,000+ FPO Vendors",
    summary:
      "Replaced single-vendor manual phone ordering causing 26.83% drops with automated Org–Branch–POS routing and 97.2% Maze-tested flows.",
    href: "/work/tnau-agricart",
  },
  {
    no: "03",
    glyph: "\u{13080}",
    domain: "EdTech · Telemetric Audit",
    title: "Skill-Lync O3 Mentoring System",
    metric: "+34% 1-on-1 · +40% Completion",
    summary:
      "Unified 5 siloed teams without prior specs—auditing 2,141 NPS surveys, calling 152 students, and resolving 13 O3 failure states.",
    href: "/work/skill-lync",
  },
  {
    no: "04",
    glyph: "\u{133DE}",
    domain: "Retail POS · Android & Web v2",
    title: "QueueBuster 50K-SKU & Khata",
    metric: "2× Retention · 30K+ Stores",
    summary:
      "Rebuilt 11 high-density retail modules, HUL B2B sub-stockist ordering, and Kirana credit ledgers calibrated for low-end shop hardware.",
    href: "/work/queuebuster",
  },
  {
    no: "05",
    glyph: "\u{13303}",
    domain: "Assistive AI · Tamil, Hindi & English",
    title: "Kural Offline 3D AAC",
    metric: "₹0 · 113 Voices · SOV Grammar",
    summary:
      "Free offline Progressive Web App giving children natural Indian Subject–Object–Verb speech without ₹30,000+ hardware locks.",
    href: "/experiments/kural-aac",
  },
  {
    no: "06",
    glyph: "\u{1309D}",
    domain: "Design Infrastructure · Figma Codegen",
    title: "Māvanta Blade System Generator",
    metric: "10-Page Token Taxonomy",
    summary:
      "Local Figma plugin inspired by Razorpay Blade—scaffolding foundations, token variables, and isolated components for 1:1 code parity.",
    href: "/#live-lab",
  },
];

/**
 * Scroll-scrubbed 6-Doorway Sunlit Limestone Temple Wall (`temple_doors_pan.mp4`).
 * As the camera dollies left-to-right across the 6 carved recessed doorways, each
 * project card settles cleanly inside the doorway niche.
 */
export function TempleDoorsShowcase({ audioEnabled }: { audioEnabled: boolean }) {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeDoor, setActiveDoor] = useState(0);
  const lastDoorRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;
    let lastSeekTime = -1;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const computeTarget = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      target = clamp01(-rect.top / total);
    };

    const tick = () => {
      computeTarget();
      current = prefersReduced ? target : current + (target - current) * 0.14;

      const idx = Math.min(
        DOOR_PROJECTS.length - 1,
        Math.floor(current * DOOR_PROJECTS.length)
      );
      if (idx !== lastDoorRef.current) {
        lastDoorRef.current = idx;
        setActiveDoor(idx);
        if (audioEnabled) workshopAudio.playDialDetent();
      }

      const vid = videoRef.current;
      if (vid && vid.readyState >= 2 && vid.duration && !Number.isNaN(vid.duration)) {
        const targetTime = current * (vid.duration - 0.05);
        if (Math.abs(targetTime - lastSeekTime) > 0.02) {
          vid.currentTime = targetTime;
          lastSeekTime = targetTime;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [audioEnabled]);

  const jumpToDoor = (idx: number) => {
    if (!trackRef.current) return;
    const absTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(trackRef.current.offsetHeight - window.innerHeight, 1);
    const pct = (idx + 0.45) / DOOR_PROJECTS.length;
    window.scrollTo({ top: absTop + total * pct, behavior: "smooth" });
    if (audioEnabled) workshopAudio.playDialDetent();
  };

  const currentProject = DOOR_PROJECTS[activeDoor];

  return (
    <section
      id="temple-doors"
      ref={trackRef}
      aria-label="Six carved temple doorways showcasing shipped systems"
      className="relative h-[320vh] bg-[#e9e6d3] border-t border-[#d8cab2]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background 10s Lateral Pan Across 6 Sunlit Cream Limestone Doorways */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/assets/monument/temple_doors_poster.webp"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/monument/temple_doors_pan.mp4" type="video/mp4" />
        </video>

        {/* Soft warm daylight vignette so framed doorway card reads cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1a1815]/10 via-transparent to-[#1a1815]/25"
        />

        {/* Framed Project Card Centered Inside the Recessed Temple Doorway */}
        <div className="relative z-20 w-full max-w-[460px] mx-5 sm:mx-auto mt-10">
          <div className="rounded-2xl border border-[#cbb99b]/90 bg-[#fffcf6]/95 backdrop-blur-md p-6 sm:p-7 shadow-[0_24px_60px_rgba(32,24,10,0.2)] space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#e8decb]">
              <div className="flex items-center gap-2.5">
                <span
                  className="font-hieroglyph text-2xl leading-none text-[#8a5d14]"
                  aria-hidden="true"
                >
                  {currentProject.glyph}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a5d14]">
                  Doorway {currentProject.no} / 06
                </span>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#564e44]">
                {currentProject.metric}
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-sans text-xs font-medium text-[#8a5d14]">
                {currentProject.domain}
              </p>
              <h3 className="font-marcellus text-2xl sm:text-[30px] text-[#1a1815] leading-[1.15]">
                {currentProject.title}
              </h3>
              <p className="font-sans text-sm text-[#4d5350] leading-[1.6]">
                {currentProject.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-[#e8decb] flex items-center justify-between gap-4">
              {/* Interactive 6-Door Stepper */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select doorway">
                {DOOR_PROJECTS.map((p, idx) => (
                  <button
                    key={p.no}
                    type="button"
                    onClick={() => jumpToDoor(idx)}
                    aria-label={`Jump to doorway ${p.no}: ${p.title}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeDoor
                        ? "w-6 bg-[#1a1815]"
                        : "w-2 bg-[#cbb99b] hover:bg-[#8a5d14]"
                    }`}
                  />
                ))}
              </div>

              <Link
                href={currentProject.href}
                onMouseEnter={() => {
                  if (audioEnabled) workshopAudio.playDialDetent();
                }}
                className="inline-flex items-center gap-1.5 font-jakarta text-sm font-medium text-[#1a1815] hover:text-[#8a5d14] transition-colors"
              >
                <span>Open Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
