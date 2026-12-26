"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

interface CountUpMetricProps {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  accent?: "teal" | "indigo" | "amber";
  delay?: number;
}

export function CountUpMetric({
  value,
  suffix = "",
  label,
  detail,
  accent = "teal",
  delay = 0,
}: CountUpMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1000;
    let startTime: number | null = null;
    let frameId = 0;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  const isPatent = accent === "amber";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="stone-card stone-card-hover rounded-xl border p-5 active:scale-[0.99]"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-0.5 font-mono text-3xl font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-[34px]">
          <span>{displayValue}</span>
          {suffix ? (
            <span
              className="text-[var(--rust)]"
            >
              {suffix}
            </span>
          ) : null}
        </div>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: isPatent ? "var(--rust)" : "var(--accent)",
            opacity: isPatent ? 0.9 : 0.6,
          }}
        />
      </div>
      <div className="mt-2 text-sm font-semibold text-[var(--ink)]">
        {label}
      </div>
      <div className="mt-0.5 text-xs text-[var(--ink-muted)]">{detail}</div>
    </motion.div>
  );
}
