"use client";

import { CaseStudyShell, type TocItem } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";

const SECTIONS: TocItem[] = [
  { id: "intro", num: "00", label: "Intro" },
  { id: "approach", num: "01", label: "Approach" },
  { id: "findings", num: "02", label: "Findings" },
  { id: "journey-map", num: "03", label: "Journey Map" },
  { id: "goals", num: "04", label: "Goals" },
  { id: "wireframes", num: "05", label: "Wireframes" },
  { id: "final-designs", num: "06", label: "Final Designs" },
  { id: "conclusion", num: "07", label: "Conclusion" },
];

export default function QbAppCaseStudy() {
  return (
    <CaseStudyShell
      projectTitle="QueueBuster Android"
      projectMeta="QueueBuster · 2019"
      brandAccent="#EA580C"
      toc={SECTIONS}
      prevProject={{
        href: "/work/queuebuster",
        title: "QueueBuster Web",
        subtitle: "Redesigning 11 SaaS POS modules with ReactJS",
      }}
      nextProject={{
        href: "/work/estore",
        title: "Khata & eStore",
        subtitle: "Digital credit ledger and storefront for Kirana merchants",
      }}
    >
      {/* 00 · Intro */}
      <section id="intro" className="scroll-mt-24 space-y-8">
        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] text-[var(--fg)]">
          Improving QueueBuster Android Application
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)] max-w-3xl">
          Redesigning the POS Android app to reduce support calls — tackling feature visibility,
          cart customization, product information, and complex create-product flows.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-5 border-y border-[var(--border)]">
          {[
            { k: "Company", v: "QueueBuster" },
            { k: "Year", v: "2019" },
            { k: "Role", v: "Product Designer" },
            { k: "Platform", v: "Android POS" },
            { k: "Scale", v: "30,000+ Merchants" },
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

      {/* 01 · Approach */}
      <section id="approach" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Overview
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Approach</h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            Our customers were facing a hard time while operating the point of sale application.
            Our customer support team had to explain everything in detail about the important
            features, so we wanted to minimize support work and make the app self-explanatory.
          </p>
          <p>
            We collected all possible complaints from the support team in order to pinpoint and
            solve the highest-friction workflows.
          </p>
        </div>
      </section>

      {/* 02 · Findings */}
      <section id="findings" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Research
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Findings of Our Research
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-3">
            <h3 className="font-semibold text-[var(--fg)]">Customer Pain Points</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--fg-muted)] leading-relaxed">
              <li>Lack of visibility of key features in the QueueBuster app.</li>
              <li>Inability to edit or customize products in the cart (Food &amp; Electronics).</li>
              <li>No detailed product identifiers in cart to differentiate identical items.</li>
              <li>Create-product flow felt overly complex.</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-3">
            <h3 className="font-semibold text-[var(--fg)]">Root Causes</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--fg-muted)] leading-relaxed">
              <li>All features were hidden inside the hamburger menu; billing was the only landing screen.</li>
              <li>Combo food items and electronics variants caused delays during cart customization.</li>
              <li>IMEI and serial numbers were not surfaced in the cart view.</li>
              <li>Create-product form lacked logical field segregation.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 03 · Journey Map */}
      <section id="journey-map" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Mapping
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Journey Mapping of Cashier
        </h2>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-7.png"
            alt="Cashier journey bottlenecks"
            caption="Cashier workflow bottlenecks (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-1.png"
            alt="Complete cashier journey map"
            caption="End-to-end cashier journey map (click to expand)"
          />
        </div>
      </section>

      {/* 04 · Goals */}
      <section id="goals" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Strategy
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Goals</h2>
        <ul className="list-disc pl-6 space-y-2 text-[var(--fg-muted)] leading-relaxed">
          <li>Create a dedicated Home Screen surfacing all important application modules.</li>
          <li>Give prominence to Open Product and rename it to &ldquo;Quick Bill&rdquo;.</li>
          <li>Redesign the cart page for combo items, variants, and IMEI/serial tracking.</li>
          <li>Segregate input fields and clearly mark mandatory fields in Create Product.</li>
        </ul>
      </section>

      {/* 05 · Wireframes */}
      <section id="wireframes" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Ideation
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Wireframes</h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          After researching and analyzing the existing design, we created wireframes before moving
          into high-fidelity screens to validate the new Home Screen and Quick Bill flows.
        </p>
        <ZoomablePlate
          src="/assets/queuebuster/qbapp/qbapp-2.png"
          alt="Android POS wireframes"
          caption="Low-fidelity wireframes for Home Screen and Quick Bill (click to expand)"
        />
      </section>

      {/* 06 · Final Designs */}
      <section id="final-designs" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Output
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Final Designs
        </h2>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-6.png"
            alt="QueueBuster Android Home Screen"
            caption="Dedicated Home Screen surfacing Catalog, Billing, Inventory & Quick Bill (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-3.png"
            alt="Streamlined Cart & Product Creation"
            caption="Streamlined cart customization and IMEI/serial tracking (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-5.png"
            alt="Quick Bill & Checkout Flow"
            caption="1-tap Quick Bill and checkout interface (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/qbapp/qbapp-4.png"
            alt="Segregated Create Product Form"
            caption="Segregated Create Product form for Android POS (click to expand)"
          />
        </div>
      </section>

      {/* 07 · Conclusion */}
      <section id="conclusion" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Reflection
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">Conclusion</h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          Being in a small team, we shifted from activity-centered design to a truly user-centered
          approach—improving the Android application directly from customer support insights and
          replacing support dependence with intuitive self-serve design.
        </p>
      </section>
    </CaseStudyShell>
  );
}
