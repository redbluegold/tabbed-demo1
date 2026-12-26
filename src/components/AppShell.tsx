"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  LayoutGrid,
  BookOpen,
  GraduationCap,
  Mail,
  Award,
  Globe,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { FACULTY_PROFILE } from "@/data/faculty";
import { CommandPalette } from "@/components/CommandPalette";
import { MagneticButton } from "@/components/MagneticButton";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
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

const NAV_ITEMS = [
  { href: "/", label: "Overview", shortLabel: "Overview", icon: LayoutGrid },
  { href: "/research", label: "Research", shortLabel: "Research", icon: BookOpen },
  { href: "/academics", label: "Academics", shortLabel: "Academics", icon: GraduationCap },
  { href: "/contact", label: "Lab & Contact", shortLabel: "Contact", icon: Mail },
] as const;

const SOCIAL_LINKS = [
  { label: "Google Scholar", href: FACULTY_PROFILE.socialLinks.scholar, icon: Award },
  { label: "ORCID", href: FACULTY_PROFILE.socialLinks.orcid, icon: Globe },
  { label: "LinkedIn", href: FACULTY_PROFILE.socialLinks.linkedin, icon: LinkedinIcon },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Hydration-safe theme & keyboard shortcuts (Ctrl+K / Cmd+K, Ctrl+B / Cmd+B, Escape for drawer)
  useEffect(() => {
    const saved = window.localStorage.getItem("hod-theme");
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    window.localStorage.setItem("hod-theme", next);
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const activeNav = NAV_ITEMS.find((n) => isActive(n.href)) ?? NAV_ITEMS[0];

  return (
    <MotionConfig reducedMotion="user">
      {/* Clean Flex Shell using 100svh — Sidebar physically pushes main content */}
      <div className="architectural-grid relative flex min-h-[100svh] w-full overflow-x-clip text-[var(--ink)]">
        {/* Desktop Sticky Collapsible Sidebar (animates width 256px <-> 0px) */}
        <motion.aside
          aria-label="Primary navigation"
          initial={false}
          animate={{
            width: sidebarOpen ? 256 : 0,
            opacity: sidebarOpen ? 1 : 0,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: "var(--bg-sidebar)",
            borderColor: sidebarOpen ? "var(--border-sidebar)" : "transparent",
          }}
          className="sticky top-0 hidden h-[100svh] shrink-0 overflow-hidden border-r lg:flex lg:flex-col"
        >
          <div className="flex h-full w-[256px] flex-col">
            <div
              style={{ borderColor: "var(--border-sidebar)" }}
              className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4"
            >
              <Link href="/" className="flex min-w-0 items-center gap-2.5">
                <span
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-semibold tracking-wider"
                >
                  MD
                </span>
                <span className="truncate text-[13px] font-semibold tracking-tight text-[var(--ink)]">
                  Dr. Meera Deshmukh
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Collapse sidebar"
                title="Collapse sidebar (Ctrl+B)"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-sidebar)] bg-[var(--bg-card)] text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                <PanelLeftClose className="h-3.5 w-3.5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-5">
              <div className="mb-2.5 px-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                Index
              </div>
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--ink-body)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        style={{ backgroundColor: "var(--accent)" }}
                        className="absolute inset-0 rounded-lg"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4 shrink-0" />
                    <span className="relative z-10">{item.label}</span>
                    {active && (
                      <span
                        style={{ backgroundColor: "var(--nav-dot)" }}
                        className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div
              style={{ borderColor: "var(--border-sidebar)" }}
              className="flex shrink-0 items-center justify-between border-t px-5 pt-4 pb-6"
            >
              <span className="font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                Profiles
              </span>
              <div className="flex items-center gap-1">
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
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Right Main Column */}
        <div className="flex min-h-[100svh] min-w-0 flex-1 flex-col">
          {/* Mobile & Tablet Compact Top Header (< lg) with 44x44px Accessible Menu Toggle */}
          <header
            style={{
              backgroundColor: "var(--bg-sidebar)",
              borderColor: "var(--border-sidebar)",
            }}
            className="sticky top-0 z-30 flex h-14 items-center justify-between border-b px-3 sm:px-4 lg:hidden"
          >
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink)] transition-colors active:scale-[0.96]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link href="/" className="flex min-w-0 items-center gap-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold leading-tight text-[var(--ink)]">
                    {FACULTY_PROFILE.name}
                  </div>
                  <div className="truncate font-mono text-[10px] text-[var(--ink-muted)]">
                    HOD · AI &amp; Data Science
                  </div>
                </div>
              </Link>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] transition-colors active:scale-[0.96]"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open command search"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] transition-colors active:scale-[0.96]"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Desktop Top Header Bar */}
          <div
            style={{
              backgroundColor: "var(--bg-canvas)",
              borderColor: "var(--border-card)",
            }}
            className="sticky top-0 z-20 hidden h-14 items-center justify-between border-b px-6 lg:flex lg:px-8"
          >
            <div className="flex items-center gap-3">
              {!sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open sidebar"
                  title="Open sidebar (Ctrl+B)"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <PanelLeftOpen className="h-4 w-4" />
                </button>
              )}
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                {!sidebarOpen && (
                  <>
                    <span className="font-semibold text-[var(--ink)]">
                      Dr. Meera Deshmukh
                    </span>
                    <span className="opacity-40">/</span>
                  </>
                )}
                <span>{activeNav.label}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <MagneticButton strength={0.14}>
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  className="inline-flex h-8 items-center gap-3 rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <Search className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                  <span>Search archive...</span>
                  <kbd className="rounded border border-[var(--border-tag)] bg-[var(--bg-tag)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                    Ctrl K
                  </kbd>
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                title={theme === "light" ? "Matte Charcoal Dark Mode" : "Cool Studio Slate Light Mode"}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" />
                ) : (
                  <Sun className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Main Content Workspace */}
          <main className="w-full min-w-0 flex-1 pb-24 lg:pb-16">
            <div className="workspace-inner mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-9">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            </div>
          </main>
        </div>

        {/* Full-Height Mobile/Tablet Slide-Over Navigation Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs"
              />
              <motion.aside
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 36 }}
                style={{
                  backgroundColor: "var(--bg-sidebar)",
                  borderColor: "var(--border-sidebar)",
                }}
                className="fixed inset-y-0 left-0 flex h-[100dvh] w-[82vw] max-w-[300px] flex-col border-r shadow-2xl"
              >
                <div
                  style={{ borderColor: "var(--border-sidebar)" }}
                  className="flex h-16 items-center justify-between border-b px-4"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold"
                    >
                      MD
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[var(--ink)]">
                        {FACULTY_PROFILE.name}
                      </div>
                      <div className="truncate font-mono text-[10px] text-[var(--ink-muted)]">
                        Dept. of AI &amp; DS
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
                  <div className="mb-2 px-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    Directory
                  </div>
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        aria-current={active ? "page" : undefined}
                        style={
                          active
                            ? {
                                backgroundColor: "var(--accent)",
                                color: "var(--accent-ink)",
                              }
                            : undefined
                        }
                        className={`flex min-h-[48px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                          active
                            ? ""
                            : "text-[var(--ink-body)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                        {active && (
                          <span
                            style={{ backgroundColor: "var(--nav-dot)" }}
                            className="ml-auto h-1.5 w-1.5 rounded-full"
                          />
                        )}
                      </Link>
                    );
                  })}

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        setCommandOpen(true);
                      }}
                      className="flex min-h-[48px] w-full items-center gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 text-sm font-medium text-[var(--ink-body)]"
                    >
                      <Search className="h-4 w-4 text-[var(--ink-muted)]" />
                      <span>Search archive...</span>
                    </button>
                  </div>
                </nav>

                <div
                  style={{ borderColor: "var(--border-sidebar)" }}
                  className="border-t px-4 py-5"
                >
                  <div className="mb-2 font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                    Academic Profiles
                  </div>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)]"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Single Global Command Palette Modal */}
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    </MotionConfig>
  );
}
