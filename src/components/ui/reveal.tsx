"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, inView } from "@/lib/motion";

/**
 * Fade-up on scroll for BELOW-THE-FOLD content.
 * Never wrap the hero headline / hero image in this: it starts at opacity 0 and
 * would delay LCP (kavan-performance rule). Reduced motion is respected via MotionConfig.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={{ delay }}
    >
      {children}
    </m.div>
  );
}
