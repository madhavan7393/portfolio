"use client";

import { CaseStudyShell, type TocItem } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";

const SECTIONS: TocItem[] = [
  { id: "intro", num: "00", label: "Intro" },
  { id: "introduction", num: "01", label: "Introduction" },
  { id: "why-khata", num: "02", label: "Why Khata?" },
  { id: "what-is-khata", num: "03", label: "What is Khata?" },
  { id: "user-flow", num: "04", label: "User Flow" },
  { id: "prototype", num: "05", label: "Prototype" },
];

export default function EstoreCaseStudy() {
  return (
    <CaseStudyShell
      projectTitle="Khata & eStore"
      projectMeta="QueueBuster · 2021"
      brandAccent="#0D9488"
      toc={SECTIONS}
      prevProject={{
        href: "/work/qbapp",
        title: "QueueBuster Android",
        subtitle: "Redesigning the POS Android app to reduce support calls",
      }}
      nextProject={{
        href: "/work/tnau-agricart",
        title: "TNAU AgriCart",
        subtitle: "Multi-vendor agricultural commerce for Tamil Nadu Government",
      }}
    >
      {/* 00 · Intro */}
      <section id="intro" className="scroll-mt-24 space-y-8">
        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] text-[var(--fg)]">
          Khata &amp; eStore: Universal Commerce
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)] max-w-3xl">
          Designing a digital credit ledger and storefront builder for QueueBuster&apos;s Android
          POS app — replacing traditional paper notebooks with a seamless digital Khata system for
          Kirana stores.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-5 border-y border-[var(--border)]">
          {[
            { k: "Company", v: "QueueBuster" },
            { k: "Year", v: "2021" },
            { k: "Role", v: "Product Designer" },
            { k: "Platform", v: "Android POS + Web" },
            { k: "Verticals", v: "Kirana, Retail, Services" },
          ].map((meta) => (
            <div key={meta.k}>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                {meta.k}
              </p>
              <p className="text-sm font-semibold text-[var(--fg)] mt-1">{meta.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 · Introduction */}
      <section id="introduction" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Overview
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Introduction</h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          QueueBuster&apos;s Khata was a new digital credit ledger feature added directly into the
          QueueBuster Android POS application, alongside eStore storefront capabilities.
        </p>
      </section>

      {/* 02 · Why Khata? */}
      <section id="why-khata" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Problem
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Why Khata?</h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          QueueBuster serves Retail, Restaurant, Grocery, and Spa &amp; Salon businesses, with a
          major focus on unorganized retail like General and Kirana stores. Paper notebook credit
          tracking led to lost records and payment collection delays.
        </p>
      </section>

      {/* 03 · What is Khata? */}
      <section id="what-is-khata" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Context
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          What is Khata?
        </h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            In Kirana stores across India, loyal customers frequently buy products on credit while
            shopkeepers track balances in paper notebooks.
          </p>
          <p>
            Digital Khata records all customer credit transactions inside the POS and lets the
            merchant send instant payment links via SMS, WhatsApp, or email anytime.
          </p>
        </div>
      </section>

      {/* 04 · User Flow */}
      <section id="user-flow" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Design
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          User Flow for Khata
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          We structured the experience around two primary merchant transactions:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <p className="font-semibold text-[var(--fg)]">1. Give Credit</p>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Log purchase items with optional receipt or goods photo proof in 2 quick steps.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <p className="font-semibold text-[var(--fg)]">2. Accept Payment</p>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Record cash settlement or generate a dynamic UPI / SMS / WhatsApp payment link.
            </p>
          </div>
        </div>
        <ZoomablePlate
          src="/assets/queuebuster/estore/estore-2.png"
          alt="Khata dual transaction user flow"
          caption="Generic user flow for Give Credit and Accept Payment (click to expand)"
        />
      </section>

      {/* 05 · Prototype */}
      <section id="prototype" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Prototype
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Interactive Prototype &amp; Bill Proof
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          After wireframing, we added an option to upload a bill or grocery image for every
          transaction to resolve disputes. Merchants can edit entries, while transactions already
          paid online by the customer are automatically locked.
        </p>
        <ZoomablePlate
          src="/assets/queuebuster/estore/estore-1.png"
          alt="Khata interactive prototype"
          caption="Khata digital ledger prototype with bill image upload (click to expand)"
        />
      </section>
    </CaseStudyShell>
  );
}
