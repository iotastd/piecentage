import { MdArrowForward, MdNavigateNext } from "react-icons/md";

import { cx } from "@utils";

import type { SettingsInputFieldProps } from "./SettingsInputField.types";

import styles from "./SettingsInputField.module.css";

export function SettingsInputField({
  id,
  label,
  variant = "navigator",
  placeholder,
  IconComponent = placeholder ? MdNavigateNext : MdArrowForward,
  tags,
  onClick,
  disabled,
}: SettingsInputFieldProps) {
  return (
    <button
      id={id}
      className={cx(styles.field, styles[variant])}
      onClick={onClick}
      disabled={disabled}
    >
      <span className={styles.label}>{label}</span>
      <ul className={styles.tags}>
        {tags &&
          tags.length > 0 &&
          tags.map((tag) => (
            <li className={cx(styles.tag, styles[tag.variant ?? "filled"])}>
              {tag.label && <span className={styles.label}>{tag.label}</span>}
              {tag.IconComponent && <tag.IconComponent className={styles.icon} />}
            </li>
          ))}
      </ul>
      {placeholder && <span className={styles.placeholder}>{placeholder}</span>}
      {IconComponent && (
        <IconComponent className={cx(styles.icon, placeholder ?? styles.big)} />
      )}
    </button>
  );
}
