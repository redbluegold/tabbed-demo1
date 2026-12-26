"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!spotlightOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSpotlightOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [spotlightOpen]);

  const scrollToMetric = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(DEPARTMENT_METRICS.length - 1, index));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: "smooth" });
      setActiveSlide(clamped);
    }
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const firstCard = el.children[0] as HTMLElement | undefined;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    const idx = Math.round(el.scrollLeft / Math.max(step, 1));
    setActiveSlide(Math.max(0, Math.min(DEPARTMENT_METRICS.length - 1, idx)));
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Live Status Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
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

      {/* Architectural Hero Card — Fits inside 100svh - nav on compact laptops & vertical stack on mobile */}
      <section className="stone-card overflow-hidden rounded-xl border">
        <div className="hero-section-grid grid gap-6 p-5 sm:p-8 md:grid-cols-[200px_1fr] md:items-center lg:gap-10">
          {/* Sharper Portrait Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-36 sm:w-44 md:mx-0 md:w-full"
          >
            <div className="hero-portrait-wrap relative aspect-[4/5] overflow-hidden rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1.5">
              <img
                src="/hod-portrait.jpg"
                alt={FACULTY_PROFILE.fullName}
                className="h-full w-full rounded-[5px] object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Editorial Serif Hierarchy */}
          <div className="space-y-4">
            <div>
              <div className="mb-2 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                Department of AI &amp; Data Science · Faculty Profile
              </div>
              <MaskedHeading
                as="h1"
                className="hero-title font-serif font-medium tracking-tight text-[var(--ink)]"
              >
                {FACULTY_PROFILE.fullName}
              </MaskedHeading>
              <p className="mt-2 text-sm font-medium text-[var(--accent-text)] sm:text-base">
                {FACULTY_PROFILE.role}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  {FACULTY_PROFILE.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {FACULTY_PROFILE.cabin}
                </span>
              </div>
            </div>

            {/* Uniform Monochrome Outlined Skill Tags */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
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

            {/* Primary Actions (min-h-48px on mobile via tap-target) */}
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="/research"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="tap-target inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98] sm:w-auto"
                >
                  Explore Publications
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="tap-target inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] active:scale-[0.98] sm:w-auto"
                >
                  Book Consultation
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Message from the HOD */}
        <div className="hero-message-strip border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-5 sm:p-7">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--ink-muted)]">
              <Quote className="h-3.5 w-3.5" />
            </div>
            <div className="space-y-2.5">
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                Message from the HOD
              </h2>
              <div className="max-w-3xl space-y-2 text-sm leading-relaxed text-[var(--ink-body)]">
                {FACULTY_PROFILE.messageFromHod.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-0.5 text-xs font-semibold text-[var(--ink)]">
                — {FACULTY_PROFILE.name},{" "}
                <span className="font-normal text-[var(--ink-muted)]">
                  Professor &amp; Head of Department
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip: Native horizontal scroll-snap swipe track on Mobile/Tablet, 4-col grid on Desktop */}
      <section aria-label="Department and faculty metrics">
        {/* Mobile & Tablet Swipeable Track */}
        <div className="lg:hidden">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="snap-track -mx-4 px-4 sm:-mx-6 sm:px-6"
          >
            {DEPARTMENT_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className="snap-card w-[82vw] max-w-[300px] sm:w-[44vw]"
              >
                <CountUpMetric
                  value={metric.value}
                  suffix={metric.suffix}
                  label={metric.label}
                  detail={metric.detail}
                  accent={metric.accent}
                  delay={idx * 0.04}
                />
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              {DEPARTMENT_METRICS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToMetric(idx)}
                  aria-label={`View metric ${idx + 1}: ${m.label}`}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSlide === idx
                      ? "w-5 bg-[var(--accent)]"
                      : "w-1.5 bg-[var(--border-card)]"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToMetric(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Previous metric"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToMetric(activeSlide + 1)}
                disabled={activeSlide === DEPARTMENT_METRICS.length - 1}
                aria-label="Next metric"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 4-Column Grid */}
        <div className="hidden grid-cols-4 gap-4 lg:grid">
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
        className="stone-card rounded-xl border p-5 sm:p-8"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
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

            <h2 className="font-serif text-xl leading-snug font-medium text-[var(--ink)] sm:text-[26px]">
              {FEATURED_BREAKTHROUGH.title}
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-body)]">
              {FEATURED_BREAKTHROUGH.summary}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-2.5">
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
                className="tap-target inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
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
          className="stone-card stone-card-hover rounded-xl border p-5 sm:p-6"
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
          className="stone-card stone-card-hover rounded-xl border p-5 sm:p-6"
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
        className="stone-card rounded-xl border p-5 sm:p-8"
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
          className="relative space-y-4 border-l pl-5 sm:pl-6"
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
                className="absolute top-2.5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 sm:-left-[29px]"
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
              className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="spotlight-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              className="stone-card relative z-10 max-h-[86svh] w-full max-w-2xl overflow-y-auto rounded-xl border"
            >
              <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-4 sm:px-6 sm:py-5">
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
                    className="mt-2 font-serif text-lg font-medium text-[var(--ink)] sm:text-2xl"
                  >
                    {FEATURED_BREAKTHROUGH.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  aria-label="Close breakthrough brief"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)] hover:text-[var(--ink)] sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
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

              <div className="flex items-center justify-between border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5 sm:px-6">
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
                  className="tap-target rounded-lg px-4 py-2 text-xs font-medium hover:opacity-90"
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
