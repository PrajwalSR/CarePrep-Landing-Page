"use client";

import { motion, type Variants } from "motion/react";
import { createContext, type ReactNode } from "react";
import { duration, ease, reveal, rise as riseDistance } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import type { RevealTag } from "./FadeUp";

export const InsideStagger = createContext(false);

const staggerGap = 0.08;

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** Seconds before the first child starts. */
  delay?: number;
  /** Seconds between children. */
  gap?: number;
  /** When set, the group itself also rises and fades in. */
  rise?: keyof typeof riseDistance;
};

/** Reveals its `FadeUp` children one after another when the group scrolls into view. */
export function Stagger({ children, className, as = "div", delay, gap = staggerGap, rise }: StaggerProps) {
  const reduce = usePrefersReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  const own = rise ? { opacity: 0, y: riseDistance[rise] } : {};
  const variants: Variants = reduce
    ? { hidden: own, shown: { opacity: 1, y: 0, transition: { duration: 0 } } }
    : {
        hidden: own,
        shown: {
          ...(rise && { opacity: 1, y: 0 }),
          transition: { duration: duration.medium, ease, delayChildren: delay, staggerChildren: gap },
        },
      };
  return (
    <Tag
      className={className}
      data-reveal=""
      initial="hidden"
      whileInView="shown"
      viewport={reveal}
      variants={variants}
    >
      <InsideStagger.Provider value={true}>{children}</InsideStagger.Provider>
    </Tag>
  );
}
