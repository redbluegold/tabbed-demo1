"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BookMarked,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  Layers,
  Users,
  X,
} from "lucide-react";
import { COURSES, STUDENT_PROJECTS, type Course } from "@/data/faculty";
import { MaskedHeading } from "@/components/MaskedHeading";

type SubTab = "courses" | "projects";

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState<SubTab>("courses");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    STUDENT_PROJECTS[0].id
  );

  useEffect(() => {
    if (!selectedCourse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCourse]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--ink-muted)] uppercase">
            <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            Teaching &amp; Supervision
          </div>
          <MaskedHeading
            as="h1"
            className="page-title font-serif font-medium tracking-tight text-[var(--ink)]"
          >
            Academics &amp; Mentorship
          </MaskedHeading>
          <p className="mt-1.5 text-sm text-[var(--ink-body)]">
            Core engineering courses taught across UG/PG programs and standout
            capstone theses supervised at the Applied AI &amp; Vision Lab.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Academics sections"
          className="stone-card inline-flex self-start rounded-lg border p-1"
        >
          {(
            [
              { id: "courses", label: "Courses Taught", icon: BookOpen },
              { id: "projects", label: "Projects Guided", icon: Layers },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`tap-target relative inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors active:scale-[0.98] sm:min-h-0 ${
                  active
                    ? "text-[var(--accent-ink)]"
                    : "text-[var(--ink-body)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="academics-subtab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    style={{ backgroundColor: "var(--accent)" }}
                    className="absolute inset-0 rounded-md"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "courses" ? (
          <motion.section
            key="courses"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {COURSES.map((course, idx) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 2) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="stone-card stone-card-hover flex flex-col justify-between rounded-xl border p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                      className="rounded px-2 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      {course.code}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="mono-tag rounded px-2 py-0.5 text-[11px] font-medium">
                        {course.semester}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {course.credits} Cr
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 font-serif text-xl font-medium text-[var(--ink)]">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-card)] pt-4">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {course.modules.length} Units · {course.level} Level
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] active:scale-[0.97]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                    View Syllabus / Notes
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.section>
        ) : (
          <motion.section
            key="projects"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-3.5"
          >
            {STUDENT_PROJECTS.map((project, idx) => {
              const isOpen = expandedProjectId === project.id;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`stone-card overflow-hidden rounded-xl border transition-colors ${
                    isOpen ? "border-[var(--accent)]" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedProjectId(isOpen ? null : project.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="mono-tag rounded px-2 py-0.5 text-[11px] font-medium">
                          {project.level}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                          {project.year}
                        </span>
                        {project.award && (
                          <span
                            style={{
                              backgroundColor: "var(--rust-soft)",
                              color: "var(--rust)",
                            }}
                            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold"
                          >
                            <Award className="h-3 w-3" />
                            {project.award}
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-lg font-medium text-[var(--ink)] sm:text-xl">
                        {project.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          {project.students.join(", ")}
                        </span>
                        <span className="font-mono text-[11px]">
                          {project.domain}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--rust)]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-5 text-sm">
                          <p className="leading-relaxed text-[var(--ink-body)]">
                            {project.summary}
                          </p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-3.5">
                              <div className="mb-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                                Methodology
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--ink-body)]">
                                {project.methodology}
                              </p>
                            </div>
                            <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-3.5">
                              <div className="mb-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--rust)] uppercase">
                                Outcome &amp; Recognition
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--ink-body)]">
                                {project.outcome}
                              </p>
                            </div>
                          </div>
                          {project.metrics && (
                            <div className="mono-tag inline-flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-xs font-medium">
                              Results: {project.metrics}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Course Syllabus Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 bg-[#171715]/50 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="syllabus-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              className="stone-card relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border"
            >
              <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-6 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                      className="rounded px-2 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      {selectedCourse.code}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {selectedCourse.semester} · {selectedCourse.credits} Credits
                    </span>
                  </div>
                  <h2
                    id="syllabus-modal-title"
                    className="mt-1.5 font-serif text-2xl font-medium text-[var(--ink)]"
                  >
                    {selectedCourse.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close modal"
                  className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-[var(--ink-body)]">
                  {selectedCourse.description}
                </p>

                <div>
                  <h3 className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    <BookMarked className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                    Syllabus Modules
                  </h3>
                  <div className="divide-y divide-[var(--border-card)] rounded-lg border border-[var(--border-card)]">
                    {selectedCourse.modules.map((mod) => (
                      <div
                        key={mod.unit}
                        className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-2.5"
                      >
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                          <span className="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                            {mod.unit}
                          </span>
                          <span className="text-[var(--ink)]">{mod.topic}</span>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
                          {mod.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedCourse.labComponent && (
                  <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-text)] uppercase">
                      Laboratory Component
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-body)]">
                      {selectedCourse.labComponent}
                    </p>
                  </div>
                )}

                <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    Lecture Notes Preview
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-body)]">
                    {selectedCourse.notesPreview}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    Reference Textbooks
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-xs text-[var(--ink-body)]">
                    {selectedCourse.referenceBooks.map((book) => (
                      <li key={book}>{book}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="rounded-lg px-4 py-2 text-xs font-medium hover:opacity-90"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
