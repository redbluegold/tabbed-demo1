"use client";

import { motion } from "motion/react";

interface MaskedHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
}

export function MaskedHeading({
  children,
  className = "",
  as = "h1",
  delay = 0.04,
}: MaskedHeadingProps) {
  const Tag = as === "h2" ? motion.h2 : motion.h1;

  return (
    <span className="block overflow-hidden">
      <Tag
        initial={{ y: "100%", opacity: 0.01 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.62,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </span>
  );
}
