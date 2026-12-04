"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Volume2, VolumeX } from "lucide-react";
import { HomeCategory } from "./Navbar";
import { MonumentWorldHero } from "./MonumentWorldHero";
import { RosettaChronicleSection } from "./RosettaChronicleSection";
import { SHIPPED_CARDS } from "./CaseStudyArchiveBox";
import { MotionGallery } from "./MotionGallery";
import { KuralSovPlayground } from "./KuralSovPlayground";
import { MavantaThemePlayground } from "./MavantaThemePlayground";
import { BladePluginExplorer } from "./BladePluginExplorer";
import { VisualsGallery } from "./VisualsGallery";
import { workshopAudio } from "@/lib/workshopAudio";

type DockSection = "stone" | "inside" | "chronicle" | "work" | "lab";

export function HomeClient() {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activeDock, setActiveDock] = useState<DockSection>("stone");
  const [appendixTab, setAppendixTab] = useState<HomeCategory | null>("experiments");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const lab = document.getElementById("live-lab");
      const work = document.getElementById("work-archive");
      const chronicle = document.getElementById("chronicle");
      const mon = document.getElementById("monument");
      const vh = window.innerHeight;
      if (lab && lab.getBoundingClientRect().top < vh * 0.45) {
        setActiveDock("lab");
        return;
      }
      if (work && work.getBoundingClientRect().top < vh * 0.45) {
        setActiveDock("work");
        return;
      }
      if (chronicle && chronicle.getBoundingClientRect().top < vh * 0.55) {
        setActiveDock("chronicle");
        return;
      }
      if (mon) {
        const rect = mon.getBoundingClientRect();
        const total = Math.max(rect.height - vh, 1);
        const p = Math.max(0, Math.min(1, -rect.top / total));
        if (p > 0.2) {
          setActiveDock("inside");
        } else {
          setActiveDock("stone");
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    workshopAudio.setEnabled(next);
  };

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (audioEnabled) workshopAudio.playDialDetent();
  };

  const scrollToStagePct = (pct: number) => {
    const el = document.getElementById("monument");
    if (!el) return;
    const absTop = el.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(el.offsetHeight - window.innerHeight, 1);
    window.scrollTo({ top: absTop + total * pct, behavior: "smooth" });
    if (audioEnabled) workshopAudio.playDialDetent();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("madhavan7393@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = "mailto:madhavan7393@gmail.com";
    }
  };

  return (
    <div
      className="min-h-screen bg-[#faf6ee] text-[#1a1815] pb-24"
      style={
        {
          "--bg": "#faf6ee",
          "--bg-elevated": "#f3eadb",
          "--bg-card": "#fffcf6",
          "--fg": "#1a1815",
          "--fg-muted": "#564e44",
          "--fg-subtle": "#83786a",
          "--border": "rgba(138, 93, 20, 0.18)",
          "--border-strong": "rgba(138, 93, 20, 0.34)",
          "--accent": "#8a5d14",
          "--accent-soft": "rgba(138, 93, 20, 0.1)",
        } as React.CSSProperties
      }
    >
      {/* =================================================================== */}
      {/* STAGES 1–2 · CREAM STONE PLINTH -> LIMESTONE COMPASS HALL           */}
      {/* =================================================================== */}
      <MonumentWorldHero
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onJumpToChronicle={() => scrollToId("chronicle")}
        onJumpToWork={() => scrollToId("work-archive")}
        onJumpToLab={() => scrollToId("live-lab")}
      />

      {/* =================================================================== */}
      {/* STAGE 2.5 · DAYLIGHT ROSETTA CHRONICLE (NEWGARDINER + HIERATIC INK) */}
      {/* =================================================================== */}
      <RosettaChronicleSection
        audioEnabled={audioEnabled}
        onJumpToWork={() => scrollToId("work-archive")}
      />

      {/* =================================================================== */}
      {/* STAGE 3 · PURE SUNLIT SELECTED WORKS GALLERY (FIVE SYSTEMS)         */}
      {/* =================================================================== */}
      <section
        id="work-archive"
        className="bg-[#faf6ee] border-t border-[#d8cab2] py-20 sm:py-28 px-5 sm:px-10 scroll-mt-10"
      >
        <div className="max-w-[1220px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#d8cab2]">
            <div className="space-y-2">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#8a5d14]">
                Selected Works · Five Distinct Worlds
              </p>
              <h2 className="font-monument text-3xl sm:text-5xl font-bold text-[#1a1815] tracking-[0.03em] leading-[1.06]">
                Things I designed &amp; engineered.
              </h2>
            </div>
            <p className="font-sans text-sm sm:text-base text-[#564e44] max-w-[44ch]">
              Real software running in hospitals, agricultural mandis, engineering cohorts, kirana stores, and families’ homes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {SHIPPED_CARDS.map((card, i) => (
              <Link
                key={card.no}
                href={card.href}
                onMouseEnter={() => {
                  if (audioEnabled) workshopAudio.playDialDetent();
                }}
                className={`group rounded-3xl border border-[#d8cab2] bg-[#fffcf6] hover:border-[#8a5d14] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_10px_28px_rgba(68,48,20,0.05)] hover:shadow-[0_22px_48px_rgba(68,48,20,0.12)] transition-all duration-200 hover:-translate-y-1 ${i < 2 ? "md:col-span-3" : "md:col-span-2"
                  }`}
              >
                <div
                  className="rounded-2xl p-5 text-white flex flex-col justify-between gap-6 min-h-[156px]"
                  style={{ background: card.gradient }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-white/80">
                      {card.no} · {card.tag}
                    </span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.1em] text-white/90">
                      {card.worldFeel}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-monument text-2xl sm:text-[26px] font-bold leading-tight text-white">
                      {card.title}
                    </h3>
                    <p
                      className="font-monument text-2xl sm:text-3xl font-bold leading-none shrink-0"
                      style={{ color: card.accentHex }}
                    >
                      {card.stat}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8a5d14]">
                      {card.company} — {card.statLabel}
                    </p>
                    <p className="font-sans text-sm text-[#4a4339] leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#e8decb] flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#1a1815] group-hover:text-[#8a5d14] transition-colors">
                    <span>Open Dossier</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* STAGE 4 · BRIGHT CREAM INTERACTIVE LAB & VISUAL STUDIES             */}
      {/* =================================================================== */}
      <section
        id="live-lab"
        className="bg-[#f3eadb] border-t border-[#d8cab2] py-20 px-5 sm:px-10 scroll-mt-10"
      >
        <div className="max-w-[1220px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#d2c2a7]">
            <div className="space-y-2">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#8a5d14]">
                Live Bench · Interactive Toys &amp; Studies
              </p>
              <h2 className="font-monument text-3xl sm:text-4xl font-bold text-[#1a1815] tracking-[0.03em]">
                Inspect the code &amp; visual craft
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
              {[
                { id: "experiments", label: "Live Engines [03]" },
                { id: "motion", label: "Motion [05]" },
                { id: "visuals", label: "Plates [12]" },
              ].map((t) => {
                const active = appendixTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setAppendixTab((prev) =>
                        prev === t.id ? null : (t.id as HomeCategory)
                      );
                      if (audioEnabled) workshopAudio.playDialDetent();
                    }}
                    className={`rounded-full px-4 py-2 border transition-colors cursor-pointer ${active
                      ? "bg-[#1a1815] text-[#faf6ee] border-[#1a1815] font-semibold"
                      : "border-[#c7b79a] bg-[#fffcf6] text-[#564e44] hover:border-[#8a5d14] hover:text-[#1a1815]"
                      }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {appendixTab === "experiments" && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-[#d6c6ab] bg-[#fffcf6] p-6 sm:p-8 space-y-6 shadow-[0_12px_32px_rgba(68,48,20,0.05)]">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#e8decb] pb-4">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8a5d14]">
                      Experiment 01 · Indian Linguistics
                    </span>
                    <h3 className="font-monument text-2xl sm:text-3xl text-[#1a1815] mt-1">
                      Kural 3D AAC — Tamil Subject–Object–Verb Engine
                    </h3>
                  </div>
                  <Link
                    href="/experiments/kural-aac"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8a5d14] hover:underline"
                  >
                    Open Full Lab →
                  </Link>
                </div>
                <KuralSovPlayground />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <MavantaThemePlayground />
                <BladePluginExplorer />
              </div>
            </div>
          )}

          {appendixTab === "motion" && <MotionGallery />}
          {appendixTab === "visuals" && <VisualsGallery />}
        </div>
      </section>

      {/* =================================================================== */}
      {/* DAYLIGHT GALLERY FOOTER                                             */}
      {/* =================================================================== */}
      <footer className="bg-[#faf6ee] border-t border-[#d8cab2] py-12 px-5 sm:px-10">
        <div className="max-w-[1220px] mx-auto space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 font-essay italic text-sm text-[#564e44]">
            <span>
              Built from endurance cinema, honest mechanical craft, and real Indian field research.
            </span>
            <span className="font-mono-tech not-italic text-[10px] uppercase tracking-[0.18em] text-[#8a5d14]">
              Chennai · 13.0827° N
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-[#e5dac6] font-mono-tech text-[11px] uppercase tracking-[0.12em]">
            <span className="text-[#83786a]">© 2027 Madhavan Chandran</span>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 text-[#1a1815] hover:text-[#8a5d14] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-[#8a5d14]" />
                    <span>madhavan7393@gmail.com</span>
                  </>
                )}
              </button>

              <a
                href="https://calendly.com/madhavan7393"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#8a5d14] hover:underline"
              >
                Schedule Call <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="/Madhavan_Chandran_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#564e44] hover:text-[#1a1815]"
              >
                Résumé ↗
              </a>
              <a
                href="https://www.linkedin.com/in/madhavan7393/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#564e44] hover:text-[#1a1815]"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://www.behance.net/madhavan7393"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#564e44] hover:text-[#1a1815]"
              >
                Behance ↗
              </a>
              <a
                href="https://aac.mavanta.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#564e44] hover:text-[#1a1815]"
              >
                Kural AAC ↗
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* FLOATING BOTTOM DAYLIGHT GLASS DOCK                                 */}
      {/* =================================================================== */}
      <div className="fixed bottom-4 inset-x-0 z-50 px-4 pointer-events-none flex items-center justify-center">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label="Toggle tactile mechanical audio"
          className={`pointer-events-auto hidden md:flex fixed bottom-5 left-6 w-11 h-11 rounded-full border items-center justify-center backdrop-blur-xl transition-colors cursor-pointer ${audioEnabled
            ? "border-[#8a5d14] bg-[#8a5d14]/15 text-[#8a5d14]"
            : "border-[#c9b99c]/75 bg-[#fffcf6]/88 text-[#564e44] hover:text-[#1a1815] shadow-[0_8px_24px_rgba(45,32,12,0.1)]"
            }`}
        >
          {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <nav
          aria-label="Primary sections"
          className="pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-full border border-[#c9b99c]/75 bg-[#fffcf6]/88 backdrop-blur-2xl px-2.5 sm:px-3.5 py-2 shadow-[0_14px_38px_rgba(45,32,12,0.14),inset_0_1px_0_rgba(255,255,255,0.92)]"
        >
          {[
            { id: "stone" as DockSection, label: "Stone", onClick: () => scrollToStagePct(0), desktopOnly: false },
            { id: "inside" as DockSection, label: "Inside Stone", onClick: () => scrollToStagePct(0.62), desktopOnly: false },
            { id: "chronicle" as DockSection, label: "Chronicle", onClick: () => scrollToId("chronicle"), desktopOnly: false },
            { id: "work" as DockSection, label: "Work", onClick: () => scrollToId("work-archive"), desktopOnly: false },
            { id: "lab" as DockSection, label: "Lab", onClick: () => scrollToId("live-lab"), desktopOnly: true },
          ].map((item) => {
            const isActive = activeDock === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`${item.desktopOnly ? "hidden sm:inline-flex " : ""
                  }rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${isActive
                    ? "bg-[#1a1815] text-[#faf6ee] font-semibold"
                    : "text-[#564e44] hover:text-[#1a1815] hover:bg-black/5"
                  }`}
              >
                {item.label}
              </button>
            );
          })}

          <span className="h-5 w-px bg-[#d6c6ab] mx-1" aria-hidden="true" />

          <a
            href="/Madhavan_Chandran_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#8a5d14] hover:bg-[#734c0e] text-[#fffcf6] px-3.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors"
          >
            Résumé <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </div>
  );
}
