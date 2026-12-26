"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  FlaskConical,
  GraduationCap,
  MapPin,
  Quote,
  Target,
  X,
} from "lucide-react";
import {
  ACADEMIC_LINEAGE,
  DEPARTMENT_METRICS,
  FACULTY_PROFILE,
  FEATURED_BREAKTHROUGH,
  VISION_MISSION,
} from "@/data/faculty";
import { CountUpMetric } from "@/components/CountUpMetric";
import { CitationChart } from "@/components/CitationChart";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticButton } from "@/components/MagneticButton";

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
    <div className="space-y-8">
      {/* Live Status Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-tag)] bg-[var(--bg-tag)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink-body)]">
          <span
            style={{ backgroundColor: "var(--rust)" }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span>Open for Research Mentorship · Lab Active</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
          Academic Year{" "}
          <span className="font-semibold text-[var(--ink)]">2026–27</span>
        </span>
      </div>

      {/* Architectural Hero Card */}
      <section className="stone-card overflow-hidden rounded-xl border">
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[216px_1fr] md:items-center lg:gap-12">
          {/* Sharper Portrait Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-48 md:mx-0 md:w-full"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1.5">
              <img
                src="/hod-portrait.jpg"
                alt={FACULTY_PROFILE.fullName}
                className="h-full w-full rounded-[5px] object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Editorial Serif Hierarchy & Negative Space */}
          <div className="space-y-5">
            <div>
              <div className="mb-3 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                Department of AI &amp; Data Science · Faculty Profile
              </div>
              <MaskedHeading
                as="h1"
                className="font-serif text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-5xl"
              >
                {FACULTY_PROFILE.fullName}
              </MaskedHeading>
              <p className="mt-2.5 text-base font-medium text-[var(--accent-text)]">
                {FACULTY_PROFILE.role}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  {FACULTY_PROFILE.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {FACULTY_PROFILE.cabin}
                </span>
              </div>
            </div>

            {/* Uniform Monochrome Outlined Skill Tags */}
            <div className="flex flex-wrap gap-2">
              {[...FACULTY_PROFILE.specializations, ...FACULTY_PROFILE.secondaryAreas].map(
                (tag) => (
                  <span
                    key={tag}
                    className="mono-tag inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <Link
                  href="/research"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  Explore Publications
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] active:scale-[0.98]"
                >
                  Book Consultation
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Message from the HOD */}
        <div className="border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--ink-muted)]">
              <Quote className="h-3.5 w-3.5" />
            </div>
            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                Message from the HOD
              </h2>
              <div className="max-w-3xl space-y-2.5 text-sm leading-relaxed text-[var(--ink-body)]">
                {FACULTY_PROFILE.messageFromHod.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-1 text-xs font-semibold text-[var(--ink)]">
                — {FACULTY_PROFILE.name},{" "}
                <span className="font-normal text-[var(--ink-muted)]">
                  Professor &amp; Head of Department
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Metric Strip */}
      <section aria-label="Department and faculty metrics">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DEPARTMENT_METRICS.map((metric, idx) => (
            <CountUpMetric
              key={metric.id}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              detail={metric.detail}
              accent={metric.accent}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </section>

      {/* Featured Patent / Grant Spotlight Card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="stone-card rounded-xl border p-6 sm:p-8"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--rust-soft)",
                  color: "var(--rust)",
                }}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase"
              >
                <Award className="h-3 w-3" />
                {FEATURED_BREAKTHROUGH.badge}
              </span>
              <span className="mono-tag rounded-md px-2 py-0.5 font-mono text-[11px] font-medium">
                Patent {FEATURED_BREAKTHROUGH.patentNumber}
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {FEATURED_BREAKTHROUGH.period}
              </span>
            </div>

            <h2 className="font-serif text-2xl leading-snug font-medium text-[var(--ink)] sm:text-[26px]">
              {FEATURED_BREAKTHROUGH.title}
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-body)]">
              {FEATURED_BREAKTHROUGH.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {FEATURED_BREAKTHROUGH.impactMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-1.5"
                >
                  <div className="font-mono text-sm font-semibold text-[var(--ink)]">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-[var(--ink-muted)]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-5 lg:min-w-[224px]">
            <div>
              <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                Funded Grant Value
              </div>
              <div className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
                {FEATURED_BREAKTHROUGH.grantValue}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-body)]">
                {FEATURED_BREAKTHROUGH.fundingAgency}
              </div>
            </div>
            <MagneticButton className="w-full">
              <button
                type="button"
                onClick={() => setSpotlightOpen(true)}
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <FlaskConical className="h-3.5 w-3.5" />
                View Breakthrough Brief
              </button>
            </MagneticButton>
          </div>
        </div>
      </motion.section>

      {/* Research Output & Citations Chart */}
      <CitationChart compact />

      {/* Department Vision & Mission */}
      <section className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="stone-card stone-card-hover rounded-xl border p-6"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--accent-text)]">
              <Compass className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
                Department Vision
              </h2>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                Long-Term Mandate
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-body)]">
            {VISION_MISSION.vision}
          </p>
          <div className="mt-5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5 text-xs text-[var(--ink-body)]">
            <span className="font-mono font-semibold text-[var(--accent-text)]">
              FOCUS:
            </span>{" "}
            Reproducible science, edge-efficient models, and ethical engineering
            deployment.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="stone-card stone-card-hover rounded-xl border p-6"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--rust)]">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
                Department Mission
              </h2>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                Strategic Pillars
              </p>
            </div>
          </div>
          <ul className="space-y-3">
            {VISION_MISSION.mission.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-body)]"
              >
                <span className="mono-tag mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-semibold">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Academic Lineage Timeline */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="stone-card rounded-xl border p-6 sm:p-8"
      >
        <div className="mb-6 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--accent-text)]">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
              Academic Lineage
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Formal qualifications and doctoral research foundation
            </p>
          </div>
        </div>

        <div
          style={{ borderColor: "var(--border-card)" }}
          className="relative space-y-4 border-l pl-6"
        >
          {ACADEMIC_LINEAGE.map((entry, idx) => (
            <motion.div
              key={entry.degree}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span
                style={{
                  backgroundColor: idx === 0 ? "var(--rust)" : "var(--accent)",
                  borderColor: "var(--bg-card)",
                }}
                className="absolute top-2.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2"
              />
              <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4 transition-colors hover:border-[var(--accent)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                      className="rounded px-2 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      {entry.degree}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--ink)] sm:text-base">
                      {entry.field}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {entry.year}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-[var(--ink-body)]">
                  {entry.institution}{" "}
                  <span className="font-normal text-[var(--ink-muted)]">
                    · {entry.location}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink)]">Thesis:</span>{" "}
                  {entry.thesis}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Spotlight Brief Modal */}
      <AnimatePresence>
        {spotlightOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSpotlightOpen(false)}
              className="fixed inset-0 bg-[#171715]/50 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="spotlight-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              className="stone-card relative z-10 max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-xl border"
            >
              <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-6 py-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--rust-soft)",
                        color: "var(--rust)",
                      }}
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                    >
                      <Award className="h-3 w-3" />
                      {FEATURED_BREAKTHROUGH.badge}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {FEATURED_BREAKTHROUGH.patentNumber} · {FEATURED_BREAKTHROUGH.grantValue}
                    </span>
                  </div>
                  <h2
                    id="spotlight-modal-title"
                    className="mt-2 font-serif text-xl font-medium text-[var(--ink)] sm:text-2xl"
                  >
                    {FEATURED_BREAKTHROUGH.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  aria-label="Close breakthrough brief"
                  className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-[var(--ink-body)]">
                  {FEATURED_BREAKTHROUGH.summary}
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {FEATURED_BREAKTHROUGH.impactMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3 text-center"
                    >
                      <div className="font-mono text-lg font-semibold text-[var(--ink)]">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    Technical Highlights
                  </h3>
                  <ul className="space-y-2">
                    {FEATURED_BREAKTHROUGH.technicalHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-body)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    Consortium &amp; Collaborators
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FEATURED_BREAKTHROUGH.collaborators.map((c) => (
                      <span
                        key={c}
                        className="mono-tag rounded-md px-2.5 py-1 text-xs font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-6 py-3.5">
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Status: {FEATURED_BREAKTHROUGH.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="rounded-lg px-4 py-2 text-xs font-medium hover:opacity-90"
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
