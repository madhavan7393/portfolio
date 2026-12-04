"use client";

import React, { useState } from "react";

const BLADE_PAGES = [
  {
    page: "00. Cover & System Index",
    group: "Overview",
    tokens: "Semantic parity map between Figma variables & Tailwind v4 CSS tokens",
    preview: "Multi-tenant tenant_id overrides · Dark/Light/Vertical contrast guarantees",
  },
  {
    page: "01. Foundations (Tokens)",
    group: "Foundations",
    tokens: "--theme-primary · --theme-surface · --theme-radius-card · 4pt/8pt spacing scale",
    preview: "Color ramps, typography hierarchy (Display/Body/Mono), and elevation tiers",
  },
  {
    page: "02. Buttons & Badges",
    group: "Components",
    tokens: "ThemeButton (9999px pill vs 0px block) · ThemeBadge status pulse",
    preview: "Primary, Secondary, Ghost, Destructive, Loading, and Icon-only variants",
  },
  {
    page: "03. Form Controls & Inputs",
    group: "Components",
    tokens: "Clinical sliders, Likert matrices, inline duplicate-contact guards",
    preview: "Accessible 44px+ hit targets, inline error taxonomy, and keyboard focus rings",
  },
  {
    page: "04. Data Display & Tables",
    group: "Components",
    tokens: "Audit tables, GST BOS/INV rows, practitioner performance badges",
    preview: "Sticky headers, status pill semantics, compact p-3.5 clinical density",
  },
  {
    page: "05. Feedback & Overlays",
    group: "Components",
    tokens: "Asymmetric split-column drawers, optimistic save toasts, confirmation guards",
    preview: "Zero-blocking inline validation and accessible Escape/Focus trap modals",
  },
  {
    page: "06. App Shell & Navigation",
    group: "Components",
    tokens: "Role-isolated sidebars (Super Admin, Owner, Therapist, Front Desk)",
    preview: "Dynamic brand header slots + responsive PWA handheld switch",
  },
];

export function BladePluginExplorer() {
  const [activeIdx, setActiveIdx] = useState(1);
  const current = BLADE_PAGES[activeIdx];

  return (
    <div className="border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border)]">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
            TOOLING // FIGMA PLUGIN (`code.js`)
          </span>
          <h4 className="font-serif-display text-2xl sm:text-3xl mt-1">
            Māvanta Blade System Generator
          </h4>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[var(--border)] text-[var(--fg-muted)]">
          10-PAGE TAXONOMY
        </span>
      </div>

      <p className="text-xs text-[var(--fg-muted)] leading-relaxed mb-4">
        Local Figma plugin inspired by Razorpay Blade—scaffolding foundations, token variables, and role-isolated component sections automatically in one command to preserve 1:1 design-to-code parity.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 space-y-1">
          {BLADE_PAGES.map((p, i) => (
            <button
              key={p.page}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`w-full text-left px-3 py-2 text-[11px] font-mono-tech border transition cursor-pointer ${activeIdx === i
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
            >
              <span className="truncate block">{p.page}</span>
            </button>
          ))}
        </div>

        <div className="md:col-span-7 border border-[var(--border)] bg-[var(--bg-elevated)] p-4 flex flex-col justify-between">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {current.group} Layer
            </span>
            <h5 className="font-serif-display text-2xl mt-1">{current.page}</h5>
            <p className="text-xs text-[var(--fg-muted)] mt-2 leading-relaxed">
              {current.preview}
            </p>
          </div>
          <div className="mt-4 p-3 border border-[var(--border)] bg-[var(--bg)]">
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] mb-1">
              Generated Token Spec
            </p>
            <p className="font-mono-tech text-[11px] text-[var(--fg)]">
              {current.tokens}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
