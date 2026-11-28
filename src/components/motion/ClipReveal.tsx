"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { duration, ease, reveal } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import styles from "./clip-reveal.module.css";

// The 28px corner matches --radius-photo.
const clipped = "inset(12% 0% 0% 0% round 28px)";
const open = "inset(0% 0% 0% 0% round 28px)";

/**
 * Photo entrance: the frame clips in from the bottom while the image settles from a slight zoom.
 * The frame (`className`) must clip its overflow.
 */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const transition = { duration: reduce ? 0 : duration.long, ease };
  return (
    <motion.div
      className={className}
      transition={transition}
      viewport={reveal}
      initial={reduce ? false : { clipPath: clipped }}
      whileInView={{ clipPath: open }}
    >
      <motion.div
        className={styles.zoom}
        transition={transition}
        viewport={reveal}
        initial={reduce ? false : { scale: 1.06 }}
        whileInView={{ scale: 1 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
