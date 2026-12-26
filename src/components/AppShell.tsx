"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import { Award, Globe, Search } from "lucide-react";
import { FACULTY_PROFILE } from "@/data/faculty";
import { CommandPalette } from "@/components/CommandPalette";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const DOSSIER_TABS = [
  { href: "/", index: "01", label: "OVERVIEW" },
  { href: "/research", index: "02", label: "RESEARCH" },
  { href: "/academics", index: "03", label: "ACADEMICS" },
  { href: "/contact", index: "04", label: "LAB & CONTACT" },
] as const;

const SOCIAL_LINKS = [
  { label: "Google Scholar", href: FACULTY_PROFILE.socialLinks.scholar, icon: Award },
  { label: "ORCID", href: FACULTY_PROFILE.socialLinks.orcid, icon: Globe },
  { label: "LinkedIn", href: FACULTY_PROFILE.socialLinks.linkedin, icon: LinkedinIcon },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);

  // Hydration-safe global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="archival-canvas min-h-[100svh] w-full overflow-x-clip text-[#151816]">
        {/* Tactile 2.5% SVG fractal-noise paper grain overlay */}
        <div
          aria-hidden="true"
          className="archival-grain pointer-events-none fixed inset-0 z-0"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-3 pb-14 sm:px-6 lg:px-8">
          {/* Compact Top Masthead Bar */}
          <header className="flex flex-col gap-3 pt-4 pb-3 sm:flex-row sm:items-end sm:justify-between sm:pt-6 sm:pb-4">
            <Link href="/" className="group block min-w-0">
              <div className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
                VIER · Dept. of AI &amp; Data Science · AAVL
              </div>
              <div className="mt-0.5 font-serif text-xl font-medium tracking-tight text-[#151816] transition-colors group-hover:text-[#144538] sm:text-2xl">
                {FACULTY_PROFILE.name}
                <span className="ml-1.5 font-mono text-[11px] font-normal text-[#575B56]">
                  Ph.D.
                </span>
              </div>
            </Link>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              {/* Academic Profile Links */}
              <div className="flex items-center gap-0.5">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-sm border border-transparent text-[#575B56] transition-colors hover:border-[#D8D3C8] hover:bg-[#FAF8F4] hover:text-[#151816]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <span aria-hidden="true" className="hidden h-5 w-px bg-[#D8D3C8] sm:block" />

              {/* Archival Index Search Trigger */}
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="flex h-9 min-w-0 flex-1 items-center justify-between gap-4 rounded-sm border border-[#151816]/20 bg-[#FAF8F4] px-3 text-xs text-[#575B56] transition-colors hover:border-[#144538] hover:text-[#151816] sm:flex-initial sm:min-w-[210px]"
              >
                <span className="flex items-center gap-2 truncate">
                  <Search className="h-3.5 w-3.5 shrink-0 text-[#144538]" />
                  <span className="truncate">Search archive...</span>
                </span>
                <kbd className="hidden shrink-0 rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-1.5 py-0.5 font-mono text-[10px] text-[#575B56] sm:inline-block">
                  Ctrl+K
                </kbd>
              </button>
            </div>
          </header>

          {/* Sticky Physical Folder-Style Tab Strip (Primary Navigation) */}
          <nav
            aria-label="Dossier navigation"
            className="sticky top-0 z-30 -mx-3 bg-[#F5F2EB]/95 px-3 pt-2 backdrop-blur-xs sm:mx-0 sm:px-0"
          >
            <div className="no-scrollbar flex flex-nowrap items-end gap-1 overflow-x-auto sm:gap-1.5">
              {DOSSIER_TABS.map((tab) => {
                const active = isActive(tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative shrink-0 whitespace-nowrap rounded-t-[2px] px-3.5 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors sm:px-5 sm:py-3 ${
                      active
                        ? "z-10 -mb-px border-t border-r border-l border-[#151816]/25 bg-[#FAF8F4] text-[#151816]"
                        : "border-t border-r border-l border-[#D8D3C8] bg-[#EFECE3]/80 text-[#575B56] hover:bg-[#FAF8F4]/70 hover:text-[#151816]"
                    }`}
                  >
                    {/* 2px top Forest Ink bar on active tab */}
                    {active && (
                      <motion.span
                        layoutId="dossier-tab-top-rule"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 -top-px h-[2px] bg-[#144538]"
                      />
                    )}
                    <span
                      className={`mr-1.5 tabular-nums ${
                        active ? "font-semibold text-[#144538]" : "opacity-70"
                      }`}
                    >
                      {tab.index}
                    </span>
                    <span className={active ? "font-semibold text-[#151816]" : ""}>
                      {tab.label}
                    </span>
                  </Link>
                );
              })}

              {/* Right-side ledger spacer metadata (desktop only) */}
              <div className="ml-auto hidden items-center gap-3 pb-2.5 pl-4 font-mono text-[10px] tracking-[0.14em] text-[#575B56] uppercase md:flex">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#144538]" />
                  Lab Active
                </span>
                <span className="text-[#D8D3C8]">|</span>
                <span className="tabular-nums">AY 2026–27</span>
              </div>
            </div>
          </nav>

          {/* Main Elevated Dossier Sheet — Merges Seamlessly With Active Tab */}
          <main className="relative z-0 border border-[#151816]/25 bg-[#FAF8F4] sm:rounded-b-sm">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="p-5 sm:p-8 lg:p-10"
            >
              {children}
            </motion.div>
          </main>

          {/* Subtle Archival Footer Ledger */}
          <footer className="mt-5 flex flex-col gap-2 border-t border-[#D8D3C8] pt-4 font-mono text-[10px] tracking-[0.1em] text-[#575B56] uppercase sm:flex-row sm:items-center sm:justify-between">
            <span>
              Dossier File · {FACULTY_PROFILE.fullName} · {FACULTY_PROFILE.institution}
            </span>
            <span className="tabular-nums">
              {FACULTY_PROFILE.cabin} · {FACULTY_PROFILE.email}
            </span>
          </footer>
        </div>

        {/* Single Global Command Palette Modal */}
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    </MotionConfig>
  );
}
