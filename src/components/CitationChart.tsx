"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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

  const width = 700;
  const height = compact ? 225 : 265;
  const padLeft = 38;
  const padRight = 40;
  const padTop = 24;
  const padBottom = 32;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxPapers = 12;
  const maxCitations = 800;

  const slotW = innerW / ANNUAL_RESEARCH_OUTPUT.length;
  const barW = Math.min(34, slotW * 0.44);

  const points = ANNUAL_RESEARCH_OUTPUT.map((d, i) => {
    const cx = padLeft + slotW * i + slotW / 2;
    const cy = padTop + innerH - (d.citations / maxCitations) * innerH;
    return { cx, cy, data: d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx.toFixed(1)} ${p.cy.toFixed(1)}`)
    .join(" ");

  const activeData = hoveredIdx !== null ? ANNUAL_RESEARCH_OUTPUT[hoveredIdx] : null;
  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <section className="border border-[#D8D3C8] bg-[#F5F2EB]/65 p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#D8D3C8] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
            Fig. 01 · Impact Telemetry (2020–2026)
          </div>
          <h2 className="mt-1 font-serif text-xl font-medium text-[#151816] sm:text-2xl">
            Research Output &amp; Citations
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-[#575B56] tabular-nums">
            <span>
              <strong className="font-semibold text-[#151816]">
                {totalCitations.toLocaleString()}
              </strong>{" "}
              TOTAL CITATIONS
            </span>
            <span>
              <strong className="font-semibold text-[#151816]">
                {totalPapers}
              </strong>{" "}
              INDEXED WORKS
            </span>
          </div>
        </div>

        {/* Sharp Ledger Mode Switcher */}
        <div className="inline-flex self-start border border-[#D8D3C8] bg-[#FAF8F4]">
          {CHART_MODES.map((item, idx) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  idx > 0 ? "border-l border-[#D8D3C8]" : ""
                } ${
                  active
                    ? "bg-[#144538] text-[#FAF8F4]"
                    : "text-[#575B56] hover:bg-[#EFECE3] hover:text-[#151816]"
                }`}
              >
                {item.label}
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
          {/* Dashed hairline gridlines in #D8D3C8 */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padTop + innerH - t * innerH;
            return (
              <g key={t}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="#D8D3C8"
                  strokeDasharray={t === 0 ? undefined : "3 4"}
                  strokeWidth={1}
                />
                {mode !== "citations" && (
                  <text
                    x={padLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-[#575B56] font-mono text-[10px] tabular-nums"
                  >
                    {Math.round(t * maxPapers)}
                  </text>
                )}
                {mode !== "papers" && (
                  <text
                    x={width - padRight + 8}
                    y={y + 3.5}
                    textAnchor="start"
                    className="fill-[#151816] font-mono text-[10px] tabular-nums"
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
              fill="#EFECE3"
              opacity={0.9}
            />
          )}

          {/* Stacked Dossier Bars: Journals #144538, Conferences #4E6E63, Patents #B45309 */}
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
                  style={{ opacity: isDim ? 0.32 : 1 }}
                >
                  <motion.rect
                    x={x}
                    width={barW}
                    fill="#144538"
                    initial={{ y: baseBottom, height: 0 }}
                    animate={{ y: jY, height: Math.max(jH - 1, 0) }}
                    transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.rect
                    x={x}
                    width={barW}
                    fill="#4E6E63"
                    initial={{ y: baseBottom, height: 0 }}
                    animate={{ y: cY, height: Math.max(cH - 1, 0) }}
                    transition={{ duration: 0.5, delay: 0.06 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {d.patents > 0 && (
                    <motion.rect
                      x={x}
                      width={barW}
                      fill="#B45309"
                      initial={{ y: baseBottom, height: 0 }}
                      animate={{ y: pY, height: Math.max(pH - 1, 0) }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </g>
              );
            })}

          {/* Crisp Charcoal Citations Line (#151816) with warm paper hollow nodes */}
          {mode !== "papers" && (
            <g>
              <motion.path
                d={linePath}
                fill="none"
                stroke="#151816"
                strokeWidth={1.75}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              {points.map((p, i) => (
                <circle
                  key={p.data.year}
                  cx={p.cx}
                  cy={p.cy}
                  r={hoveredIdx === i ? 5 : 3.5}
                  fill="#FAF8F4"
                  stroke="#151816"
                  strokeWidth={hoveredIdx === i ? 2.25 : 1.75}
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
              className={`font-mono text-[11px] tabular-nums ${
                hoveredIdx === i
                  ? "fill-[#151816] font-semibold"
                  : "fill-[#575B56]"
              }`}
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
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.14 }}
              style={{
                left: `${Math.min(Math.max((activePoint.cx / width) * 100, 18), 82)}%`,
              }}
              className="pointer-events-none absolute top-0 z-20 -translate-x-1/2 border border-[#151816]/25 bg-[#FAF8F4] px-3.5 py-2.5 text-[#151816] shadow-md"
            >
              <div className="mb-1 flex items-center justify-between gap-5 border-b border-[#D8D3C8] pb-1 font-mono text-[11px] tabular-nums">
                <span className="font-semibold">{activeData.year}</span>
                <span className="font-semibold text-[#144538]">
                  {activeData.citations} cites
                </span>
              </div>
              <div className="space-y-0.5 font-mono text-[10px] text-[#575B56] tabular-nums">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#144538]" />
                    JRNL
                  </span>
                  <span className="font-semibold text-[#151816]">{activeData.journals}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#4E6E63]" />
                    CONF
                  </span>
                  <span className="font-semibold text-[#151816]">{activeData.conferences}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#B45309]" />
                    PTNT
                  </span>
                  <span className="font-semibold text-[#B45309]">{activeData.patents}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D3C8] pt-3 font-mono text-[10px] tracking-[0.08em] text-[#575B56] uppercase">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#144538]" />
            Journals
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#4E6E63]" />
            Conferences
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#B45309]" />
            Patents
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[2px] w-4 bg-[#151816]" />
            Citations
          </span>
        </div>
        <span>Hover column to inspect</span>
      </div>
    </section>
  );
}
