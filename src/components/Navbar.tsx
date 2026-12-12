"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Contrast } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export type HomeCategory = "real-projects" | "motion" | "experiments" | "visuals";

interface NavbarProps {
  activeCategory?: HomeCategory;
  onSelectCategory?: (cat: HomeCategory) => void;
}

const CATEGORIES: { id: HomeCategory; num: string; label: string; count: string }[] = [
  { id: "real-projects", num: "I.", label: "EXHIBITS", count: "04" },
  { id: "motion", num: "II.", label: "REELS", count: "05" },
  { id: "experiments", num: "III.", label: "LAB", count: "03" },
  { id: "visuals", num: "IV.", label: "PLATES", count: "15" },
];

export function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCategoryClick = (cat: HomeCategory) => {
    if (pathname === "/" && onSelectCategory) {
      onSelectCategory(cat);
      const el = document.getElementById("work-stage");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/?tab=${cat}#work-stage`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left archival mark */}
        <Link href="/" className="inline-flex items-center gap-3 group">
          <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase font-medium">
            MĀDHAVAN
          </span>
          <span className="font-tamil text-xs text-[var(--accent)] hidden sm:inline">
            மாதவன்
          </span>
          <span className="hidden md:inline font-mono-tech text-[10px] text-[var(--fg-muted)] tracking-[0.14em] pl-3 border-l border-[var(--border)]">
            13.08°N · {istTime || "IST"}
          </span>
        </Link>

        {/* Center sharp archival navigation (Zero SaaS Pills!) */}
        <nav
          aria-label="Exhibition categories"
          className="hidden lg:flex items-center gap-6"
        >
          {CATEGORIES.map((c) => {
            const isActive = pathname === "/" && activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCategoryClick(c.id)}
                className={`relative py-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase transition cursor-pointer inline-flex items-center gap-1.5 ${isActive
                  ? "text-[var(--fg)] font-medium"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
              >
                <span className="text-[var(--accent)]">{c.num}</span>
                <span>{c.label}</span>
                <sup className="text-[9px] opacity-60">{c.count}</sup>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            );
          })}
          <Link
            href="/#about"
            className="py-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
          >
            V. MANIFESTO
          </Link>
        </nav>

        {/* Right sharp utilities */}
        <div className="flex items-center gap-4">
          <a
            href="/Madhavan_Chandran_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono-tech text-[11px] tracking-[0.15em] uppercase text-[var(--fg)] hover:text-[var(--accent)] transition border-b border-[var(--border-strong)] pb-0.5"
          >
            CV / RÉSUMÉ
            <ArrowUpRight className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            title={
              theme === "dark"
                ? "Switch to Daylight Cotton paper"
                : "Switch to Basalt Dusk cinema mode"
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border-strong)] font-mono-tech text-[10px] tracking-[0.14em] uppercase hover:border-[var(--accent)] transition cursor-pointer"
          >
            <Contrast className="w-3 h-3 text-[var(--accent)]" />
            <span className="hidden sm:inline">
              {theme === "dark" ? "BASALT" : "COTTON"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile crisp index strip */}
      <div className="lg:hidden flex items-center justify-around border-t border-[var(--border)] px-2 py-2 bg-[var(--bg)]">
        {CATEGORIES.map((c) => {
          const isActive = pathname === "/" && activeCategory === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleCategoryClick(c.id)}
              className={`font-mono-tech text-[10px] tracking-[0.12em] uppercase px-2 py-1 cursor-pointer ${isActive
                ? "text-[var(--accent)] border-b border-[var(--accent)] font-medium"
                : "text-[var(--fg-muted)]"
                }`}
            >
              {c.num} {c.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
