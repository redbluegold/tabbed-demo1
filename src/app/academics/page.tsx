"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, FileText, X } from "lucide-react";
import { COURSES, STUDENT_PROJECTS, type Course } from "@/data/faculty";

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
    <div className="space-y-8">
      {/* Header + Sub-Tab Switcher */}
      <div className="flex flex-col gap-4 border-b border-[#151816]/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
            Dossier 03 · Teaching &amp; Supervision
          </div>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#151816] sm:text-4xl">
            Academics &amp; Mentorship
          </h1>
        </div>

        <div role="tablist" aria-label="Academics sections" className="inline-flex self-start border border-[#D8D3C8] bg-[#F5F2EB]">
          {(
            [
              { id: "courses", label: "01 Courses Taught" },
              { id: "projects", label: "02 Projects Guided" },
            ] as const
          ).map((tab, idx) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  idx > 0 ? "border-l border-[#D8D3C8]" : ""
                } ${
                  active
                    ? "bg-[#144538] text-[#FAF8F4]"
                    : "text-[#575B56] hover:bg-[#EFECE3] hover:text-[#151816]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "courses" ? (
          <motion.section
            key="courses"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="grid border-t border-l border-[#D8D3C8] sm:grid-cols-2"
          >
            {COURSES.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between border-r border-b border-[#D8D3C8] p-6 transition-colors hover:bg-[#F5F2EB]/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase">
                    <span className="border border-[#144538]/35 bg-[#E6EFEA] px-2 py-0.5 font-semibold text-[#144538]">
                      {course.code}
                    </span>
                    <span className="text-[#575B56] tabular-nums">
                      {course.semester} · {course.credits} CR
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-medium text-[#151816]">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#575B56]">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#D8D3C8]/80 pt-4">
                  <span className="font-mono text-[10px] text-[#575B56] uppercase tabular-nums">
                    {course.modules.length} Units · {course.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#151816]/25 bg-[#F5F2EB] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#151816] uppercase transition-colors hover:border-[#144538] hover:bg-[#144538] hover:text-[#FAF8F4]"
                  >
                    <FileText className="h-3 w-3" />
                    Syllabus / Notes
                  </button>
                </div>
              </article>
            ))}
          </motion.section>
        ) : (
          <motion.section
            key="projects"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]"
          >
            {STUDENT_PROJECTS.map((project) => {
              const isOpen = expandedProjectId === project.id;
              return (
                <article key={project.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedProjectId(isOpen ? null : project.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-[#F5F2EB]/60 sm:px-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
                        <span className="font-semibold text-[#144538] tabular-nums">
                          {project.year}
                        </span>
                        <span className="border border-[#D8D3C8] bg-[#F5F2EB] px-1.5 py-0.5 text-[#575B56]">
                          {project.level}
                        </span>
                        {project.award && (
                          <span className="border border-[#B45309]/40 bg-[#F7ECDC] px-2 py-0.5 font-semibold text-[#B45309]">
                            {project.award}
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-xl font-medium text-[#151816]">
                        {project.title}
                      </h2>
                      <p className="font-mono text-[11px] text-[#575B56]">
                        {project.students.join(", ")} · {project.domain}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[#575B56] transition-transform ${
                        isOpen ? "rotate-180 text-[#144538]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-5 border-l-2 border-[#144538] bg-[#F5F2EB] p-5 text-sm sm:mx-3">
                          <p className="leading-relaxed text-[#151816]/90">
                            {project.summary}
                          </p>
                          <div className="mt-4 grid gap-4 border-t border-[#D8D3C8] pt-4 sm:grid-cols-2">
                            <div>
                              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase">
                                Methodology
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#575B56]">
                                {project.methodology}
                              </p>
                            </div>
                            <div>
                              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#B45309] uppercase">
                                Outcome &amp; Recognition
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#575B56]">
                                {project.outcome}
                              </p>
                            </div>
                          </div>
                          {project.metrics && (
                            <div className="mt-4 font-mono text-xs font-semibold text-[#144538] tabular-nums">
                              METRICS // {project.metrics}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Archival Syllabus Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 bg-[#151816]/45 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="syllabus-modal-title"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[85svh] w-full max-w-2xl overflow-y-auto border border-[#151816]/30 bg-[#FAF8F4] shadow-2xl"
            >
              <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[#D8D3C8] bg-[#F5F2EB] px-6 py-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#144538] uppercase tabular-nums">
                    {selectedCourse.code} · {selectedCourse.semester} · {selectedCourse.credits} Credits
                  </div>
                  <h2
                    id="syllabus-modal-title"
                    className="mt-1 font-serif text-2xl font-medium text-[#151816]"
                  >
                    {selectedCourse.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close modal"
                  className="border border-[#D8D3C8] bg-[#FAF8F4] p-2 text-[#575B56] hover:text-[#151816]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-[#575B56]">
                  {selectedCourse.description}
                </p>

                <div>
                  <h3 className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#575B56] uppercase">
                    Syllabus Modules
                  </h3>
                  <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
                    {selectedCourse.modules.map((mod) => (
                      <div
                        key={mod.unit}
                        className="flex flex-col gap-1 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                          <span className="font-mono text-[11px] font-semibold text-[#144538]">
                            {mod.unit}
                          </span>
                          <span className="text-[#151816]">{mod.topic}</span>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-[#575B56] tabular-nums">
                          {mod.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedCourse.labComponent && (
                  <div className="border-l-2 border-[#144538] bg-[#F5F2EB] p-4">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#144538] uppercase">
                      Laboratory Component
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#575B56]">
                      {selectedCourse.labComponent}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase">
                    Reference Textbooks
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-xs text-[#575B56]">
                    {selectedCourse.referenceBooks.map((book) => (
                      <li key={book}>{book}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end border-t border-[#D8D3C8] bg-[#F5F2EB] px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="bg-[#144538] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FAF8F4] uppercase hover:bg-[#0E342A]"
                >
                  Close Syllabus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
