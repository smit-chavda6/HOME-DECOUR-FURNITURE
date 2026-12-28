"use client";

import { motion, useReducedMotion } from "motion/react";

/** A teak check mark that draws itself once when the order is placed. */
export function SuccessCelebration() {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 52 52" className="mx-auto size-20" aria-hidden>
      <motion.circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="var(--teak)"
        strokeWidth="2"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <motion.path
        d="M15 27 l7 7 l15 -16"
        fill="none"
        stroke="var(--teak)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.55, ease: "easeOut" }}
      />
    </svg>
  );
}
