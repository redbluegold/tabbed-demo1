"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  CornerDownLeft,
  GraduationCap,
  LayoutGrid,
  Mail,
  Search,
  X,
} from "lucide-react";
import { COURSES, PUBLICATIONS } from "@/data/faculty";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  group: "Navigation" | "Publications" | "Courses";
  href: string;
  badge?: string;
}

const NAV_COMMANDS: CommandItem[] = [
  { id: "nav-home", title: "Overview", subtitle: "Faculty profile, metrics, grant spotlight & lineage", group: "Navigation", href: "/" },
  { id: "nav-research", title: "Research & Publications", subtitle: "Journals, conferences, and granted patents", group: "Navigation", href: "/research" },
  { id: "nav-academics", title: "Academics & Mentorship", subtitle: "Courses taught, syllabi & student capstones", group: "Navigation", href: "/academics" },
  { id: "nav-contact", title: "Lab & Contact", subtitle: "Cabin location, lab hours & inquiry form", group: "Navigation", href: "/contact" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const pubItems: CommandItem[] = PUBLICATIONS.map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: `${p.venue} · ${p.year}`,
      group: "Publications",
      href: "/research",
      badge: p.category,
    }));

    const courseItems: CommandItem[] = COURSES.map((c) => ({
      id: c.id,
      title: `${c.code}: ${c.title}`,
      subtitle: `${c.semester} · ${c.credits} Credits`,
      group: "Courses",
      href: "/academics",
      badge: c.level,
    }));

    return [...NAV_COMMANDS, ...pubItems, ...courseItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...NAV_COMMANDS,
        ...allItems.filter((i) => i.group === "Publications").slice(0, 3),
        ...allItems.filter((i) => i.group === "Courses").slice(0, 2),
      ];
    }
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.badge && item.badge.toLowerCase().includes(q))
    );
  }, [query, allItems]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        router.push(filtered[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, router, onClose]);

  const getIcon = (item: CommandItem) => {
    if (item.group === "Navigation") {
      if (item.href === "/") return LayoutGrid;
      if (item.href === "/research") return BookOpen;
      if (item.href === "/academics") return GraduationCap;
      return Mail;
    }
    return item.group === "Publications" ? BookOpen : GraduationCap;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171715]/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="stone-card relative z-10 w-full max-w-xl overflow-hidden rounded-xl border"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-card)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, research paper, patent, or course..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded border border-[var(--border-card)] p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <div className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const Icon = getIcon(item);
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          router.push(item.href);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          isSelected ? "bg-[var(--bg-card-subtle)]" : ""
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--ink-body)]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-[var(--ink)]">
                              {item.title}
                            </div>
                            <div className="truncate text-xs text-[var(--ink-muted)]">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {item.badge && (
                            <span
                              className={`hidden rounded px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-flex ${
                                item.badge === "Patent"
                                  ? "bg-[var(--rust-soft)] text-[var(--rust)]"
                                  : "mono-tag"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-opacity ${
                              isSelected ? "text-[var(--rust)] opacity-100" : "opacity-0"
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-[var(--ink)]">
                    No results for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    Try searching &ldquo;Vision&rdquo;, &ldquo;Patent&rdquo;, or &ldquo;Machine Learning&rdquo;.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border-tag)] bg-[var(--bg-tag)] px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border-tag)] bg-[var(--bg-tag)] px-1.5 py-0.5 font-mono text-[10px]">
                    <CornerDownLeft className="inline h-2.5 w-2.5" />
                  </kbd>
                  Jump
                </span>
              </div>
              <span className="font-mono text-[10px]">ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
