import { cx } from "@utils";

import type { SettingsFieldDividerProps } from "./SettingsFieldDivider.types.ts";

import styles from "./SettingsFieldDivider.module.css";

export function SettingsFieldDivider({ label, margin }: SettingsFieldDividerProps) {
  return (
    <div className={cx(styles.divider, margin && styles[margin])}>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
