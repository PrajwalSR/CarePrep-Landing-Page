import styles from "./product.module.css";

export function TypingDots() {
  return (
    <div className={styles.dots} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
