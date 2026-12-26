"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileBadge,
  Filter,
  Search,
  X,
} from "lucide-react";
import { PUBLICATIONS, type PublicationCategory } from "@/data/faculty";
import { CitationChart } from "@/components/CitationChart";
import { MaskedHeading } from "@/components/MaskedHeading";

type FilterOption = "All" | PublicationCategory;

const FILTER_OPTIONS: FilterOption[] = ["All", "Journal", "Conference", "Patent"];

export default function ResearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterOption>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const years = useMemo(() => {
    const unique = Array.from(new Set(PUBLICATIONS.map((p) => p.year))).sort((a, b) => b - a);
    return ["All", ...unique.map(String)];
  }, []);

  const filteredPublications = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesCategory = category === "All" || pub.category === category;
      const matchesYear = selectedYear === "All" || String(pub.year) === selectedYear;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        (pub.doi && pub.doi.toLowerCase().includes(q)) ||
        (pub.patentNumber && pub.patentNumber.toLowerCase().includes(q));
      return matchesCategory && matchesYear && matchesQuery;
    });
  }, [query, category, selectedYear]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyCitation = async (id: string, citation: string) => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(id);
      setToastMessage("Citation copied in APA format.");
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setToastMessage("Unable to access clipboard. Please copy manually.");
    }
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setSelectedYear("All");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--ink-muted)] uppercase">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            Scholarly Archive
          </div>
          <MaskedHeading
            as="h1"
            className="page-title font-serif font-medium tracking-tight text-[var(--ink)]"
          >
            Research &amp; Publications
          </MaskedHeading>
          <p className="mt-1.5 text-sm text-[var(--ink-body)]">
            Peer-reviewed journals, flagship conferences, and granted patents in
            Machine Learning, Computer Vision, and Edge AI.
          </p>
        </div>
        <div className="stone-card inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs text-[var(--ink-muted)]">
          Showing{" "}
          <span className="font-semibold text-[var(--ink)]">
            {filteredPublications.length}
          </span>{" "}
          of {PUBLICATIONS.length}
        </div>
      </div>

      {/* Chart */}
      <CitationChart />

      {/* Controls Bar */}
      <section className="stone-card rounded-xl border p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, journal, co-author, or DOI..."
              aria-label="Search publications"
              className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] py-2.5 pr-9 pl-10 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            <label htmlFor="year-filter" className="sr-only">
              Filter by year
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] px-3 py-2.5 font-mono text-base font-medium text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:w-auto sm:text-xs"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === "All" ? "All Years" : year}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-card)] pt-4">
          {FILTER_OPTIONS.map((opt) => {
            const active = category === opt;
            const count =
              opt === "All"
                ? PUBLICATIONS.length
                : PUBLICATIONS.filter((p) => p.category === opt).length;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setCategory(opt)}
                className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] ${
                  active
                    ? "text-[var(--accent-ink)]"
                    : "text-[var(--ink-body)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="research-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    style={{ backgroundColor: "var(--accent)" }}
                    className="absolute inset-0 rounded-md"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {opt}
                  <span className="font-mono text-[10px] opacity-75">
                    {count}
                  </span>
                </span>
              </button>
            );
          })}

          {(query || category !== "All" || selectedYear !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-medium text-[var(--rust)] underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      {/* Publications List */}
      <motion.div layout className="space-y-3.5">
        <AnimatePresence mode="popLayout">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((pub, idx) => {
              const isCopied = copiedId === pub.id;
              const isPatent = pub.category === "Patent";
              return (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.03, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="stone-card stone-card-hover rounded-xl border p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={
                          isPatent
                            ? { backgroundColor: "var(--rust-soft)", color: "var(--rust)" }
                            : undefined
                        }
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          isPatent ? "" : "mono-tag"
                        }`}
                      >
                        {pub.category}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                        {pub.year}
                      </span>
                      {pub.highlight && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)]">
                          <FileBadge className="h-3 w-3 text-[var(--rust)]" />
                          {pub.highlight}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub.id, pub.citation)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] sm:min-h-0 ${
                        isCopied
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                          : "border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-body)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Citation
                        </>
                      )}
                    </button>
                  </div>

                  <h2 className="mt-3 font-serif text-lg leading-snug font-medium text-[var(--ink)] sm:text-xl">
                    {pub.title}
                  </h2>

                  <p className="mt-1.5 text-xs font-medium text-[var(--ink-body)]">
                    {pub.authors}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-card)] pt-3">
                    <span className="text-xs italic text-[var(--ink-muted)]">
                      {pub.venue}
                    </span>

                    {pub.doi ? (
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-text)] hover:underline"
                      >
                        DOI: {pub.doi}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : pub.patentNumber ? (
                      <span
                        style={{ color: "var(--rust)" }}
                        className="font-mono text-[11px] font-semibold"
                      >
                        Patent: {pub.patentNumber}
                      </span>
                    ) : null}
                  </div>
                </motion.article>
              );
            })
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="stone-card rounded-xl border border-dashed p-10 text-center"
            >
              <p className="text-base font-medium text-[var(--ink)]">
                No matching publications found
              </p>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Try broadening your search terms or selecting a different year.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
                className="mt-4 rounded-lg px-4 py-2 text-xs font-medium hover:opacity-90"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            role="status"
            aria-live="polite"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
            className="fixed right-4 bottom-24 z-50 flex items-center gap-2 rounded-lg px-4 py-3 text-xs font-medium shadow-lg lg:right-8 lg:bottom-8"
          >
            <Check className="h-4 w-4" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
