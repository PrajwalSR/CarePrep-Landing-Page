import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./product.module.css";

export function ChatBubble({
  speaker,
  children,
  className,
}: {
  speaker: "patient" | "student";
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={clsx(styles.bubble, styles[speaker], className)}>
      <span className="sr-only">{speaker === "patient" ? "Patient" : "Student"}: </span>
      {children}
    </p>
  );
}
