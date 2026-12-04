"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, Contrast, List, Plus, Zap } from "lucide-react";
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
  projectSub: string;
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
  children: React.ReactNode;
}

export function CaseStudyShell({
  projectTitle,
  projectSub,
  brandAccent = "#d96b34",
  toc,
  researchItems = [],
  tldrSummary,
  prevCase,
  nextCase,
  children,
}: CaseStudyShellProps) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [researchOpen, setResearchOpen] = useState(false);
  const [activeId, setActiveId] = useState(toc[0]?.id ?? "");
  const [showTldr, setShowTldr] = useState(false);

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
      className="min-h-screen flex flex-col lg:flex-row font-sans"
      style={{
        ["--case-brand" as string]: brandAccent,
        ["--font-monument" as string]: "var(--font-sans)",
      }}
    >
      {/* Persistent Left Sticky Monolith Rail */}
      {sidebarOpen ? (
        <aside className="hidden lg:flex flex-col justify-between w-[248px] shrink-0 sticky top-0 h-screen border-r border-[var(--border)] bg-[var(--bg)] px-6 py-7 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between gap-2 mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-strong)] font-mono-tech text-[10px] tracking-[0.16em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
              >
                <ArrowLeft className="w-3 h-3" />
                EXHIBITION
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                title="Collapse index"
                className="w-7 h-7 border border-[var(--border)] flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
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
      ) : (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="hidden lg:inline-flex fixed top-5 left-5 z-30 items-center gap-2 px-3 py-2 border border-[var(--border-strong)] bg-[var(--glass)] backdrop-blur-md font-mono-tech text-[10px] tracking-[0.14em] uppercase hover:border-[var(--accent)] transition cursor-pointer"
        >
          <List className="w-3.5 h-3.5" />
          INDEX
        </button>
      )}

      {/* Mobile Sticky Top Header */}
      <div className="lg:hidden sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-md px-4 py-3 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[var(--border-strong)]"
        >
          <ArrowLeft className="w-3 h-3" /> HOME
        </Link>
        <span className="font-serif-display text-lg truncate">{projectTitle}</span>
        <button
          type="button"
          onClick={toggleTheme}
          className="px-2 py-1 border border-[var(--border-strong)] font-mono-tech text-[10px] uppercase"
          aria-label="Toggle theme"
        >
          <Contrast className="w-3.5 h-3.5 text-[var(--accent)]" />
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 relative">
        {/* Top-right floating museum tools */}
        <div className="hidden lg:flex fixed top-5 right-6 z-30 items-center gap-2">
          {tldrSummary && (
            <button
              type="button"
              onClick={() => setShowTldr((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition cursor-pointer ${showTldr
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-strong)] bg-[var(--glass)] hover:border-[var(--accent)]"
                }`}
            >
              <Zap className="w-3 h-3" />
              {showTldr ? "CLOSE 30s BRIEF" : "30s BRIEF"}
            </button>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--glass)] backdrop-blur-md font-mono-tech text-[10px] tracking-[0.14em] uppercase hover:border-[var(--accent)] transition cursor-pointer"
          >
            <Contrast className="w-3 h-3 text-[var(--accent)]" />
            {theme === "dark" ? "BASALT" : "COTTON"}
          </button>
        </div>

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
