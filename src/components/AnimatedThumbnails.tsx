"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";

const PORTAL_VIEWS = [
  {
    id: "therapist",
    label: "Therapist Cockpit",
    accent: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30",
    metric: "82% faster session notes",
    title: "Asymmetric Split-Column Note Engine",
    rows: [
      { k: "Active SMART Goal", v: "Expressive 2-word phrases · 78%" },
      { k: "Groq Whisper Dictation", v: "₹0.14 / session · Auto-linked" },
      { k: "Mood Trend", v: "Positive · Caregiver copy ready" },
    ],
  },
  {
    id: "frontdesk",
    label: "Front Desk GST",
    accent: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    metric: "100% SAC 999312 compliance",
    title: "Dual-Stream Billing & Triple-Lock QR",
    rows: [
      { k: "Therapy Stream", v: "BOS-2026-014 · Exempt (0% GST)" },
      { k: "Retail Stream", v: "INV-2026-009 · 12% CGST+SGST" },
      { k: "Attendance Lock", v: "15s JWT QR + ≤15m GPS" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile AI Core",
    accent: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    metric: "6,040+ LOC conversational UI",
    title: "Zero-Menu Handheld Omni-Controller",
    rows: [
      { k: "Voice Prompt", v: "“Book Aarav speech tomorrow 4pm”" },
      { k: "Vector Report", v: "jsPDF in <5ms · WhatsApp Share" },
      { k: "Haptics", v: "Tactile success feedback on tap" },
    ],
  },
  {
    id: "owner",
    label: "Owner Suite",
    accent: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
    metric: "780ms load · 78% less egress",
    title: "Multi-Tenant White-Label Intelligence",
    rows: [
      { k: "Data Sovereignty", v: "Mumbai ap-south-1 · DPDP 2023" },
      { k: "Assessments", v: "69 clinical scoring schemas" },
      { k: "Dual Store Mode", v: "POS vs Audit margin lock" },
    ],
  },
];

export function MavantaRoleThumbnail() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % PORTAL_VIEWS.length);
    }, 3200);
    return () => clearInterval(t);
  }, [paused]);

  const active = PORTAL_VIEWS[idx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full h-full min-h-[290px] rounded-2xl border border-[var(--border)] bg-gradient-to-br from-emerald-950/[0.04] via-[var(--bg-elevated)] to-violet-950/[0.06] p-4 sm:p-5 flex flex-col justify-between overflow-hidden"
    >
      {/* Top live portal tabs */}
      <div className="flex flex-wrap items-center gap-1.5 z-10">
        {PORTAL_VIEWS.map((view, i) => (
          <button
            key={view.id}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIdx(i);
            }}
            className={`px-2.5 py-1 rounded-full font-mono-tech text-[10px] border transition cursor-pointer ${
              idx === i
                ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] shadow-xs"
                : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>

      {/* Animated preview card */}
      <div className="my-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-md transition-all duration-300">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech border ${active.accent}`}
          >
            <Activity className="w-3 h-3 animate-pulse" />
            {active.metric}
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--fg-subtle)]">
            RLS Isolated
          </span>
        </div>

        <p className="text-sm font-semibold mb-2.5">{active.title}</p>

        <div className="space-y-2">
          {active.rows.map((r) => (
            <div
              key={r.k}
              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[11px]"
            >
              <span className="text-[var(--fg-muted)] font-mono-tech truncate">{r.k}</span>
              <span className="font-medium text-right truncate">{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle footer badge */}
      <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--fg-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          2,120+ Commits · 88k+ LOC
        </span>
        <span className="text-[10px] opacity-75">Tap role to preview</span>
      </div>
    </div>
  );
}

const TNAU_STEPS = [
  {
    step: "1. Farmer Order Placed",
    detail: "Mixed cart: Paddy Seeds + Bio-Fertilizer + Drone Slot",
    status: "Auto-split into 3 vendor sub-orders",
  },
  {
    step: "2. Branch Direct SLA",
    detail: "Vendor A & Vendor B confirm stock directly in portal",
    status: "Zero manual TNAU phone calls",
  },
  {
    step: "3. Fallback Re-assign",
    detail: "If Vendor C rejects item, merchant re-routes in 1 click",
    status: "26.83% cancellation leak stopped",
  },
];

export function TnauRoutingThumbnail() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setStepIdx((s) => (s + 1) % TNAU_STEPS.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[290px] rounded-2xl border border-[var(--border)] bg-gradient-to-br from-emerald-500/[0.06] via-[var(--bg-elevated)] to-lime-500/[0.07] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
      {/* Top KPI Pill Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600 text-white font-mono-tech text-[10px]">
          <TrendingUp className="w-3 h-3" />
          70 → 1,000+ Vendors
        </span>
        <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)]">
          Featured in The Hindu &amp; Indian Express
        </span>
      </div>

      {/* Live Routing Visual */}
      <div className="my-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-md">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold">Org → Branch → POS Split</p>
              <p className="font-mono-tech text-[10px] text-[var(--fg-muted)]">
                Multi-Vendor Architecture
              </p>
            </div>
          </div>
          <Truck className="w-4 h-4 text-emerald-600 animate-subtle-float" />
        </div>

        <div className="space-y-1.5">
          {TNAU_STEPS.map((st, idx) => {
            const active = idx === stepIdx;
            return (
              <div
                key={st.step}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStepIdx(idx);
                }}
                className={`p-2 rounded-lg border transition cursor-pointer ${
                  active
                    ? "border-emerald-500/60 bg-emerald-500/[0.08]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)]/60 opacity-70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold flex items-center gap-1.5">
                    <CheckCircle2
                      className={`w-3 h-3 ${
                        active ? "text-emerald-600" : "text-[var(--fg-subtle)]"
                      }`}
                    />
                    {st.step}
                  </span>
                  <span className="font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-300">
                    {st.status}
                  </span>
                </div>
                <p className="text-[10px] text-[var(--fg-muted)] mt-0.5 pl-4">
                  {st.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--fg-muted)]">
        <span>₹62,826/mo → ₹77L/mo scale</span>
        <span>33 Full-Res Screens ↗</span>
      </div>
    </div>
  );
}

export function SkillLyncThumbnail() {
  const [isHovered, setIsHovered] = useState(false);
  const [pinnedShowAfter, setPinnedShowAfter] = useState<boolean | null>(null);
  const showAfter = pinnedShowAfter !== null ? pinnedShowAfter : !isHovered;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setPinnedShowAfter(null);
      }}
      className="relative w-full h-full min-h-[260px] rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-blue-600 text-white">
          +34% 1-on-1 Meetings · +40% Completion
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setPinnedShowAfter(!showAfter);
          }}
          className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--fg)] cursor-pointer transition"
        >
          {showAfter ? "Showing: Revamp Logic" : "Showing: UX Audit"}
        </button>
      </div>

      <div className="relative my-3 h-[170px] rounded-xl border border-[var(--border)] bg-white overflow-hidden shadow-sm">
        {/* Audit screenshot */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/skilllync/dashboard-audit.png"
          alt="Skill-Lync LMS UX Audit"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
            showAfter ? "opacity-20 blur-[1px]" : "opacity-100"
          }`}
        />

        {/* Revamped clean summary overlay */}
        <div
          className={`absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-blue-950/95 text-white transition-all duration-500 ${
            showAfter ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] text-sky-300 uppercase">
              IA Consolidation
            </span>
            <Sparkles className="w-3.5 h-3.5 text-sky-300" />
          </div>
          <div>
            <p className="text-sm font-semibold">
              Replaced 3 redundant sidebars with 1 goal-driven learning track
            </p>
            <p className="text-[11px] text-slate-300 mt-1">
              Surfaced 1-on-1 Mentoring &amp; Video Doubt Resolution inline—eliminating hidden quick-links clutter.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-[10px] text-emerald-300">
            <Users className="w-3 h-3" /> Hover card to inspect raw UX Audit
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--fg-muted)]">
        <span>EdTech LMS Architecture</span>
        <span>5 Audit Plates ↗</span>
      </div>
    </div>
  );
}

export function QueuebusterThumbnail() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => (p + 1) % 3), 2400);
    return () => clearInterval(t);
  }, []);

  const stages = [
    { label: "In-Store POS Billing", tag: "Instant SKU" },
    { label: "eStore Web Sync", tag: "Live Inventory" },
    { label: "Khata + HUL B2B", tag: "Sub-Stockist" },
  ];

  return (
    <div className="relative w-full h-full min-h-[260px] rounded-2xl border border-[var(--border)] bg-gradient-to-br from-indigo-500/[0.06] via-[var(--bg-elevated)] to-sky-500/[0.05] p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--fg)] text-[var(--bg)]">
          30,000+ Merchants · 2x Retention
        </span>
        <FileCheck2 className="w-4 h-4 text-[var(--accent)]" />
      </div>

      <div className="my-3 space-y-2">
        {stages.map((s, i) => (
          <div
            key={s.label}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all duration-300 ${
              pulse === i
                ? "border-[var(--accent)] bg-[var(--bg-card)] shadow-sm scale-[1.01]"
                : "border-[var(--border)] bg-[var(--bg-card)]/60 opacity-80"
            }`}
          >
            <span className="text-xs font-medium flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  pulse === i ? "bg-[var(--accent)] animate-ping" : "bg-[var(--fg-subtle)]"
                }`}
              />
              {s.label}
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--fg-muted)]">
              {s.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--fg-muted)]">
        <span>POS · eStore · B2B</span>
        <span>Case Study ↗</span>
      </div>
    </div>
  );
}
