"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { COURSES, PUBLICATIONS } from "@/data/faculty";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  group: "Dossier Tabs" | "Publications" | "Courses";
  href: string;
  badge?: string;
}

const NAV_COMMANDS: CommandItem[] = [
  { id: "nav-home", title: "01 Overview", subtitle: "Faculty dossier, viewfinder portrait, metrics & lineage", group: "Dossier Tabs", href: "/" },
  { id: "nav-research", title: "02 Research & Publications", subtitle: "Impact chart, searchable archival ledger & citations", group: "Dossier Tabs", href: "/research" },
  { id: "nav-academics", title: "03 Academics & Mentorship", subtitle: "Courses taught, syllabi & student capstones", group: "Dossier Tabs", href: "/academics" },
  { id: "nav-contact", title: "04 Lab & Contact", subtitle: "Cabin location, AAVL specs, hours & inquiry form", group: "Dossier Tabs", href: "/contact" },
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
      href: `/research?q=${encodeURIComponent(p.title.split(" ").slice(0, 3).join(" "))}`,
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

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Archival index search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#151816]/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-sm border border-[#151816]/30 bg-[#FAF8F4] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#D8D3C8] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#144538]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dossier tabs, publications, patents, or courses..."
                className="w-full bg-transparent text-sm text-[#151816] placeholder:text-[#575B56] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-none border border-[#D8D3C8] bg-[#F5F2EB] p-1 text-[#575B56] hover:text-[#151816]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#D8D3C8]/70">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  const isPatent = item.badge === "Patent";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        router.push(item.href);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        isSelected ? "bg-[#EFECE3]" : "hover:bg-[#F5F2EB]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9px] tracking-[0.12em] text-[#575B56] uppercase">
                            {item.group}
                          </span>
                          {item.badge && (
                            <span
                              className={`border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase ${
                                isPatent
                                  ? "border-[#B45309]/40 bg-[#F7ECDC] text-[#B45309]"
                                  : "border-[#D8D3C8] bg-[#F5F2EB] text-[#144538]"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-medium text-[#151816]">
                          {item.title}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[#575B56]">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                          isSelected ? "text-[#144538] opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-10 text-center">
                  <p className="font-serif text-lg text-[#151816]">
                    No entries matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#575B56]">
                    Try searching &ldquo;Vision&rdquo;, &ldquo;Patent&rdquo;, or &ldquo;Machine Learning&rdquo;.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#D8D3C8] bg-[#F5F2EB] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-[#575B56] uppercase">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="border border-[#D8D3C8] bg-[#FAF8F4] px-1.5 py-0.5">↑↓</kbd>
                  Move
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="border border-[#D8D3C8] bg-[#FAF8F4] px-1.5 py-0.5">
                    <CornerDownLeft className="inline h-2.5 w-2.5" />
                  </kbd>
                  Open
                </span>
              </div>
              <span>ESC</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
