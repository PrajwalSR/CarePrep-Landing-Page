"use client";

import { motion, type Variants } from "motion/react";
import { useContext, type ReactNode } from "react";
import { duration, ease, reveal, revealText, rise as riseDistance } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { InsideStagger } from "./Stagger";

export type RevealTag = "div" | "section" | "ol" | "ul" | "li" | "p" | "span";

type FadeUpProps = {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  rise?: keyof typeof riseDistance;
  delay?: number;
};

function fadeUpVariants(reduce: boolean, rise: keyof typeof riseDistance = "card", delay?: number): Variants {
  const hidden = { opacity: 0, y: riseDistance[rise] };
  if (reduce) return { hidden, shown: { opacity: 1, y: 0, transition: { duration: 0 } } };
  return { hidden, shown: { opacity: 1, y: 0, transition: { duration: duration.medium, ease, delay } } };
}

/** Rises and fades in when scrolled into view, or with its `Stagger` group. */
export function FadeUp({ children, className, as = "div", rise = "card", delay }: FadeUpProps) {
  const grouped = useContext(InsideStagger);
  const reduce = usePrefersReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  const controls = grouped
    ? {}
    : { initial: "hidden", whileInView: "shown", viewport: as === "p" ? revealText : reveal };
  return (
    <Tag {...controls} data-reveal="" className={className} variants={fadeUpVariants(reduce, rise, delay)}>
      {children}
    </Tag>
  );
}
