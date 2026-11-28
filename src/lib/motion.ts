import { cubicBezier } from "motion/react";

/** Mirrors `--ease-standard` in globals.css. */
export const ease = [0.22, 1, 0.36, 1] as const;
export const easeFn = cubicBezier(...ease);

/** Seconds. Mirrors `--duration-*` in globals.css. */
export const duration = { short: 0.45, medium: 0.7, long: 0.9 } as const;

/** Pixels. Mirrors `--rise-*` in globals.css. */
export const rise = { card: 32, line: 8 } as const;

/**
 * When scroll reveals fire. The bottom margin shrinks the trigger area, so content reveals once it
 * is well inside the viewport rather than as soon as it peeks in.
 */
export const reveal = { once: true, amount: 0.1, margin: "0px 0px -15% 0px" } as const;
export const revealText = { once: true, amount: 0.6, margin: "0px 0px -20% 0px" } as const;

/** Share of the replay window that must be visible for it to play. */
export const playAmount = 0.6;

/** Seconds for an in-page anchor glide. */
export const anchorScrollDuration = 1.2;
