"use client";

import { CaseStudyShell, type TocItem } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";

const SECTIONS: TocItem[] = [
  { id: "intro", num: "00", label: "Intro" },
  { id: "introduction", num: "01", label: "Introduction" },
  { id: "problem", num: "02", label: "Problem" },
  { id: "ideation", num: "03", label: "Ideation" },
  { id: "goal-speed", num: "04", label: "Goal 1: Speed" },
  { id: "goal-navigation", num: "05", label: "Goal 2: Navigation" },
  { id: "goal-usability", num: "06", label: "Goal 3: Usability" },
  { id: "tables", num: "07", label: "Tables" },
  { id: "order-detail", num: "08", label: "Order Detail" },
  { id: "create-product", num: "09", label: "Create Product" },
  { id: "takeaway", num: "10", label: "Takeaway" },
];

export default function QueueBusterWebCaseStudy() {
  return (
    <CaseStudyShell
      projectTitle="QueueBuster Web"
      projectMeta="QueueBuster · 2020"
      brandAccent="#1D4ED8"
      toc={SECTIONS}
      prevProject={{
        href: "/work/skill-lync",
        title: "Skill-Lync LMS",
        subtitle: "Revamping post-sales student experience and O3 mentoring",
      }}
      nextProject={{
        href: "/work/qbapp",
        title: "QueueBuster Android",
        subtitle: "Redesigning the POS Android app to reduce support calls",
      }}
    >
      {/* 00 · Intro */}
      <section id="intro" className="scroll-mt-24 space-y-8">
        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] text-[var(--fg)]">
          QueueBuster Web Application Redesign
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)] max-w-3xl">
          A complete redesign of the QueueBuster POS web app — solving speed, navigation, and
          usability issues across 11 modules with 100s of wireframes and a full design system.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-5 border-y border-[var(--border)]">
          {[
            { k: "Company", v: "QueueBuster" },
            { k: "Year", v: "2020" },
            { k: "Role", v: "Product Designer" },
            { k: "Platform", v: "Web (ReactJS)" },
            { k: "Scope", v: "11 Modules" },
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
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            This case study is about redesigning the web application of QueueBuster point of sale
            solution. 100&apos;s of wireframes and I don&apos;t know how many artboards I might have
            created during this project. This is my only project of this scale. To keep the case
            study as short as possible, I have included only the important ones due to the vastness
            of the project.
          </p>
          <p>
            Point of sale is a place where the customer gets billed for the product or services
            he/she bought. A POS can have a computer or any electronic device which can generate a
            bill and add the taxes and charges for the products bought.
          </p>
          <h3 className="text-xl font-semibold text-[var(--fg)] pt-2">
            What QueueBuster is doing?
          </h3>
          <p>
            QueueBuster provides an Android App and Web App. The Android app can be installed on
            handheld, tablet, desktop POS devices for billing, inventory, and other operations.
            QueueBuster has customized solutions targeting Retail Business, Restaurant Business,
            Grocery Stores, Spa and Salon, and more.
          </p>
        </div>

        <ZoomablePlate
          src="/assets/queuebuster/v2web/v2web-8.png"
          alt="QueueBuster POS ecosystem overview"
          caption="QueueBuster POS ecosystem across verticals (click to expand)"
        />

        <div className="space-y-3">
          <p className="font-semibold text-[var(--fg)]">Main features of QueueBuster:</p>
          <ul className="list-disc pl-6 space-y-1.5 text-[var(--fg-muted)] leading-relaxed">
            <li>Catalog Management to store product information with SKU, prices, taxes, and charges.</li>
            <li>Inventory Management to maintain the desired stock level of products or services.</li>
            <li>Billing Solution to generate bills from the device.</li>
            <li>Various Payments Options like wallets, cash, card, UPI, cheque, etc.</li>
            <li>Reports to analyze the performance of the business.</li>
            <li>eStore to sell products online.</li>
          </ul>
        </div>
      </section>

      {/* 02 · Problem */}
      <section id="problem" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Problem Space
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Defining the Problem / Why Redesign Web App?
        </h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            Apart from the visual change as the product looked old, it was slow for the customers
            while using the product and there were a lot of usability problems.
          </p>
          <p>
            Consider a super chain like Big Bazaar, Walmart or any other. These chains can have more
            than 50 stores and these 50 stores can have 50,000+ products. With lots of data our
            product was slow and annoying to use.
          </p>
          <p>
            We had 11 modules with lots of options and features inside it. Navigating between them
            was a cumbersome process in the old architecture. The web app mostly had tables, forms
            etc. and these needed great attention with usability in mind.
          </p>
        </div>
      </section>

      {/* 03 · Ideation */}
      <section id="ideation" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Phase 2
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Ideation and Prototype Phase
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          After defining what we were planning to solve, we started exploring the products of
          payment companies, POS companies, and inventory management companies. We were not just
          going to redesign the UI, but we were making architectural changes as well.
        </p>
      </section>

      {/* 04 · Goal 1: Speed */}
      <section id="goal-speed" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Performance
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Goal 1: Faster Application
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-[var(--fg-muted)] leading-relaxed">
          <li>
            <strong className="text-[var(--fg)]">ReactJS</strong> was chosen to have a better
            interactive UI as ReactJS efficiently updates and renders the right components when data
            changes.
          </li>
          <li>
            To minimize loading time, we switched typography to{" "}
            <strong className="text-[var(--fg)]">System Font (0ms loading time)</strong> avoiding
            FOIT and FOUT—using Segoe UI on Windows and San Francisco on macOS.
          </li>
        </ul>
      </section>

      {/* 05 · Goal 2: Navigation */}
      <section id="goal-navigation" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Navigation
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Goal 2: Improve Navigation
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          We had too many options in the sidebar which were equally important, but scrolling between
          them was not a good experience. We divided everything into 6+ modules using a two-panel
          selector so users can switch between overall modules and specific content with minimal
          cognitive expenditure and minimal touchpad scrolling on Windows laptops.
        </p>
        <ZoomablePlate
          src="/assets/queuebuster/v2web/v2web-9.png"
          alt="Two-panel navigation architecture"
          caption="Two-panel navigation system minimizing touchpad scrolling (click to expand)"
        />
      </section>

      {/* 06 · Goal 3: Usability */}
      <section id="goal-usability" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Usability
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Goal 3: Improve Usability Across the System
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          80% of the web app consists of tables, forms, order information, and similar data-dense
          workflows.
        </p>
      </section>

      {/* 07 · Tables */}
      <section id="tables" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Tables
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          1. Tables &amp; Filter Visibility
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          Tables were the best option to visualize our data, but we were showing too many fields
          requiring 5+ seconds of horizontal scrolling. We redesigned column density, scroll
          affordances, and compact filter controls so table data stays visible above the fold.
        </p>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-2.png"
            alt="Redesigned table layout"
            caption="Redesigned high-density POS data table (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-5.png"
            alt="Table with filter controls"
            caption="Compact filter controls keeping table rows above the fold (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-1.png"
            alt="Table filtering interaction"
            caption="Filtered table view across multi-store inventory (click to expand)"
          />
        </div>
      </section>

      {/* 08 · Order Detail */}
      <section id="order-detail" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Order Detail
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          2. Order Detail (Invoice Format)
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          The Order Detail page was the most difficult screen for customers because it showed
          everything in raw table format. We redesigned it to mirror a physical bill/invoice format
          with clear status tags, refund triggers, and customer contact details.
        </p>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-3.png"
            alt="Old vs new order detail"
            caption="Order detail restructuring (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-6.png"
            alt="Invoice-style order detail screen"
            caption="Invoice-style Order Detail UI matching physical receipts (click to expand)"
          />
        </div>
      </section>

      {/* 09 · Create Product */}
      <section id="create-product" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Product Form
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          3. Create Product &amp; Attribute System
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          We introduced an attribute system in the Create Product form so it handles different
          industries—Retail, Restaurant, Grocery, Spa &amp; Salon—while supporting QueueBuster&apos;s
          subscription tier limits.
        </p>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-7.png"
            alt="Create product attribute system"
            caption="Multi-industry product attribute system (click to expand)"
          />
          <ZoomablePlate
            src="/assets/queuebuster/v2web/v2web-4.png"
            alt="Subscription plan integration in create product"
            caption="Subscription-aware Create Product flow (click to expand)"
          />
        </div>
      </section>

      {/* 10 · Takeaway */}
      <section id="takeaway" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Reflection
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">My Takeaway</h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            This project helped me understand how to design at scale. Testing grey vs. white
            backgrounds across 5–10 different laptops—from budget Windows machines to high-DPI
            displays—showed that subtle grey surfaces gave far better legibility for dense tables
            and form fields.
          </p>
          <p>
            I learned the importance of usability and correct user flows: there is no point in
            making a great UI if the user cannot reach their goal successfully.
          </p>
        </div>
      </section>
    </CaseStudyShell>
  );
}
