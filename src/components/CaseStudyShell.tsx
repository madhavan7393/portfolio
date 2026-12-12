"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, Contrast, List, Plus, Zap } from "lucide-react";
import { ScrollIndex } from "./kokonutui/scroll-index";
import { HorrorCharacterSwap } from "@/components/carnival/HorrorCharacterSwap";
import { useTheme } from "./ThemeProvider";

export interface TocItem {
  id: string;
  num: string;
  label: string;
}

export interface ResearchAppendixItem {
  id: string;
  num: string;
  title: string;
}

interface CaseStudyShellProps {
  projectTitle: string;
  projectSub?: string;
  projectMeta?: string;
  brandAccent?: string;
  toc: TocItem[];
  researchItems?: ResearchAppendixItem[];
  tldrSummary?: {
    problem: string;
    role: string;
    keyDecision: string;
    outcome: string;
  };
  prevCase?: { href: string; title: string; tag: string };
  nextCase?: { href: string; title: string; tag: string };
  prevProject?: { href: string; title: string; subtitle: string };
  nextProject?: { href: string; title: string; subtitle: string };
  children: React.ReactNode;
}

export function CaseStudyShell({
  projectTitle,
  projectSub: projectSubProp,
  projectMeta,
  brandAccent = "#d96b34",
  toc,
  researchItems = [],
  tldrSummary,
  prevCase: prevCaseProp,
  nextCase: nextCaseProp,
  prevProject,
  nextProject,
  children,
}: CaseStudyShellProps) {
  const projectSub = projectSubProp ?? projectMeta ?? "";
  const prevCase =
    prevCaseProp ??
    (prevProject
      ? { href: prevProject.href, title: prevProject.title, tag: prevProject.subtitle }
      : undefined);
  const nextCase =
    nextCaseProp ??
    (nextProject
      ? { href: nextProject.href, title: nextProject.title, tag: nextProject.subtitle }
      : undefined);
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [researchOpen, setResearchOpen] = useState(false);
  const [activeId, setActiveId] = useState(toc[0]?.id ?? "");
  const [showTldr, setShowTldr] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
    const params = new URLSearchParams(window.location.search);
    if (params.get("auth") === "recruiter") {
      sessionStorage.setItem("case_study_unlocked", "1");
      setUnlocked(true);
    } else if (sessionStorage.getItem("case_study_unlocked") === "1") {
      setUnlocked(true);
    }
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    const allIds = [...toc.map((t) => t.id), ...researchItems.map((r) => r.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            if (researchItems.some((r) => r.id === entry.target.id)) {
              setResearchOpen(true);
            }
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc, researchItems]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row font-sans bg-white text-[#1F1A14]"
      style={{
        ["--case-brand" as string]: brandAccent,
        ["--font-monument" as string]: "var(--font-sans)",
        ["--bg" as string]: "#FFFFFF",
        ["--bg-elevated" as string]: "#FAF8F4",
        ["--bg-card" as string]: "#FAF8F4",
        ["--surface" as string]: "#FAF8F4",
        ["--fg" as string]: "#1F1A14",
        ["--fg-muted" as string]: "#5C5245",
        ["--card" as string]: "#FAF8F4",
        ["--border" as string]: "#E6DEC9",
        ["--border-strong" as string]: "#D0C5AE",
        ["--glass" as string]: "rgba(255, 255, 255, 0.9)",
      }}
    >
      {/* Persistent Left Sticky Monolith Rail */}
      <aside className="hidden lg:flex flex-col justify-between w-[248px] shrink-0 sticky top-0 h-screen border-r border-[var(--border)] bg-[var(--bg)] px-6 py-7 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between gap-2 mb-8">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-strong)] font-mono-tech text-[10px] tracking-[0.16em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </Link>
          </div>

          <div className="mb-7 pb-5 border-b border-[var(--border)]">
            <p className="font-serif-display text-2xl text-[var(--fg)]">
              {projectTitle}
            </p>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)] mt-1">
              {projectSub}
            </p>
          </div>

          <nav aria-label="Case study index" className="space-y-1">
            {toc.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`w-full text-left flex items-center gap-2.5 py-1.5 pl-3 text-xs border-l-2 transition cursor-pointer ${isActive
                    ? "border-[var(--accent)] font-semibold text-[var(--fg)]"
                    : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                >
                  <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                    {item.num}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {researchItems.length > 0 && (
            <div className="mt-7 pt-5 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={() => setResearchOpen((v) => !v)}
                className="w-full flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)] hover:text-[var(--fg)] transition cursor-pointer"
              >
                <span>Research &amp; Process</span>
                <Plus
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${researchOpen ? "rotate-45 text-[var(--accent)]" : ""
                    }`}
                />
              </button>
              {researchOpen && (
                <div className="mt-3 space-y-1.5 pl-3 border-l border-[var(--border)]">
                  {researchItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpTo(item.id)}
                        className={`w-full text-left flex items-center gap-2 py-1 text-xs transition cursor-pointer ${isActive
                          ? "text-[var(--fg)] font-semibold"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                          }`}
                      >
                        <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                          {item.num}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-[var(--border)] space-y-2">
          <a
            href="/Madhavan_Chandran_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)] hover:text-[var(--accent)] transition"
          >
            CV / Résumé PDF ↗
          </a>
        </div>
      </aside>

      {/* Mobile Sticky Top Header */}
      <div className="lg:hidden sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-md px-4 py-3 flex items-center justify-between gap-2">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[var(--border-strong)]"
        >
          <ArrowLeft className="w-3 h-3" /> Back
        </Link>
        <span className="font-serif-display text-lg truncate">{projectTitle}</span>
        <span className="w-12" />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 relative">
        <ScrollIndex
          items={[
            ...toc.map((t) => ({ id: t.id, num: t.num, label: t.label })),
            ...researchItems.map((r) => ({ id: r.id, num: r.num, label: r.title })),
          ]}
          activeId={activeId}
          onSelect={jumpTo}
          accentColor={brandAccent}
        />
        {authChecked && !unlocked && (
          <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 backdrop-blur-md p-4">
              <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#3B1E1E] bg-[#0B0808]/95 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.96)] space-y-5">
                <div className="space-y-2">
                  <p className="font-rye text-[11px] uppercase tracking-[0.22em] text-[#FF2E26]">
                    Protected Case Study
                  </p>
                  <h2 className="font-spirax text-3xl leading-[1.12] text-white">{projectTitle}</h2>
                  <p className="text-sm leading-[1.65] text-[#E4E4E7]">
                    Enter the password to view this case study. Once unlocked, all case studies
                    remain open for your session.
                  </p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (passwordInput.trim() === "free") {
                      sessionStorage.setItem("case_study_unlocked", "1");
                      setUnlocked(true);
                      setPasswordError("");
                    } else {
                      setPasswordError("Incorrect password. Please try again.");
                    }
                  }}
                  className="space-y-3"
                >
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    placeholder="Enter password"
                    autoFocus
                    className="w-full rounded-xl border border-[#3B1E1E] bg-[#140D0D] px-4 py-2.5 text-sm text-white placeholder:text-[#7F7575] outline-none focus:border-[#FF2E26] transition-colors"
                  />
                  {passwordError && (
                    <p className="font-mono-tech text-xs text-[#FF2E26]">{passwordError}</p>
                  )}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Link
                      href="/#booths"
                      className="px-4 py-2 rounded-full border border-[#3B1E1E] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white hover:border-[#FF2E26]/60 transition-colors"
                    >
                      Back
                    </Link>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-[#DC2626] text-white font-mono-tech text-[11px] uppercase tracking-[0.14em] font-semibold hover:bg-[#FF2E26] transition-colors cursor-pointer"
                    >
                      Unlock Case Study
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Character 7: Appears at Bottom-Right Screen Edge ONLY When Wrong Password Is Entered */}
            {passwordError && (
              <div className="fixed bottom-0 right-2 md:right-4 lg:right-10 z-[60] w-44 sm:w-52 md:w-[420px] lg:w-[560px] pointer-events-none">
                <img
                  src="/assets/carnival/characterhover7.webp"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto object-contain drop-shadow-[0_0_28px_rgba(255,46,38,0.5)]"
                />
              </div>
            )}
          </>
        )}

        {/* 30s Brief Overlay */}
        {showTldr && tldrSummary && (
          <div className="sticky top-16 z-20 mx-auto max-w-[1000px] px-5 pt-4">
            <div className="border border-[var(--accent)] bg-[var(--bg)] shadow-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  01 // Friction
                </p>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {tldrSummary.problem}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  02 // Role
                </p>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {tldrSummary.role}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  03 // Architecture
                </p>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {tldrSummary.keyDecision}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  04 // Impact
                </p>
                <p className="text-xs leading-relaxed font-medium text-[var(--fg)]">
                  {tldrSummary.outcome}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-[1020px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
          {children}

          {(prevCase || nextCase) && (
            <div className="mt-20 pt-10 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--border)] border border-[var(--border)]">
              {prevCase ? (
                <Link
                  href={prevCase.href}
                  className="group p-6 bg-[var(--bg)] hover:bg-[var(--bg-elevated)] transition"
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3" /> PREV // {prevCase.tag}
                  </p>
                  <p className="font-serif-display text-3xl mt-2 group-hover:text-[var(--accent)] transition">
                    {prevCase.title}
                  </p>
                </Link>
              ) : (
                <div className="bg-[var(--bg)]" />
              )}

              {nextCase && (
                <Link
                  href={nextCase.href}
                  className="group p-6 bg-[var(--bg)] hover:bg-[var(--bg-elevated)] transition text-right"
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] inline-flex items-center gap-1.5">
                    NEXT // {nextCase.tag} <ArrowRight className="w-3 h-3" />
                  </p>
                  <p className="font-serif-display text-3xl mt-2 group-hover:text-[var(--accent)] transition">
                    {nextCase.title}
                  </p>
                </Link>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
