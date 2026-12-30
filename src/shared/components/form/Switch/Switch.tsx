import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cx } from "@utils";
import styles from "./Switch.module.css";

import type { SwitchProps } from "./Switch.types";

export function Switch({
  label,
  size = "large",
  className = "",
  ...props
}: SwitchProps) {
  return (
    <label className={cx(styles.field, styles[size])}>
      <span className={styles.label}>{label}</span>
      <SwitchPrimitive.Root
        {...props}
        className={cx(styles.root, String(className))}
      >
        <SwitchPrimitive.Thumb className={styles.thumb} />
      </SwitchPrimitive.Root>
    </label>
  );
}
