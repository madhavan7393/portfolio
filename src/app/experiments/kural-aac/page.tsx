import React from "react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";
import { KuralSovPlayground } from "@/components/KuralSovPlayground";

const TOC = [
  { id: "intro", num: "00", label: "Experiment Thesis" },
  { id: "interactive-toy", num: "01", label: "Live Tamil SOV Engine" },
  { id: "dual-user", num: "02", label: "Dual-User & Autism UX" },
  { id: "culture", num: "03", label: "Cultural Vocabulary" },
  { id: "offline", num: "04", label: "Offline Architecture" },
];

export default function KuralExperimentPage() {
  return (
    <CaseStudyShell
      projectTitle="Kural (குரல்) AAC"
      projectSub="Experiment · Assistive Speech"
      brandAccent="#98263E"
      toc={TOC}
      tldrSummary={{
        problem:
          "Existing AAC apps cost ₹30,000+, impose English Subject-Verb-Object word order, and ignore Indian kinship and food vocabulary.",
        role: "Independent Designer & Builder (Experiment — React 18, TypeScript, Custom Tamil SOV Engine, 113 pre-rendered voice tiles).",
        keyDecision:
          "Built a dual-mode PIN-gated grid separating child expression from SLP assessment, plus a 1-to-1 causality toggle to stop autistic echo overload.",
        outcome:
          "100% offline-capable PWA running free on phone/tablet across Tamil, Hindi, and English with morphological inflection leaves.",
      }}
      prevCase={{
        href: "/work/queuebuster",
        title: "Queuebuster POS, eStore & Khata",
        tag: "Commerce & POS",
      }}
      nextCase={{
        href: "/work/mavanta",
        title: "Clinic OS / Māvanta Unified ERP",
        tag: "Real Project · SaaS",
      }}
    >
      {/* 00 OVERVIEW */}
      <section id="intro" className="scroll-mt-12 pb-12 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#98263E]/10 border border-[#98263E]/30 text-[#98263E] dark:text-rose-300 font-mono-tech text-[11px]">
              Experiment · Free Open Assistive Tech for India
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl leading-[1.07]">
              Every child has a voice—<span className="italic">in their home language.</span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
              <strong>Kural (குரல்)</strong> is a self-initiated assistive communication experiment designed so no Indian family has to pay ₹30,000 for a child to say <em>“அம்மா”</em> or <em>“பசிக்குது”</em>. Unlike commercial client work, Kural is an experimental product lab testing culturally rooted AAC UX, Indian grammar synthesis, and neurodivergent motor accessibility.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[var(--border)]">
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Languages</p>
                <p className="text-xs font-medium mt-0.5">Tamil · Hindi · EN</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Voice Bank</p>
                <p className="text-xs font-medium mt-0.5">113 Offline Assets</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Cost</p>
                <p className="text-xs font-medium mt-0.5">Free · No Paywalls</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ZoomablePlate
              src="/assets/kural/hero_mother_seamless.png"
              title="Kural Warm Home Aesthetic vs Cold Clinical Tablets"
              tag="Editorial Hero"
              defaultAnnotations={false}
            />
          </div>
        </div>
      </section>

      {/* 01 LIVE TAMIL SOV ENGINE */}
      <section id="interactive-toy" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-5">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[#98263E] dark:text-rose-400">
          01 · Indian Linguistic Engineering (Try It Live)
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Fixing English SVO translation errors with a Tamil SOV Grammar Engine
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Generic AAC apps translate word-for-word in English Subject–Verb–Object order, turning a child&apos;s tap sequence into robotic Tamil (<em>“வேணும் பூரி”</em>). Try tapping <strong>வேணும் (Want)</strong> <em>before</em> <strong>பூரி (Poori)</strong> below—Kural&apos;s <code>tamilGrammarEngine.ts</code> restructures it into natural spoken Tamil, Hindi, and English simultaneously:
        </p>

        <KuralSovPlayground />
      </section>

      {/* 02 DUAL USER & AUTISM ACCESSIBILITY */}
      <section id="dual-user" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[#98263E] dark:text-rose-400">
          02 · AAC Accessibility Criteria Solved
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Designing for two opposite users in one app
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "Dual-Mode Caregiver Lock (CaregiverPinModal)",
              desc: "Keeps editing, grid density (5×3), and clinical Early Words CDI assessments behind a 4-digit PIN—preventing children from accidentally erasing vocabulary boards.",
            },
            {
              title: "1-to-1 Causality Toggle (Zero Echo Overload)",
              desc: "Defaults carrier-phrase repetition OFF so every tile tap produces an immediate, predictable 1-to-1 auditory and 1.5s visual zoom confirmation without confusing autistic learners.",
            },
            {
              title: "Sensory Overload & Regulation Modes",
              desc: "Dedicated Zones of Regulation & breathing canvas plus one-tap emergency sensory tiles ('Too Loud', 'Tummy Hurts') that bypass syntax assembly.",
            },
            {
              title: "Motor & Typography Legibility",
              desc: "48dp+ tactile targets paired with Lexend (early reader spacing) and Noto Sans Tamil / Devanagari scripts, plus offline printable boards for clinic backup.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2"
            >
              <h3 className="text-sm font-semibold">{card.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 CULTURAL VOCABULARY */}
      <section id="culture" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[#98263E] dark:text-rose-400">
          03 · Cultural Authenticity
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Grandparents, filter coffee, and Indian joint families
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          A child in Tamil Nadu shouldn&apos;t have to tap a peanut-butter sandwich to ask for breakfast. Kural pairs native dishes (Idli, Dosa, Sambar, Poori, Thayir Sadam) and kinship terms (Thatha, Paati, Amma, Appa) with Tamil agglutination inflection leaves.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ZoomablePlate
            src="/assets/kural/story_thatha_seamless.png"
            title="When Thatha Waits for a Word — Kinship Inclusion"
            tag="Visual Story"
            defaultAnnotations={false}
          />
          <ZoomablePlate
            src="/assets/kural/story_food_seamless.png"
            title="Native Culinary Vocabulary — Dosa, Idli, Sambar"
            tag="Visual Story"
            defaultAnnotations={false}
          />
        </div>
      </section>

      {/* 04 OFFLINE ARCHITECTURE */}
      <section id="offline" className="scroll-mt-12 py-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[#98263E] dark:text-rose-400">
          04 · Offline Reliability &amp; Clinical Bridge
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          113 static voices + IndexedDB sync
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Speech latency ruins communicative intent. Kural bundles 113 pre-rendered static voice assets with IndexedDB custom photo/voice overrides and an offline Service Worker—ensuring zero-latency voice output even on budget tablets without connectivity, alongside SLP printable PDFs and CDI Early Words tracking.
        </p>
      </section>
    </CaseStudyShell>
  );
}
