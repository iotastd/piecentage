import type { StatsChipProps } from "./StatsChip.types";

import styles from "./StatsChip.module.css";

export function StatsChip({ IconElement, label, value }: StatsChipProps) {
  return (
    <li className={styles.chip}>
      <span className={styles.head}>{label}</span>
      <span className={styles.body}>
        <h1 className={styles.value}>{value}</h1>
        {IconElement && <IconElement className={styles.icon} />}
      </span>
    </li>
  );
}
