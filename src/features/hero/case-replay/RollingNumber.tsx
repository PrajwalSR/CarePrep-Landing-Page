"use client";

import { animate } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { duration, ease } from "@/lib/motion";

/** Rolls a monitor number to its new value; `instant` sets it directly. */
export function RollingNumber({ value, instant }: { value: number | string; instant: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useLayoutEffect(() => {
    const element = ref.current;
    const from = shown.current;
    shown.current = value;
    if (!element) return;
    if (typeof value !== "number" || typeof from !== "number" || from === value || instant) {
      element.textContent = String(value);
      return;
    }
    element.textContent = String(from);
    const controls = animate(from, value, {
      duration: duration.long,
      ease,
      onUpdate: (latest) => {
        element.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, instant]);
  return <span ref={ref}>{value}</span>;
}
