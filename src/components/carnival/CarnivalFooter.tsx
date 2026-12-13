"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "motion/react";
import { Calendar, Check, Copy } from "lucide-react";
import { TextRoll } from "@/components/ui/text-roll";
import { FallingPropsPhysics, type FallingPropItem } from "@/components/carnival/FallingPropsPhysics";

interface CarnivalFooterProps {
  onReplayGate?: () => void;
}

const FALLING_PROPS: FallingPropItem[] = [
  { src: "/assets/carnival/prop1.webp", alt: "XVII The Star Tarot Card", size: 78 },
  { src: "/assets/carnival/prop2.webp", alt: "Cracked Porcelain Mask", size: 82 },
  { src: "/assets/carnival/prop3.webp", alt: "Antique Pocket Watch", size: 80 },
  { src: "/assets/carnival/prop4.webp", alt: "Weathered Carnival Ball", size: 86 },
  { src: "/assets/carnival/prop5.webp", alt: "Carnival Prop 5", size: 80 },
  { src: "/assets/carnival/prop6.webp", alt: "Carnival Prop 6", size: 80 },
  { src: "/assets/carnival/prop7.webp", alt: "Carnival Prop 7", size: 82 },
  { src: "/assets/carnival/prop8.webp", alt: "Carnival Prop 8", size: 80 },
  { src: "/assets/carnival/prop9.webp", alt: "Carnival Prop 9", size: 80 },
  { src: "/assets/carnival/prop10.webp", alt: "Carnival Prop 10", size: 80 },
  { src: "/assets/carnival/prop11.webp", alt: "Cracked Vintage Clown Horn", size: 78 },
  { src: "/assets/carnival/prop12.webp", alt: "Rusty Skeleton Key", size: 76 },
  { src: "/assets/carnival/prop13.webp", alt: "Torn Carnival Admission Ticket", size: 78 },
  { src: "/assets/carnival/prop14.webp", alt: "Antique Brass Monocle", size: 76 },
  { src: "/assets/carnival/prop15.webp", alt: "Miniature Wind-Up Tin Drum", size: 80 },
  { src: "/assets/carnival/prop16.webp", alt: "Burnt Wax Candle Stub", size: 76 },
  { src: "/assets/carnival/prop17.webp", alt: "Antique Brass Handbell", size: 78 },
  { src: "/assets/carnival/prop18.webp", alt: "Aged Bone Carnival Dice", size: 74 },
  { src: "/assets/carnival/prop19.webp", alt: "Broken Marionette Crossbar", size: 80 },
  { src: "/assets/carnival/prop20.webp", alt: "Tarnished Brass Compass", size: 78 },
];

export function CarnivalFooter(_props: CarnivalFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { amount: 0.2 });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [boothEscaped, setBoothEscaped] = useState(false);
  const [githubActivity, setGithubActivity] = useState<{ data?: number[] }>({});

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("carnival_booth_escaped") === "1") {
      setBoothEscaped(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/github-activity")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && json?.data?.length) {
          setGithubActivity({ data: json.data });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("madhavan7393@gmail.com");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative w-full overflow-x-clip bg-transparent text-[var(--c-ink)] pt-16 sm:pt-24 pb-28 sm:pb-36 px-5 sm:px-8"
    >
      {/* Real 2D Matter.js Gravity + Bounce + Throw Physics Sandbox (Auto-Drops & Replays on Scroll) */}
      <FallingPropsPhysics items={FALLING_PROPS} active={isInView} />

      {/* 2-Column Stage: Left CTA + GitHub | Right Automaton Booth (z-30 keeps buttons clickable above z-20 physics) */}
      <div className="relative z-30 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-12 lg:gap-16 items-end pointer-events-none">
        {/* Left: Contact Booth CTAs, Clean Socials & Compact GitHub Contributions */}
        <div className="space-y-6 pb-16 sm:pb-24 text-center lg:text-left">
          <div className="space-y-3">
            <p className="font-rye text-[11px] uppercase tracking-[0.22em] text-[var(--c-accent)]">
              Final Act · Contact Booth
            </p>
            <h2 className="font-spirax text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] text-[var(--c-ink)]">
              Say <span className="text-[var(--c-accent)]">Hello.</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--c-body)] max-w-[42ch] mx-auto lg:mx-0">
              Drop me a message if you are building something ambitious or want to explore
              working together.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pointer-events-auto">
            <a
              href="https://calendly.com/madhavan7393/15-minute-google-meet"
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[44px] px-5 inline-flex items-center gap-2 rounded-full bg-[var(--c-btn)] text-[#FAF7F2] hover:bg-[var(--c-accent)] text-sm font-semibold transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <TextRoll>Schedule Call</TextRoll>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy madhavan7393@gmail.com to clipboard"
              className={`min-h-[44px] min-w-[220px] px-4 inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors cursor-pointer ${
                copiedEmail
                  ? "border-[var(--c-accent)] bg-[var(--c-accent)] text-[#080606]"
                  : "border-[var(--c-border)] bg-[#100B0B] text-[var(--c-ink)] hover:border-[var(--c-accent)]"
              }`}
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0 text-[var(--c-accent)]" aria-hidden="true" />
                  <span>madhavan7393@gmail.com</span>
                </>
              )}
            </button>
          </div>

          {/* Clean Social Row (No Résumé PDF or Replay Gate) */}
          <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[var(--c-ink)] pointer-events-auto">
            <a
              href="https://www.behance.net/madhavan7393"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[15px] font-bold tracking-tight hover:text-[var(--c-accent)] transition-colors"
            >
              Bēhance
            </a>
            <a
              href="https://madhavan7393.medium.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group font-serif text-[15px] font-bold tracking-tight hover:text-[var(--c-accent)] transition-colors"
            >
              <TextRoll>Medium</TextRoll>
            </a>
            <a
              href="https://www.linkedin.com/in/madhavan7393/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-[var(--c-accent)] transition-colors"
            >
              <TextRoll className="font-sans text-[15px] font-bold tracking-tight">Linked</TextRoll>
              <span className="inline-flex items-center justify-center rounded-[3px] bg-[var(--c-ink)] text-[#080606] font-sans text-[12px] font-extrabold leading-none px-1 py-0.5">
                in
              </span>
            </a>
          </div>

          {/* Full-Size GitHub Contributions Widget */}
          <div className="w-full max-w-[540px] mx-auto lg:mx-0 rounded-2xl border border-[var(--c-border)] bg-[#0C0909] p-3.5 sm:p-4 space-y-2.5 text-left">
            <p className="font-mono-tech text-[11px] text-[var(--c-muted)]">
              <span className="font-semibold text-[var(--c-ink)]">
                {(githubActivity.data?.reduce((a, b) => a + b, 0) ?? 0).toLocaleString()}
              </span>{" "}
              contributions in the last year
            </p>
            <div
              className="grid gap-[2px] sm:gap-[2.5px] w-full pb-0.5"
              style={{
                gridTemplateRows: "repeat(7, minmax(0, 1fr))",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
              }}
              aria-label="GitHub contribution activity grid"
            >
              {(githubActivity.data ?? Array.from({ length: 371 }, () => 0)).map((count, idx) => {
                const color =
                  count === 0
                    ? "#1B1212"
                    : count <= 2
                      ? "#541616"
                      : count <= 5
                        ? "#8E1A18"
                        : count <= 10
                          ? "#C6221D"
                          : "#FF2E26";
                return (
                  <div
                    key={idx}
                    title={`${count} contribution${count === 1 ? "" : "s"}`}
                    className="aspect-square w-full rounded-[2px]"
                    style={{ backgroundColor: color }}
                  />
                );
              })}
            </div>
          </div>

          <p className="font-mono-tech text-[11px] text-[var(--c-muted)]">
            Designed, Debated &amp; Built with AI in Google Antigravity
          </p>
        </div>

        {/* Right: Transparent-Cutout Automaton Booth + Eerie Warning Whisper */}
        <div className="flex flex-col items-center lg:items-end gap-4 pb-12 sm:pb-16">
          {boothEscaped ? (
            <div className="relative w-[290px] sm:w-[330px] aspect-[1481/2290] select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.92)]">
              <img
                src="/assets/carnival/booth-cutout.webp"
                alt="Empty antique mechanical fortune-teller booth"
                loading="lazy"
                className="pointer-events-none relative z-0 h-full w-full object-contain"
              />
              <div className="absolute left-[18.92%] right-[18.85%] top-[24.53%] bottom-[35.33%] z-10 overflow-hidden rounded-sm bg-[#070505] shadow-[inset_0_0_26px_rgba(0,0,0,0.95)]" />
            </div>
          ) : (
            <Link
              href="/do-not-enter"
              aria-label="Step inside the Automaton booth"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("carnival_404_msg", "silent");
                }
              }}
              className="pointer-events-auto block relative w-[290px] sm:w-[330px] aspect-[1481/2290] select-none cursor-pointer drop-shadow-[0_30px_60px_rgba(0,0,0,0.92)]"
            >
              <img
                src="/assets/carnival/booth-cutout.webp"
                alt="Antique mechanical fortune-teller booth"
                loading="lazy"
                className="pointer-events-none relative z-0 h-full w-full object-contain"
              />

              <div className="absolute left-[18.92%] right-[18.85%] top-[24.53%] bottom-[35.33%] z-10 overflow-hidden rounded-sm bg-[#070505] shadow-[inset_0_0_26px_rgba(0,0,0,0.95)]">
                <video
                  src="/assets/carnival/automaton-idle.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  className="h-full w-full object-cover object-top scale-[1.28]"
                />
              </div>
            </Link>
          )}

          {boothEscaped ? (
            <Link
              href="/do-not-enter"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("carnival_404_msg", "escaped");
                }
              }}
              className="pointer-events-auto w-[290px] sm:w-[330px] text-center font-spirax text-lg sm:text-xl tracking-[0.03em] text-[var(--c-accent)] drop-shadow-[0_0_18px_rgba(255,46,38,0.35)] hover:text-white transition-colors"
            >
              Looking for me?
            </Link>
          ) : (
            <Link
              href="/do-not-enter"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("carnival_404_msg", "silent");
                }
              }}
              className="pointer-events-auto w-[290px] sm:w-[330px] text-center font-spirax text-lg sm:text-xl tracking-[0.03em] text-[var(--c-accent)] drop-shadow-[0_0_18px_rgba(255,46,38,0.35)] hover:text-white transition-colors"
            >
              Don&apos;t Click Again
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
