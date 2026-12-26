"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, backgroundColor: "var(--rust)" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
    />
  );
}
