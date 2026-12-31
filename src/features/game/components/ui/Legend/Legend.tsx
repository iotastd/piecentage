import { cx, sliceColor } from "@utils";

import type { LegendProps } from "./Legend.types";

import styles from "./Legend.module.css";

export function Legend({ labels, colors, className }: LegendProps) {
  return (
    <ul className={cx(styles.legend, className)}>
      {labels.map((label, i) => (
        <li
          key={label}
          className={styles.item}
        >
          <span
            className={styles.swatch}
            style={{ background: colors?.[i] ?? sliceColor(i) }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
