"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle2, Copy, Send } from "lucide-react";
import { FACULTY_PROFILE } from "@/data/faculty";

type InquiryRole = "Student" | "Researcher" | "Industry";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<InquiryRole>("Student");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FACULTY_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("Student");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#151816]/20 pb-5">
        <div className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#575B56] uppercase">
          Dossier 04 · Office &amp; Laboratory
        </div>
        <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#151816] sm:text-4xl">
          Department Lab &amp; Contact
        </h1>
      </div>

      {/* 2-Column Architectural Split */}
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-0 lg:divide-x lg:divide-[#D8D3C8]">
        {/* Left Ledger Column */}
        <div className="divide-y divide-[#D8D3C8] lg:pr-10">
          <div className="pb-6">
            <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#144538] uppercase">
              01 · HOD Cabin Location
            </div>
            <p className="mt-2 font-serif text-xl text-[#151816]">
              {FACULTY_PROFILE.cabin}
            </p>
            <p className="mt-1 text-xs text-[#575B56]">
              {FACULTY_PROFILE.institution}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-[#D8D3C8] bg-[#F5F2EB] px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="font-mono text-[9px] tracking-[0.14em] text-[#575B56] uppercase">
                  Official Email
                </div>
                <div className="truncate font-mono text-xs font-medium text-[#151816]">
                  {FACULTY_PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex min-h-[36px] items-center gap-1.5 border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors ${
                  copiedEmail
                    ? "border-[#144538] bg-[#144538] text-[#FAF8F4]"
                    : "border-[#D8D3C8] bg-[#FAF8F4] text-[#151816] hover:border-[#144538]"
                }`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="mt-2.5 font-mono text-xs text-[#575B56] tabular-nums">
              TEL: {FACULTY_PROFILE.phone}
            </p>
          </div>

          <div className="py-6">
            <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#144538] uppercase">
              02 · Primary Research Lab
            </div>
            <h2 className="mt-2 font-serif text-xl text-[#151816]">
              {FACULTY_PROFILE.labName}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#575B56]">
              Equipped with GPU workstations, Jetson Orin edge testbeds,
              industrial camera rigs, and TinyML power-profiling benches for
              applied vision and embedded intelligence research.
            </p>
            <div className="mt-3 font-mono text-[11px] font-medium text-[#144538]">
              LOC // {FACULTY_PROFILE.labLocation}
            </div>
          </div>

          <div className="pt-6">
            <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              03 · Consultation Hours
            </div>
            <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
              {FACULTY_PROFILE.consultationHours.map((slot) => (
                <div
                  key={slot.day}
                  className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="text-sm font-medium text-[#151816]">
                      {slot.day}
                    </div>
                    <div className="text-xs text-[#575B56]">{slot.note}</div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#144538] tabular-nums">
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Inquiry Form Column */}
        <div className="lg:pl-10">
          <div className="mb-6">
            <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#575B56] uppercase">
              Dispatch · Correspondence
            </div>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#151816]">
              Student / Research Inquiry
            </h2>
            <p className="mt-1 text-sm text-[#575B56]">
              Send a concise note regarding capstone guidance, lab openings,
              joint grants, or industry collaboration.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="border-l-2 border-[#144538] bg-[#F5F2EB] p-8"
              >
                <div className="flex items-center gap-2.5 text-[#144538]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    Inquiry Logged
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#151816]">
                  Thank you, {name}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#575B56]">
                  Your <strong className="text-[#151816]">{role}</strong> inquiry
                  has been recorded for review by Dr. Deshmukh&apos;s office.
                  Expect a response within 2 academic working days.
                </p>
                <div className="mt-4 inline-block border border-[#B45309]/40 bg-[#F7ECDC] px-3 py-1 font-mono text-[11px] font-semibold text-[#B45309]">
                  REF: AAVL-{role.slice(0, 3).toUpperCase()}-2026
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="border border-[#151816] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#151816] uppercase hover:bg-[#151816] hover:text-[#FAF8F4]"
                  >
                    Send Another Note
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Aarav Kulkarni"
                      className="w-full rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-3.5 py-2.5 text-base text-[#151816] placeholder:text-[#575B56]/70 focus:border-[#144538] focus:bg-[#FAF8F4] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-role"
                      className="mb-1.5 block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase"
                    >
                      Role *
                    </label>
                    <select
                      id="inquiry-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as InquiryRole)}
                      className="w-full rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-3.5 py-2.5 text-base text-[#151816] focus:border-[#144538] focus:bg-[#FAF8F4] focus:outline-none sm:text-sm"
                    >
                      <option value="Student">Student</option>
                      <option value="Researcher">Researcher</option>
                      <option value="Industry">Industry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-1.5 block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.edu"
                    className="w-full rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-3.5 py-2.5 text-base text-[#151816] placeholder:text-[#575B56]/70 focus:border-[#144538] focus:bg-[#FAF8F4] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="mb-1.5 block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#575B56] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Brief summary of your question, project idea, or collaboration proposal..."
                    className="w-full resize-y rounded-none border border-[#D8D3C8] bg-[#F5F2EB] px-3.5 py-2.5 text-base text-[#151816] placeholder:text-[#575B56]/70 focus:border-[#144538] focus:bg-[#FAF8F4] focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D3C8] pt-4">
                  <span className="font-mono text-[10px] tracking-[0.08em] text-[#575B56] uppercase">
                    Response time: ~2 working days
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-none bg-[#144538] px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#0E342A] sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Inquiry
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
