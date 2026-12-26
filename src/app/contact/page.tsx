"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FlaskConical,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FACULTY_PROFILE } from "@/data/faculty";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticButton } from "@/components/MagneticButton";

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
    <div className="space-y-6">
      <div>
        <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--ink-muted)] uppercase">
          <Mail className="h-3.5 w-3.5 text-[var(--accent-text)]" />
          Office &amp; Laboratory
        </div>
        <MaskedHeading
          as="h1"
          className="page-title font-serif font-medium tracking-tight text-[var(--ink)]"
        >
          Department Lab &amp; Contact
        </MaskedHeading>
        <p className="mt-1.5 text-sm text-[var(--ink-body)]">
          Connect for undergraduate/postgraduate mentorship, doctoral research
          collaborations, sponsored lab projects, or academic speaking
          invitations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="stone-card stone-card-hover rounded-xl border p-5"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--accent-text)]">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  HOD Cabin Location
                </h2>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                  Department Office
                </p>
              </div>
            </div>
            <p className="text-sm font-medium text-[var(--ink)]">
              {FACULTY_PROFILE.cabin}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              {FACULTY_PROFILE.institution}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                  Official Email
                </div>
                <div className="truncate font-mono text-xs font-medium text-[var(--ink)]">
                  {FACULTY_PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] ${
                  copiedEmail
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-body)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                }`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <Phone className="h-3.5 w-3.5" />
              <span className="font-mono">{FACULTY_PROFILE.phone}</span>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="stone-card stone-card-hover rounded-xl border p-5"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--accent-text)]">
                <FlaskConical className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  {FACULTY_PROFILE.labName}
                </h2>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                  Primary Research Lab
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[var(--ink-body)]">
              Equipped with GPU workstations, Jetson Orin edge testbeds,
              industrial camera rigs, and TinyML power-profiling benches for
              applied vision and embedded intelligence research.
            </p>
            <div className="mt-3 rounded-md border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-2 font-mono text-[11px] font-medium text-[var(--ink)]">
              {FACULTY_PROFILE.labLocation}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="stone-card stone-card-hover rounded-xl border p-5"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tag)] bg-[var(--bg-tag)] text-[var(--rust)]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  Consultation Hours
                </h2>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                  In-Person Office Hours
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {FACULTY_PROFILE.consultationHours.map((slot) => (
                <div
                  key={slot.day}
                  className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      {slot.day}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[var(--rust)]">
                      {slot.time}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                    {slot.note}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="stone-card rounded-xl border p-6 sm:p-8 lg:col-span-3"
        >
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
              Student / Research Inquiry
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-body)]">
              Send a concise note regarding capstone guidance, lab openings,
              joint grants, or industry collaboration.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.97, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24 }}
                className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-6 py-12 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                >
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[var(--ink)]">
                  Inquiry Received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-body)]">
                  Thank you,{" "}
                  <span className="font-semibold text-[var(--ink)]">{name}</span>.
                  Your{" "}
                  <span className="font-medium text-[var(--accent-text)]">
                    {role}
                  </span>{" "}
                  inquiry has been logged for review by Dr. Deshmukh&apos;s
                  office. Expect a response within 2 academic working days.
                </p>
                <div
                  style={{
                    backgroundColor: "var(--rust-soft)",
                    color: "var(--rust)",
                  }}
                  className="mt-4 rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold"
                >
                  Ref: AAVL-{role.slice(0, 3).toUpperCase()}-2026
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  Send Another Inquiry
                </button>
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
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                    >
                      Full Name <span className="text-[var(--rust)]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Aarav Kulkarni"
                      className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-role"
                      className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                    >
                      Role <span className="text-[var(--rust)]">*</span>
                    </label>
                    <select
                      id="inquiry-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as InquiryRole)}
                      className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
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
                    className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.edu"
                    className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                  >
                    Message <span className="text-[var(--rust)]">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief summary of your academic question, project idea, or collaboration proposal..."
                    className="w-full resize-y rounded-lg border border-[var(--border-card)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-card)] pt-4">
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    Typical response time: 2 working days
                  </span>
                  <MagneticButton className="w-full sm:w-auto">
                    <button
                      type="submit"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                      className="tap-target inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Submit Inquiry
                    </button>
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.section>
      </div>
    </div>
  );
}
