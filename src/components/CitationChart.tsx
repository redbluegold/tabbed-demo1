"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, TrendingUp } from "lucide-react";
import { ANNUAL_RESEARCH_OUTPUT } from "@/data/faculty";

type ChartMode = "combined" | "citations" | "papers";

const CHART_MODES: { id: ChartMode; label: string }[] = [
  { id: "combined", label: "Combined" },
  { id: "citations", label: "Citations" },
  { id: "papers", label: "Papers" },
];

export function CitationChart({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<ChartMode>("combined");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const totalCitations = useMemo(
    () => ANNUAL_RESEARCH_OUTPUT.reduce((acc, d) => acc + d.citations, 0),
    []
  );
  const totalPapers = useMemo(
    () => ANNUAL_RESEARCH_OUTPUT.reduce((acc, d) => acc + d.totalPapers, 0),
    []
  );

  const width = 680;
  const height = compact ? 225 : 265;
  const padLeft = 40;
  const padRight = 40;
  const padTop = 24;
  const padBottom = 32;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxPapers = 12;
  const maxCitations = 800;

  const slotW = innerW / ANNUAL_RESEARCH_OUTPUT.length;
  const barW = Math.min(32, slotW * 0.44);

  const points = ANNUAL_RESEARCH_OUTPUT.map((d, i) => {
    const cx = padLeft + slotW * i + slotW / 2;
    const cy = padTop + innerH - (d.citations / maxCitations) * innerH;
    return { cx, cy, data: d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx.toFixed(1)} ${p.cy.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].cx.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${points[0].cx.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const activeData = hoveredIdx !== null ? ANNUAL_RESEARCH_OUTPUT[hoveredIdx] : null;
  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="stone-card rounded-xl border p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
            <BarChart3 className="h-3 w-3 text-[var(--chart-journal)]" />
            Impact Analytics · 2020–2026
          </div>
          <h2 className="mt-1.5 font-serif text-xl font-semibold text-[var(--ink)] sm:text-2xl">
            Research Output &amp; Citations
          </h2>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-body)]">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-[var(--chart-cite)]" />
              <span className="font-mono font-semibold text-[var(--ink)]">
                {totalCitations.toLocaleString()}
              </span>{" "}
              total citations
            </span>
            <span>
              <span className="font-mono font-semibold text-[var(--ink)]">
                {totalPapers}
              </span>{" "}
              papers &amp; patents
            </span>
          </div>
        </div>

        <div className="inline-flex self-start rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1">
          {CHART_MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active ? "text-[var(--accent-ink)]" : "text-[var(--ink-body)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`chart-mode-${compact ? "home" : "research"}`}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    style={{ backgroundColor: "var(--accent)" }}
                    className="absolute inset-0 rounded-md"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-5 w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none overflow-visible"
          role="img"
          aria-label="Research publications and citations chart from 2020 to 2026"
        >
          <defs>
            <linearGradient id="skyAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-cite)" stopOpacity="0.20" />
              <stop offset="100%" stopColor="var(--chart-cite)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padTop + innerH - t * innerH;
            return (
              <g key={t}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="var(--border-card)"
                  strokeDasharray={t === 0 ? undefined : "3 4"}
                  strokeWidth={1}
                />
                {mode !== "citations" && (
                  <text
                    x={padLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    style={{ fill: "var(--ink-muted)" }}
                    className="font-mono text-[10px]"
                  >
                    {Math.round(t * maxPapers)}
                  </text>
                )}
                {mode !== "papers" && (
                  <text
                    x={width - padRight + 8}
                    y={y + 3.5}
                    textAnchor="start"
                    style={{ fill: "var(--chart-cite)" }}
                    className="font-mono text-[10px]"
                  >
                    {Math.round(t * maxCitations)}
                  </text>
                )}
              </g>
            );
          })}

          {activePoint && (
            <rect
              x={activePoint.cx - slotW / 2 + 4}
              y={padTop}
              width={slotW - 8}
              height={innerH}
              rx={6}
              fill="var(--bg-card-subtle)"
              opacity={0.9}
            />
          )}

          {/* Stacked Academic Bars: Journals (Deep Teal), Conferences (Cool Slate), Patents (Warm Gold) */}
          {mode !== "citations" &&
            ANNUAL_RESEARCH_OUTPUT.map((d, i) => {
              const cx = padLeft + slotW * i + slotW / 2;
              const x = cx - barW / 2;
              const jH = (d.journals / maxPapers) * innerH;
              const cH = (d.conferences / maxPapers) * innerH;
              const pH = (d.patents / maxPapers) * innerH;

              const baseBottom = padTop + innerH;
              const jY = baseBottom - jH;
              const cY = jY - cH;
              const pY = cY - pH;
              const isDim = hoveredIdx !== null && hoveredIdx !== i;

              return (
                <g
                  key={d.year}
                  className="transition-opacity duration-200"
                  style={{ opacity: isDim ? 0.35 : 1 }}
                >
                  <motion.rect
                    x={x}
                    width={barW}
                    rx={2}
                    fill="var(--chart-journal)"
                    initial={{ y: baseBottom, height: 0 }}
                    animate={{ y: jY, height: Math.max(jH - 1.5, 0) }}
                    transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.rect
                    x={x}
                    width={barW}
                    rx={2}
                    fill="var(--chart-conf)"
                    initial={{ y: baseBottom, height: 0 }}
                    animate={{ y: cY, height: Math.max(cH - 1.5, 0) }}
                    transition={{ duration: 0.55, delay: 0.07 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {d.patents > 0 && (
                    <motion.rect
                      x={x}
                      width={barW}
                      rx={2}
                      fill="var(--chart-patent)"
                      initial={{ y: baseBottom, height: 0 }}
                      animate={{ y: pY, height: Math.max(pH - 1.5, 0) }}
                      transition={{ duration: 0.55, delay: 0.12 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </g>
              );
            })}

          {/* Citations Trend Line & Soft Blue Area Fill */}
          {mode !== "papers" && (
            <g>
              <motion.path
                d={areaPath}
                fill="url(#skyAreaGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: mode === "citations" ? 1 : 0.72 }}
                transition={{ duration: 0.6 }}
              />
              <motion.path
                d={linePath}
                fill="none"
                stroke="var(--chart-cite)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              {points.map((p, i) => (
                <circle
                  key={p.data.year}
                  cx={p.cx}
                  cy={p.cy}
                  r={hoveredIdx === i ? 5 : 3}
                  fill="var(--bg-card)"
                  stroke="var(--chart-cite)"
                  strokeWidth={2}
                />
              ))}
            </g>
          )}

          {points.map((p, i) => (
            <text
              key={p.data.year}
              x={p.cx}
              y={height - 10}
              textAnchor="middle"
              style={{
                fill: hoveredIdx === i ? "var(--ink)" : "var(--ink-muted)",
              }}
              className="font-mono text-[11px] font-medium"
            >
              {p.data.year}
            </text>
          ))}

          {points.map((p, i) => (
            <rect
              key={`hit-${p.data.year}`}
              x={padLeft + slotW * i}
              y={padTop}
              width={slotW}
              height={innerH + padBottom}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(i)}
              onBlur={() => setHoveredIdx(null)}
              tabIndex={0}
              aria-label={`${p.data.year}: ${p.data.totalPapers} outputs, ${p.data.citations} citations`}
            />
          ))}
        </svg>

        <AnimatePresence>
          {activeData && activePoint && (
            <motion.div
              key={activeData.year}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.14 }}
              style={{
                left: `${Math.min(Math.max((activePoint.cx / width) * 100, 18), 82)}%`,
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-card)",
                boxShadow: "var(--shadow-card-hover)",
              }}
              className="pointer-events-none absolute top-0 z-20 -translate-x-1/2 rounded-lg border px-3.5 py-2.5 text-[var(--ink)]"
            >
              <div className="mb-1 flex items-center justify-between gap-4 border-b border-[var(--border-card)] pb-1">
                <span className="font-mono text-xs font-semibold">{activeData.year}</span>
                <span
                  style={{ color: "var(--chart-cite)" }}
                  className="font-mono text-[11px] font-semibold"
                >
                  {activeData.citations} cites
                </span>
              </div>
              <div className="space-y-0.5 text-[11px] text-[var(--ink-body)]">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: "var(--chart-journal)" }}
                      className="h-2 w-2 rounded-xs"
                    />
                    Journals
                  </span>
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    {activeData.journals}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: "var(--chart-conf)" }}
                      className="h-2 w-2 rounded-xs"
                    />
                    Conferences
                  </span>
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    {activeData.conferences}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: "var(--chart-patent)" }}
                      className="h-2 w-2 rounded-xs"
                    />
                    Patents
                  </span>
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    {activeData.patents}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-card)] pt-3 text-xs text-[var(--ink-muted)]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span
              style={{ backgroundColor: "var(--chart-journal)" }}
              className="h-2.5 w-2.5 rounded-xs"
            />
            Journals
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              style={{ backgroundColor: "var(--chart-conf)" }}
              className="h-2.5 w-2.5 rounded-xs"
            />
            Conferences
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              style={{ backgroundColor: "var(--chart-patent)" }}
              className="h-2.5 w-2.5 rounded-xs"
            />
            Patents
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              style={{ backgroundColor: "var(--chart-cite)" }}
              className="h-[2px] w-4 rounded-full"
            />
            Citations
          </span>
        </div>
        <span className="font-mono text-[10px]">Hover year for details</span>
      </div>
    </motion.section>
  );
}
