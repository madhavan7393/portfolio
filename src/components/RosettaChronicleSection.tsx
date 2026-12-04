"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workshopAudio } from "@/lib/workshopAudio";

type ScriptRegister = "all" | "stone" | "papyrus";
type HieraticMotif = "cubit" | "house" | "palette" | "scroll" | "eye" | "speech";

interface ChroniclePlate {
  no: string;
  eraTag: string;
  title: string;
  stoneGlyphs: string;
  stoneCode: string;
  stoneGloss: string;
  hieraticMotifs: HieraticMotif[];
  hieraticNote: string;
  geometryCaption: string;
  storyLead: string;
  storyBody: string;
  linkHref: string;
  linkLabel: string;
}

const CHRONICLE_PLATES: ChroniclePlate[] = [
  {
    no: "I",
    eraTag: "2:45 · MATHEMATICS & THE CUBIT",
    title: "Measure Before Stone.",
    stoneGlyphs: "\u{1309D} \u{132BD} \u{1334B}",
    stoneCode: "D36 · R11 · U23",
    stoneGloss: "Cubit · Stability · Chisel",
    hieraticMotifs: ["cubit", "scroll"],
    hieraticNote: "Seked slope & joint tolerance · Rhind rubric",
    geometryCaption: "△ seked 5 palms + 2 fingers",
    storyLead:
      "Egyptians fixed the royal cubit before lifting block one at Giza.",
    storyBody:
      "Rebuilding my own car by hand taught me the identical law: polished paint hides every fracture until pressure arrives. Diagnose tolerances inside the chassis first.",
    linkHref: "/work/queuebuster",
    linkLabel: "Inspect QueueBuster Tolerances",
  },
  {
    no: "II",
    eraTag: "4:06–4:23 · HIEROGLYPH TO HIERATIC",
    title: "Carved to Endure. Inked to Run.",
    stoneGlyphs: "\u{13250} \u{133DE} \u{13303}",
    stoneCode: "O01 · Y03 · S43",
    stoneGloss: "Great House · Scribe · Word",
    hieraticMotifs: ["house", "palette"],
    hieraticNote: "Cursive reed-ink shorthand on Nile papyrus",
    geometryCaption: "pr -> zhꜣw · formal -> operational",
    storyLead:
      "Formal Hieroglyphs crowned monuments; cursive Hieratic ran daily granaries.",
    storyBody:
      "A design artifact means little if it stays ceremonial. Real craft converts visual structure into functional schemas—multi-tenant clinic rules, GST tax splits, and state FPO logistics.",
    linkHref: "/work/mavanta",
    linkLabel: "Open Māvanta Architecture",
  },
  {
    no: "III",
    eraTag: "4:06 · THE ROSETTA KEY",
    title: "One Decree, Three Registers.",
    stoneGlyphs: "\u{131F3} \u{131C5} \u{13080} \u{132F9}",
    stoneCode: "N05 · M13 · D10 · S34",
    stoneGloss: "Solar Time · Harvest · Whole Fraction · Life",
    hieraticMotifs: ["eye", "speech"],
    hieraticNote: "Whole-fraction clinical & speech ledger",
    geometryCaption: "1/2 + 1/4 + 1/8 + 1/16 · whole unit",
    storyLead:
      "One stone carried sacred decree, everyday ink, and shared public tongue.",
    storyBody:
      "Every shipped system here reconciles three translations at once: strict system constraints underneath, calm typography on top, and immediate relief for doctors, farmers, and families.",
    linkHref: "/experiments/kural-aac",
    linkLabel: "Try Kural Speech System",
  },
];

const DISCIPLINE_PERIODS = [
  {
    period: "Bench & Chassis",
    span: "PHYSICAL MECHANICS",
    detail: "Teardown diagnosis, torque limits & self-repair",
  },
  {
    period: "Field & Telemetry",
    span: "30K+ STORES · 2,141 NPS",
    detail: "Retail POS, EdTech O3 audits & farm mandis",
  },
  {
    period: "Solo Systems",
    span: "89.2K LOC · FULL STACK",
    detail: "Māvanta Clinic OS & Kural Offline 3D AAC",
  },
];

const ROSETTA_KEY_CELLS: {
  glyph: string;
  gardiner: string;
  hieratic: HieraticMotif;
  domain: string;
  system: string;
  href: string;
}[] = [
  {
    glyph: "\u{13250}",
    gardiner: "O01 · PR",
    hieratic: "house",
    domain: "Great House / Isolation",
    system: "Māvanta 4-Portal Clinic OS",
    href: "/work/mavanta",
  },
  {
    glyph: "\u{133DE}",
    gardiner: "Y03 · ZHꜢW",
    hieratic: "palette",
    domain: "Scribe / Ledgers",
    system: "QueueBuster 11 Modules",
    href: "/work/queuebuster",
  },
  {
    glyph: "\u{13080}",
    gardiner: "D10 · WḎꜢT",
    hieratic: "eye",
    domain: "Fractional Precision",
    system: "Skill-Lync & TNAU Routing",
    href: "/work/tnau-agricart",
  },
  {
    glyph: "\u{13303}",
    gardiner: "S43 · MDW",
    hieratic: "speech",
    domain: "Living Speech / Word",
    system: "Kural 113-Voice SOV AAC",
    href: "/experiments/kural-aac",
  },
];

/**
 * Renders classical cursive Hieratic reed-brush ink paths corresponding to
 * formal Gardiner hieroglyphic signs, styled with iron-black carbon & red-ochre
 * Egyptian rubrication matching papyrus manuscripts such as the Rhind Papyrus.
 */
function HieraticInkGlyph({
  motif,
  className = "w-11 h-11",
}: {
  motif: HieraticMotif;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {motif === "cubit" && (
        <>
          <path
            d="M10 38 C16 38 22 39 27 36 C33 32 37 22 41 18 C43 16 47 16 51 18"
            stroke="#1d1914"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M46 14 L54 19 C51 22 46 22 43 21"
            stroke="#9f3524"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 45 L38 45"
            stroke="#1d1914"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="1 5"
          />
        </>
      )}

      {motif === "scroll" && (
        <>
          <path
            d="M12 28 C22 24 38 24 51 27 C46 31 31 32 14 33"
            stroke="#1d1914"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 21 C34 29 33 39 29 47"
            stroke="#9f3524"
            strokeWidth="2.9"
            strokeLinecap="round"
          />
          <path
            d="M27 39 L37 36"
            stroke="#1d1914"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}

      {motif === "house" && (
        <>
          <path
            d="M15 21 C26 19 42 19 49 23 C49 32 48 41 44 45 L35 44"
            stroke="#1d1914"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 20 C14 30 14 39 17 45 L25 45"
            stroke="#9f3524"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {motif === "palette" && (
        <>
          <path
            d="M31 11 C30 25 29 41 26 53"
            stroke="#1d1914"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M18 19 C22 17 24 23 19 25 C15 25 14 21 18 19 Z"
            fill="#1d1914"
          />
          <path
            d="M19 31 C23 29 25 35 20 37 C16 37 15 33 19 31 Z"
            fill="#9f3524"
          />
          <path
            d="M42 13 C46 27 45 41 40 50"
            stroke="#9f3524"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}

      {motif === "eye" && (
        <>
          <path
            d="M11 26 C21 15 41 16 53 27"
            stroke="#1d1914"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M15 31 C25 38 39 38 49 28"
            stroke="#1d1914"
            strokeWidth="2.9"
            strokeLinecap="round"
          />
          <circle cx="32" cy="27" r="4.2" fill="#9f3524" />
          <path
            d="M28 36 L25 50 C29 51 35 48 41 43"
            stroke="#1d1914"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {motif === "speech" && (
        <>
          <path
            d="M27 17 C33 11 42 12 41 21 C40 27 33 27 32 34 L31 53"
            stroke="#1d1914"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 32 C26 30 37 31 45 28"
            stroke="#9f3524"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

interface RosettaChronicleSectionProps {
  audioEnabled: boolean;
  onJumpToWork: () => void;
}

export function RosettaChronicleSection({
  audioEnabled,
  onJumpToWork,
}: RosettaChronicleSectionProps) {
  const [register, setRegister] = useState<ScriptRegister>("all");

  const selectRegister = (next: ScriptRegister) => {
    setRegister(next);
    if (audioEnabled) workshopAudio.playDialDetent();
  };

  return (
    <section
      id="chronicle"
      aria-labelledby="chronicle-heading"
      className="relative bg-[#f5efe3] border-t border-[#d8cab2] py-20 sm:py-28 px-5 sm:px-10 scroll-mt-10 overflow-hidden"
    >
      {/* Daylight carved diamond lattice echoing Nat Geo Ancient Egypt graphics in sunlit limestone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(138, 93, 20, 0.045) 0 1px, transparent 1px 44px), repeating-linear-gradient(-45deg, rgba(138, 93, 20, 0.045) 0 1px, transparent 1px 44px)",
        }}
      />

      <div className="relative z-10 max-w-[1220px] mx-auto space-y-12">
        {/* Section Header + Register Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#d4c4a8]">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                className="font-hieroglyph text-2xl sm:text-[26px] leading-none text-[#8a5d14] select-none"
                aria-hidden="true"
              >
                {"\u{13250}\u{133DE}\u{1309D}"}
              </span>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#8a5d14]">
                Rosetta Chronicle · Carved Stone to Living Papyrus
              </p>
            </div>
            <h2
              id="chronicle-heading"
              className="font-monument text-3xl sm:text-5xl font-bold text-[#1a1815] tracking-[0.03em] leading-[1.06]"
            >
              First carved to endure.
              <br className="hidden sm:inline" /> Then inked to run.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#4e463c] max-w-[58ch] leading-relaxed">
              Ancient Egyptian builders paired sacred stone geometry with swift{" "}
              <span className="font-semibold text-[#1a1815]">Hieratic</span> reed-ink on papyrus to run real granaries and irrigation. My engineering works the exact same way.
            </p>
          </div>

          {/* Script View Selector */}
          <div
            role="group"
            aria-label="Inspect script register"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#cbb99b] bg-[#fffcf6]/90 p-1 shadow-[0_8px_22px_rgba(45,32,12,0.06)] self-start lg:self-end"
          >
            {[
              { id: "all" as ScriptRegister, label: "All 3 Registers" },
              { id: "stone" as ScriptRegister, label: "Stone · Hieroglyphic" },
              { id: "papyrus" as ScriptRegister, label: "Papyrus · Hieratic" },
            ].map((tab) => {
              const active = register === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectRegister(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1a1815] text-[#faf6ee] font-semibold"
                      : "text-[#564e44] hover:text-[#1a1815] hover:bg-black/5"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Three Major Periods Daylight Bracket Arc */}
        <div className="rounded-2xl border border-[#d6c7ac] bg-[#fffcf6]/85 px-5 sm:px-8 py-5 shadow-[0_10px_28px_rgba(68,48,20,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ebe1cf]">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8a5d14]">
              Three Craft Periods · Origin Arc
            </span>
            <span className="font-essay italic text-xs sm:text-sm text-[#564e44]">
              Workshop Bench → Telemetric Audit → Full-Stack Architecture
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 relative">
            {DISCIPLINE_PERIODS.map((item, idx) => (
              <div
                key={item.period}
                className="relative flex flex-col gap-1 md:px-3"
              >
                <div className="hidden md:flex items-center gap-2 mb-1.5">
                  <span className="w-2.5 h-2.5 border border-[#8a5d14] bg-[#f5efe3] rotate-45 shrink-0" />
                  <span
                    className={`h-[1.5px] flex-1 ${
                      idx === 2 ? "bg-transparent" : "bg-[#c7b493]"
                    }`}
                  />
                </div>
                <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#9f3524] font-semibold">
                  {item.span}
                </p>
                <h3 className="font-monument text-lg font-bold text-[#1a1815] tracking-[0.03em]">
                  {item.period}
                </h3>
                <p className="font-sans text-xs text-[#564e44] leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Story Steles: NewGardiner Hieroglyphics + Hieratic Papyrus Ink + Live Engineering */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CHRONICLE_PLATES.map((plate) => (
            <article
              key={plate.no}
              className="rounded-3xl border border-[#d4c4a8] bg-[#fffcf6] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_32px_rgba(68,48,20,0.06)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#8a5d14] font-semibold">
                    Stele {plate.no} · {plate.eraTag}
                  </span>
                </div>

                <h3 className="font-monument text-2xl font-bold text-[#1a1815] leading-tight tracking-[0.02em]">
                  {plate.title}
                </h3>

                {/* 01: Carved Limestone NewGardiner Hieroglyph Register */}
                {register !== "papyrus" && (
                  <div className="rounded-2xl border border-[#dcd0ba] bg-[#f2ead9] px-4 py-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#6d4a11]">
                        Stone · NewGardiner Hieroglyphs
                      </span>
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#83786a]">
                        {plate.stoneCode}
                      </span>
                    </div>
                    <p
                      className="font-hieroglyph text-3xl sm:text-[34px] tracking-[0.18em] text-[#1a1815] leading-tight py-1"
                      aria-label={`Hieroglyphic inscription: ${plate.stoneGloss}`}
                    >
                      {plate.stoneGlyphs}
                    </p>
                    <p className="font-essay italic text-xs text-[#564e44]">
                      {plate.stoneGloss}
                    </p>
                  </div>
                )}

                {/* 02: Ruled Papyrus Hieratic Reed-Ink + Geometry Register */}
                {register !== "stone" && (
                  <div
                    className="rounded-2xl border border-[#d7c29f] px-4 py-3.5 space-y-2"
                    style={{
                      backgroundColor: "#f7eedb",
                      backgroundImage:
                        "repeating-linear-gradient(180deg, transparent 0 21px, rgba(159, 53, 36, 0.08) 21px 22px)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#9f3524] font-semibold">
                        Papyrus · Hieratic Reed Ink
                      </span>
                      <span className="font-mono-tech text-[9px] text-[#5e5244]">
                        {plate.geometryCaption}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1">
                      <div className="flex items-center gap-2.5">
                        {plate.hieraticMotifs.map((motif) => (
                          <div
                            key={motif}
                            className="w-12 h-12 rounded-xl border border-[#cfb894] bg-[#fbf5e8]/90 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(45,32,12,0.06)]"
                          >
                            <HieraticInkGlyph
                              motif={motif}
                              className="w-10 h-10"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Mini Rhind-style geometric surveyor rule */}
                      <svg
                        viewBox="0 0 84 44"
                        fill="none"
                        aria-hidden="true"
                        className="w-20 h-11 shrink-0 opacity-85"
                      >
                        <path
                          d="M6 37 L74 37 L74 9 Z"
                          stroke="#201c16"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M34 25 L34 37 M56 17 L56 37"
                          stroke="#9f3524"
                          strokeWidth="1.2"
                          strokeDasharray="2 2"
                        />
                        <circle cx="74" cy="9" r="2" fill="#9f3524" />
                      </svg>
                    </div>

                    <p className="font-essay italic text-xs text-[#4e4336]">
                      {plate.hieraticNote}
                    </p>
                  </div>
                )}

                {/* 03: Plain Decoded Thesis */}
                <div className="space-y-1.5 pt-1">
                  <p className="font-essay italic text-[15px] text-[#1a1815] leading-snug">
                    {plate.storyLead}
                  </p>
                  <p className="font-sans text-sm text-[#4a4339] leading-relaxed">
                    {plate.storyBody}
                  </p>
                </div>
              </div>

              <Link
                href={plate.linkHref}
                onMouseEnter={() => {
                  if (audioEnabled) workshopAudio.playDialDetent();
                }}
                className="pt-3 border-t border-[#e8decb] flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#1a1815] hover:text-[#8a5d14] transition-colors group"
              >
                <span>{plate.linkLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </article>
          ))}
        </div>

        {/* Lower Rosetta Translation Key Matrix */}
        <div className="rounded-3xl border border-[#cbb99b] bg-[#fffcf6]/95 p-5 sm:p-7 space-y-5 shadow-[0_14px_38px_rgba(45,32,12,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8a5d14]">
                Rosetta Stone Translation Key · Sign → Ink → Shipped System
              </p>
              <p className="font-sans text-xs sm:text-sm text-[#564e44] mt-0.5">
                How ancient architectural notation maps onto the five production systems below.
              </p>
            </div>
            <button
              type="button"
              onClick={onJumpToWork}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8a5d14]/40 bg-[#faf6ee] hover:bg-[#1a1815] hover:text-[#faf6ee] px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1a1815] transition-colors cursor-pointer"
            >
              Inspect All 5 Works ↓
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ROSETTA_KEY_CELLS.map((cell) => (
              <Link
                key={cell.gardiner}
                href={cell.href}
                onMouseEnter={() => {
                  if (audioEnabled) workshopAudio.playDialDetent();
                }}
                className="group rounded-2xl border border-[#e0d4be] bg-[#faf6ee]/80 hover:border-[#8a5d14] hover:bg-[#fffcf6] p-4 flex flex-col gap-3 transition-all duration-150"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8decb]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-hieroglyph text-2xl leading-none text-[#1a1815]">
                      {cell.glyph}
                    </span>
                    <span className="text-[#8a5d14] text-xs" aria-hidden="true">
                      →
                    </span>
                    <HieraticInkGlyph
                      motif={cell.hieratic}
                      className="w-7 h-7"
                    />
                  </div>
                  <span className="font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#83786a]">
                    {cell.gardiner}
                  </span>
                </div>

                <div>
                  <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#9f3524] font-semibold">
                    {cell.domain}
                  </p>
                  <p className="font-sans text-xs sm:text-sm font-medium text-[#1a1815] group-hover:text-[#8a5d14] mt-0.5 flex items-center justify-between gap-1">
                    <span>{cell.system}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
