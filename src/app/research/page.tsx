"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Copy, ExternalLink, Search, X } from "lucide-react";
import { PUBLICATIONS, type PublicationCategory } from "@/data/faculty";
import { CitationChart } from "@/components/CitationChart";

type FilterOption = "All" | PublicationCategory;

const FILTER_OPTIONS: FilterOption[] = ["All", "Journal", "Conference", "Patent"];

function ResearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<FilterOption>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const qParam = searchParams.get("q");
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [searchParams]);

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

  const handleCopyCitation = async (
    e: React.MouseEvent,
    id: string,
    citation: string
  ) => {
    e.stopPropagation();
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#151816]/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
            Dossier 02 · Indexed Works &amp; Patents
          </div>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#151816] sm:text-4xl">
            Research &amp; Publications
          </h1>
        </div>
        <div className="font-mono text-xs text-[#575B56] tabular-nums">
          SHOWING{" "}
          <strong className="font-semibold text-[#151816]">
            {filteredPublications.length}
          </strong>{" "}
          / {PUBLICATIONS.length} RECORDS
        </div>
      </div>

      {/* Impact Analytics Chart */}
      <CitationChart />

      {/* Unified Archival Ledger Controls */}
      <section className="border border-[#D8D3C8] bg-[#F5F2EB]/65">
        <div className="flex flex-col divide-y divide-[#D8D3C8] md:flex-row md:divide-x md:divide-y-0">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#144538]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter ledger by title, venue, author, or DOI..."
              aria-label="Search publications"
              className="w-full bg-transparent py-3 pr-9 pl-10 text-base text-[#151816] placeholder:text-[#575B56] focus:bg-[#FAF8F4] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#575B56] hover:text-[#151816]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Year Select */}
          <div className="flex items-center px-3 py-1 md:w-36">
            <label htmlFor="year-filter" className="sr-only">
              Filter by year
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full bg-transparent py-2 font-mono text-base font-medium text-[#151816] focus:outline-none sm:text-xs"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === "All" ? "ALL YEARS" : year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center border-t border-[#D8D3C8]">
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
                className={`border-r border-[#D8D3C8] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "bg-[#144538] text-[#FAF8F4]"
                    : "text-[#575B56] hover:bg-[#EFECE3] hover:text-[#151816]"
                }`}
              >
                {opt} <span className="ml-1 opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}

          {(query || category !== "All" || selectedYear !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#B45309] uppercase hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Expandable Archival Ledger Table */}
      <section className="border-t border-[#151816]/25">
        {/* Desktop Ledger Column Headers */}
        <div className="hidden grid-cols-[64px_138px_1fr_132px] gap-4 border-b border-[#D8D3C8] py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#575B56] uppercase md:grid">
          <span>Year</span>
          <span>Type &amp; Badge</span>
          <span>Title &amp; Authors</span>
          <span className="text-right">Action</span>
        </div>

        <div className="divide-y divide-[#D8D3C8] border-b border-[#D8D3C8]">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((pub) => {
              const isCopied = copiedId === pub.id;
              const isPatent = pub.category === "Patent";
              const isOpen = expandedId === pub.id;
              return (
                <div key={pub.id} className="transition-colors hover:bg-[#F5F2EB]/60">
                  {/* Ledger Row Trigger */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : pub.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setExpandedId(isOpen ? null : pub.id);
                      }
                    }}
                    className="grid cursor-pointer gap-3 py-4 md:grid-cols-[64px_138px_1fr_132px] md:items-start md:gap-4"
                  >
                    {/* Year */}
                    <div className="flex items-center justify-between md:block">
                      <span className="font-mono text-sm font-semibold text-[#151816] tabular-nums">
                        {pub.year}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#575B56] transition-transform md:hidden ${
                          isOpen ? "rotate-180 text-[#144538]" : ""
                        }`}
                      />
                    </div>

                    {/* Type & Badge */}
                    <div className="flex flex-wrap items-center gap-1.5 md:flex-col md:items-start">
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase ${
                          isPatent
                            ? "border-[#B45309]/40 bg-[#F7ECDC] text-[#B45309]"
                            : pub.category === "Journal"
                              ? "border-[#144538]/35 bg-[#E6EFEA] text-[#144538]"
                              : "border-[#4E6E63]/35 bg-[#ECEFEE] text-[#4E6E63]"
                        }`}
                      >
                        {pub.category}
                      </span>
                      {pub.highlight && (
                        <span className="font-mono text-[10px] text-[#575B56]">
                          {pub.highlight}
                        </span>
                      )}
                    </div>

                    {/* Title & Authors */}
                    <div className="min-w-0">
                      <h2 className="font-serif text-[17px] leading-snug font-medium text-[#151816]">
                        {pub.title}
                      </h2>
                      <p className="mt-1 text-xs text-[#575B56]">{pub.authors}</p>
                      <p className="mt-0.5 text-xs italic text-[#575B56]/90">{pub.venue}</p>
                    </div>

                    {/* Copy Citation Action */}
                    <div className="flex items-center justify-start gap-2 md:justify-end">
                      <button
                        type="button"
                        onClick={(e) => handleCopyCitation(e, pub.id, pub.citation)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors ${
                          isCopied
                            ? "border-[#144538] bg-[#144538] text-[#FAF8F4]"
                            : "border-[#D8D3C8] bg-[#FAF8F4] text-[#151816] hover:border-[#144538]"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Cite
                          </>
                        )}
                      </button>
                      <ChevronDown
                        className={`hidden h-4 w-4 shrink-0 text-[#575B56] transition-transform md:block ${
                          isOpen ? "rotate-180 text-[#144538]" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expandable Archival Detail Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-4 border-l-2 border-[#144538] bg-[#F5F2EB] p-4 md:ml-[64px]">
                          <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#575B56] uppercase">
                            Bibliographic Record (APA)
                          </div>
                          <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#151816]">
                            {pub.citation}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-4">
                            {pub.doi ? (
                              <a
                                href={`https://doi.org/${pub.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#144538] hover:underline"
                              >
                                DOI: {pub.doi}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : pub.patentNumber ? (
                              <span className="font-mono text-[11px] font-semibold text-[#B45309]">
                                Registry No: {pub.patentNumber}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center">
              <p className="font-serif text-xl text-[#151816]">
                No ledger records matched your filter
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 bg-[#144538] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FAF8F4] uppercase"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-6 z-50 flex items-center gap-2 border border-[#144538] bg-[#144538] px-4 py-3 font-mono text-[11px] font-semibold text-[#FAF8F4] shadow-lg"
          >
            <Check className="h-3.5 w-3.5" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 font-mono text-xs text-[#575B56] uppercase">
          Loading research ledger...
        </div>
      }
    >
      <ResearchContent />
    </Suspense>
  );
}
