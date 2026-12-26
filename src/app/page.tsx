"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import {
  ACADEMIC_LINEAGE,
  DEPARTMENT_METRICS,
  FACULTY_PROFILE,
  FEATURED_BREAKTHROUGH,
  VISION_MISSION,
} from "@/data/faculty";

export default function OverviewPage() {
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    if (!spotlightOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSpotlightOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [spotlightOpen]);

  return (
    <div className="divide-y divide-[#D8D3C8]">
      {/* Asymmetric 2-Column Editorial Hero separated by 1px vertical hairline */}
      <section className="grid gap-8 pb-8 md:grid-cols-[1fr_290px] md:gap-0 md:divide-x md:divide-[#D8D3C8] lg:grid-cols-[1fr_320px] lg:pb-10">
        {/* Left Column: Serif Name, Metadata, Interactive Specialty Tags, Rectangular CTAs */}
        <div className="flex flex-col justify-between gap-6 md:pr-8 lg:pr-12">
          <div>
            <div className="mb-3 font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
              Dossier 01 · Faculty Profile · Dept. of AI &amp; Data Science
            </div>
            <h1 className="font-serif text-[clamp(2.35rem,4.6vw,3.75rem)] leading-[1.04] font-medium tracking-tight text-[#151816]">
              {FACULTY_PROFILE.fullName}
            </h1>
            <p className="mt-3 font-mono text-xs font-medium tracking-[0.06em] text-[#144538] uppercase">
              {FACULTY_PROFILE.role}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#575B56]">
              {FACULTY_PROFILE.institution} · {FACULTY_PROFILE.cabin}
            </p>

            {/* Concise Bio Summary */}
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#575B56]">
              {FACULTY_PROFILE.messageFromHod[0]}
            </p>

            {/* Minimal Bordered Index Specialty Tags — Click navigates & pre-filters /research */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[9px] tracking-[0.16em] text-[#575B56] uppercase">
                Index Tags (Select to Filter Archive)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[...FACULTY_PROFILE.specializations, ...FACULTY_PROFILE.secondaryAreas].map(
                  (tag) => (
                    <Link
                      key={tag}
                      href={`/research?q=${encodeURIComponent(tag)}`}
                      className="rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-2.5 py-1 font-mono text-[11px] text-[#151816] transition-colors hover:border-[#144538] hover:bg-[#144538] hover:text-[#FAF8F4]"
                    >
                      {tag}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>

          {/* High-Contrast Rectangular CTAs */}
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/research"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none bg-[#144538] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#0E342A]"
            >
              Explore Publications
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-none border border-[#151816] bg-transparent px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#151816] uppercase transition-colors hover:bg-[#151816] hover:text-[#FAF8F4]"
            >
              Book Consultation
            </Link>
          </div>
        </div>

        {/* Right Column: Optical Viewfinder Portrait with Corner Crop Marks */}
        <div className="mx-auto flex w-full max-w-[260px] flex-col justify-center md:max-w-none md:pl-8 lg:pl-10">
          <div className="relative p-3">
            {/* Delicate L-shaped Optical Viewfinder Corner Brackets in #144538 */}
            <span aria-hidden="true" className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#144538]" />
            <span aria-hidden="true" className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#144538]" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#144538]" />
            <span aria-hidden="true" className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#144538]" />

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D8D3C8] bg-[#EFECE3]">
              <img
                src="/hod-portrait.jpg"
                alt={FACULTY_PROFILE.fullName}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-[#D8D3C8] pt-2 font-mono text-[10px] tracking-[0.08em] text-[#575B56] uppercase">
            <span>ID: HOD-AIDS // RM 304</span>
            <span className="text-[#144538]">+ AAVL</span>
          </div>
        </div>
      </section>

      {/* Editorial Metrics Strip — Divided by 1px vertical hairlines (no boxed cards) */}
      <section aria-label="Faculty statistics" className="py-7 lg:py-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-[#D8D3C8] border-y border-[#D8D3C8] md:grid-cols-4 md:divide-y-0">
          {DEPARTMENT_METRICS.map((metric) => (
            <div key={metric.id} className="px-4 py-5 first:pl-0 md:px-6 md:first:pl-2">
              <div className="font-serif text-4xl font-medium tracking-tight text-[#151816] tabular-nums lg:text-5xl">
                {metric.value}
                <span className={metric.id === "patents" ? "text-[#B45309]" : "text-[#144538]"}>
                  {metric.suffix}
                </span>
              </div>
              <div className="mt-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#151816] uppercase">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-[#575B56]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Message from the HOD — Editorial Pull-Letter */}
      <section className="py-8 lg:py-10">
        <div className="border-l-2 border-[#144538] pl-5 sm:pl-8">
          <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#144538] uppercase">
            Pull-Letter · From the Office of the Head
          </div>
          <div className="max-w-3xl space-y-4 text-[15px] leading-[1.75] text-[#151816]/90">
            <p className="first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.88] first-letter:font-medium first-letter:text-[#144538]">
              {FACULTY_PROFILE.messageFromHod[1]}
            </p>
            <p className="text-[#575B56]">{FACULTY_PROFILE.messageFromHod[2]}</p>
          </div>
          <div className="mt-5 font-mono text-[11px] tracking-[0.06em] text-[#575B56] uppercase">
            — {FACULTY_PROFILE.name}, Professor &amp; Head of Department
          </div>
        </div>
      </section>

      {/* Featured Patent / Funded Grant Ledger Band */}
      <section className="py-8 lg:py-10">
        <div className="grid gap-6 border border-[#D8D3C8] bg-[#F5F2EB]/70 p-6 lg:grid-cols-[1fr_240px] lg:items-center lg:gap-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase">
              <span className="border border-[#B45309]/40 bg-[#F7ECDC] px-2 py-0.5 font-semibold tracking-[0.1em] text-[#B45309]">
                {FEATURED_BREAKTHROUGH.badge}
              </span>
              <span className="border border-[#D8D3C8] bg-[#FAF8F4] px-2 py-0.5 text-[#151816] tabular-nums">
                Patent {FEATURED_BREAKTHROUGH.patentNumber}
              </span>
              <span className="text-[#575B56] tabular-nums">{FEATURED_BREAKTHROUGH.period}</span>
            </div>
            <h2 className="font-serif text-2xl leading-snug font-medium text-[#151816] sm:text-[26px]">
              {FEATURED_BREAKTHROUGH.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#575B56]">
              {FEATURED_BREAKTHROUGH.summary}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#D8D3C8] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#575B56] uppercase">
                Grant Value
              </div>
              <div className="mt-1 font-serif text-3xl font-medium text-[#151816] tabular-nums">
                {FEATURED_BREAKTHROUGH.grantValue}
              </div>
              <div className="mt-1 font-mono text-[10px] text-[#575B56]">
                {FEATURED_BREAKTHROUGH.fundingAgency}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              className="inline-flex min-h-[42px] items-center justify-center rounded-none border border-[#144538] bg-[#FAF8F4] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#144538] uppercase transition-colors hover:bg-[#144538] hover:text-[#FAF8F4]"
            >
              Inspect Dossier Brief
            </button>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Flat 2-Column Hairline Split */}
      <section className="grid gap-8 py-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#D8D3C8] lg:py-10">
        <div className="md:pr-8">
          <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#144538] uppercase">
            01 · Vision Mandate
          </div>
          <h2 className="font-serif text-2xl font-medium text-[#151816]">
            Department Vision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#575B56]">
            {VISION_MISSION.vision}
          </p>
        </div>

        <div className="md:pl-8">
          <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#B45309] uppercase">
            02 · Strategic Pillars
          </div>
          <h2 className="font-serif text-2xl font-medium text-[#151816]">
            Department Mission
          </h2>
          <ul className="mt-3 divide-y divide-[#D8D3C8]/70">
            {VISION_MISSION.mission.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 py-2.5 text-sm leading-relaxed text-[#575B56] first:pt-0"
              >
                <span className="font-mono text-[11px] font-semibold text-[#144538] tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Academic Lineage — Chronological Editorial Ledger */}
      <section className="pt-8 lg:pt-10">
        <div className="mb-5 flex items-end justify-between border-b border-[#151816]/20 pb-3">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#575B56] uppercase">
              Credentials &amp; Training
            </div>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#151816] sm:text-3xl">
              Academic Lineage
            </h2>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#575B56] uppercase sm:inline">
            Chronological Ledger
          </span>
        </div>

        <div className="divide-y divide-[#D8D3C8]">
          {ACADEMIC_LINEAGE.map((entry) => (
            <div
              key={entry.degree}
              className="grid gap-2 py-5 sm:grid-cols-[88px_1fr] sm:gap-6"
            >
              <div className="font-mono text-sm font-semibold text-[#144538] tabular-nums">
                {entry.year}
              </div>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="border border-[#151816]/25 bg-[#F5F2EB] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#151816] uppercase">
                    {entry.degree}
                  </span>
                  <h3 className="text-base font-semibold text-[#151816]">
                    {entry.field}
                  </h3>
                </div>
                <div className="mt-1 font-mono text-xs text-[#575B56]">
                  {entry.institution} — {entry.location}
                </div>
                <p className="mt-2 font-serif text-[15px] italic text-[#575B56]">
                  &ldquo;{entry.thesis}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Breakthrough Brief Modal */}
      <AnimatePresence>
        {spotlightOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSpotlightOpen(false)}
              className="fixed inset-0 bg-[#151816]/45 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="spotlight-modal-title"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[86svh] w-full max-w-2xl overflow-y-auto border border-[#151816]/30 bg-[#FAF8F4] shadow-2xl"
            >
              <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[#D8D3C8] bg-[#F5F2EB] px-6 py-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
                    <span className="border border-[#B45309]/40 bg-[#F7ECDC] px-2 py-0.5 font-semibold text-[#B45309]">
                      {FEATURED_BREAKTHROUGH.badge}
                    </span>
                    <span className="text-[#575B56] tabular-nums">
                      {FEATURED_BREAKTHROUGH.patentNumber} · {FEATURED_BREAKTHROUGH.grantValue}
                    </span>
                  </div>
                  <h2
                    id="spotlight-modal-title"
                    className="mt-2 font-serif text-xl font-medium text-[#151816] sm:text-2xl"
                  >
                    {FEATURED_BREAKTHROUGH.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  aria-label="Close brief"
                  className="border border-[#D8D3C8] bg-[#FAF8F4] p-2 text-[#575B56] hover:text-[#151816]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-[#575B56]">
                  {FEATURED_BREAKTHROUGH.summary}
                </p>

                <div className="grid grid-cols-2 divide-x divide-y divide-[#D8D3C8] border border-[#D8D3C8] sm:grid-cols-4 sm:divide-y-0">
                  {FEATURED_BREAKTHROUGH.impactMetrics.map((m) => (
                    <div key={m.label} className="p-3 text-center">
                      <div className="font-serif text-2xl font-medium text-[#144538] tabular-nums">
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] text-[#575B56] uppercase">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#575B56] uppercase">
                    Technical Highlights
                  </h3>
                  <ul className="space-y-2">
                    {FEATURED_BREAKTHROUGH.technicalHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#575B56]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#144538]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#D8D3C8] bg-[#F5F2EB] px-6 py-3.5">
                <span className="font-mono text-[10px] tracking-[0.08em] text-[#575B56] uppercase">
                  Status: {FEATURED_BREAKTHROUGH.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  className="bg-[#144538] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FAF8F4] uppercase hover:bg-[#0E342A]"
                >
                  Close Brief
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
