import { cx } from "@utils";

import type { ScoreDialProps } from "./ScoreDial.types";

import styles from "./ScoreDial.module.css";

export function ScoreDial({
  score,
  size = "sm",
  numbered = false,
  customNumber,
  caption,
  className,
}: ScoreDialProps) {
  const fill = Math.max(0, Math.min(1, score / 1000));
  const description = `Score: ${score} out of 1000`;

  return (
    <figure className={cx(styles.figure, className)}>
      <div
        className={cx(styles.dial, styles[size])}
        role="img"
        aria-label={description}
        title={description}
        style={{
          background: `conic-gradient(var(--color-brand-primary) ${fill}turn, var(--color-surface-overlay) 0)`,
        }}
      >
        {numbered ? (
          <strong className={styles.number}>{score !== 0 && score}</strong>
        ) : (
          customNumber && (
            <strong className={styles.number}>
              {customNumber !== 0 && customNumber}
            </strong>
          )
        )}
        {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
      </div>
    </figure>
  );
}
