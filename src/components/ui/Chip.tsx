import clsx from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./chip.module.css";

type ChipProps = HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "alert" | "warn" | "ok" };

export function Chip({ tone = "neutral", className, ...props }: ChipProps) {
  return <span className={clsx(styles.chip, className)} data-tone={tone} {...props} />;
}
