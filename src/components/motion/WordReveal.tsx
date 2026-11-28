"use client";

import clsx from "clsx";
import { motion, type Variants } from "motion/react";
import { Fragment } from "react";
import { duration, ease, revealText, rise } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import styles from "./word-reveal.module.css";

const headingVariants: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.04 } } };
const wordVariants: Variants = {
  hidden: { opacity: 0, y: rise.line, filter: "blur(8px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: duration.medium, ease } },
};
const reducedWords: Variants = {
  hidden: wordVariants.hidden,
  shown: { opacity: 1, y: 0, filter: "none", transition: { duration: 0 } },
};

export function WordReveal({
  children,
  as = "h2",
  className,
  breakAfter,
}: {
  children: string;
  as?: "h1" | "h2";
  className?: string;
  /** Index of the word to end the first line with. */
  breakAfter?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  const words = children.trim().split(/\s+/);

  return (
    <Heading
      className={clsx(as === "h1" ? "type-h1" : "type-h2", className)}
      data-reveal=""
      initial="hidden"
      whileInView="shown"
      viewport={revealText}
      variants={reduce ? { hidden: {}, shown: {} } : headingVariants}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            {index > 0 && index - 1 === breakAfter && <br />}
            <motion.span className={styles.word} data-word="" variants={reduce ? reducedWords : wordVariants}>
              {word}
            </motion.span>
          </Fragment>
        ))}
      </span>
    </Heading>
  );
}
