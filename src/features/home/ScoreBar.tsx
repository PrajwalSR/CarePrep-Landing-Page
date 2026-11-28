"use client";

import { motion, type Variants } from "motion/react";
import { duration, ease, reveal } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import s from "./score-bar.module.css";

type ScoreTone = "high" | "low";

const grow: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: duration.medium, ease, delay: 0.15 } },
};

/** The track, not the zero-width fill, is observed, so each bar grows when its card enters. */
export function ScoreBar({ score, tone }: { score: number; tone: ScoreTone }) {
  const reduce = usePrefersReducedMotion();
  const width = { width: `${score}%` };
  if (reduce) {
    return (
      <div className={s.track} aria-hidden="true">
        <div className={s.fill} data-tone={tone} style={width} />
      </div>
    );
  }
  return (
    <motion.div className={s.track} aria-hidden="true" initial="hidden" whileInView="shown" viewport={reveal}>
      <motion.div className={s.fill} data-tone={tone} style={width} variants={grow} />
    </motion.div>
  );
}
