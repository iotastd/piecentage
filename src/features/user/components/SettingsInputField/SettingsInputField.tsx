import type { SettingsInputFieldProps } from "./SettingsInputField.types";
import styles from "./SettingsInputField.module.css";

export function SettingsInputField({ id, label }: SettingsInputFieldProps) {
  return (
    <label htmlFor={id}>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
