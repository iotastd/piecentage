import { sliceColor } from "@features/game/utils";
import type { LegendProps } from "./Legend.types";
import styles from "./Legend.module.css";

export function Legend({ labels, colors }: LegendProps) {
  return (
    <ul className={styles.legend}>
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
