import { cx, sliceColor, sumTo } from "@utils";
import { PieSlice } from "@features/game/components";

import type { MiniPieProps } from "./MiniPie.types";

import styles from "./MiniPie.module.css";

export function MiniPie({
  values,
  label,
  colors,
  caption,
  className = "",
}: MiniPieProps) {
  return (
    <figure className={cx(styles.figure, className)}>
      <svg
        className={styles.pie}
        viewBox="-101 -101 202 202"
        role="img"
        aria-label={label}
      >
        <title>{label}</title>
        {values.map((size, i) => (
          <PieSlice
            key={i}
            start={sumTo(values, i)}
            end={sumTo(values, i) + size}
            fill={colors?.[i] ?? sliceColor(i)}
          />
        ))}
      </svg>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
