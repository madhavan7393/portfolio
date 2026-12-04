import React from "react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { ArrowUpRight } from "lucide-react";

const TOC = [
  { id: "intro", num: "00", label: "Overview" },
  { id: "pos-estore", num: "01", label: "POS & eStore" },
  { id: "hul-b2b", num: "02", label: "HUL Sub-Stockists" },
  { id: "outcomes", num: "03", label: "Scale & Retention" },
  { id: "archive", num: "04", label: "Original Write-Ups" },
];

export default function QueuebusterCaseStudyPage() {
  return (
    <CaseStudyShell
      projectTitle="Queuebuster POS"
      projectSub="Retail, eStore & B2B · 2019–2021"
      brandAccent="#4f26e8"
      toc={TOC}
      tldrSummary={{
        problem:
          "Indian SMB retailers struggled to bridge fast in-store counter billing with online eStore catalogs, credit ledgers (Khata), and FMCG distributor ordering.",
        role: "UI/UX Designer (End-to-end UX across Web/Mobile POS, integrated eStore, Khata, and HUL B2B sub-stockist apps).",
        keyDecision:
          "Designed high-velocity touch billing workflows with synchronized online catalog launch and distributor-specific inventory views.",
        outcome:
          "2x client retention improvement while scaling across 30,000+ active retail merchants.",
      }}
      prevCase={{
        href: "/work/skill-lync",
        title: "Skill-Lync LMS & Mentoring Revamp",
        tag: "EdTech",
      }}
      nextCase={{
        href: "/experiments/kural-aac",
        title: "Kural (குரல்) — 3D Assistive Speech Platform",
        tag: "Experiment · AAC",
      }}
    >
      <section id="intro" className="scroll-mt-12 pb-12 border-b border-[var(--border)] space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono-tech text-[11px]">
          Commerce &amp; Retail Systems · May 2019 – Nov 2021
        </div>
        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.05]">
          Scaling omnichannel POS &amp; B2B <span className="italic">to 30,000+ Indian merchants.</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed max-w-3xl">
          Over 2.5 years at Queuebuster, I led end-to-end UX design across mobile/web Point-of-Sale billing, online eStore storefronts, digital Khata credit management, and enterprise FMCG B2B distribution tools for Hindustan Unilever (HUL) sub-stockists.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
          {[
            { num: "30,000+", label: "Merchants scaled across India" },
            { num: "2×", label: "Client retention lift" },
            { num: "4 Products", label: "POS · eStore · Khata · HUL B2B" },
          ].map((k) => (
            <div key={k.label} className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
              <p className="font-serif-display text-3xl sm:text-4xl">{k.num}</p>
              <p className="text-xs text-[var(--fg-muted)] mt-1">{k.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pos-estore" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          01 · Web &amp; Mobile POS + eStore
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          From counter billing to online store in minutes
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Kirana, salon, and specialty retailers needed checkout speed under peak queue pressure without sacrificing GST accuracy or inventory sync. Pairing local POS SKU databases with 1-click eStore catalog publishing allowed merchants to sell online during retail disruptions while tracking customer credit inside Khata.
        </p>
      </section>

      <section id="hul-b2b" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          02 · HUL Enterprise Sub-Stockist B2B
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          High-density FMCG ordering &amp; inventory control
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Designed specialized bulk-ordering, batch stock management, and distributor sales tracking interfaces for Hindustan Unilever (HUL) sub-stockists—laying the foundational multi-tier B2B patterns I later expanded for Tamil Nadu&apos;s agricultural marketplace.
        </p>
      </section>

      <section id="outcomes" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          03 · Retention &amp; Scale
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Measurable merchant impact
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Streamlining onboarding, billing flows, and integrated eStore adoption contributed to a <strong>2× increase in merchant retention</strong> as the active merchant footprint scaled past <strong>30,000+ businesses</strong>.
        </p>
      </section>

      <section id="archive" className="scroll-mt-12 py-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          04 · Archived Medium Product Deep-Dives
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            { title: "QB App Architecture", url: "https://medium.com/@madhavan7393/qb-app-dd3dd3d52b76" },
            { title: "Integrated eStore Flow", url: "https://medium.com/@madhavan7393/estore-e104f915d303" },
            { title: "POS v2 Design Evolution", url: "https://medium.com/@madhavan7393/v2-9bd0313926c4" },
          ].map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--fg)] transition flex items-center justify-between"
            >
              <span className="text-sm font-medium">{item.title}</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--fg-muted)]" />
            </a>
          ))}
        </div>
      </section>
    </CaseStudyShell>
  );
}
