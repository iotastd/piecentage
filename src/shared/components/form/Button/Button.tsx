import { useNavigate } from "@tanstack/react-router";

import { cx } from "@utils";

import type { ButtonProps } from "./Button.types";

import styles from "./Button.module.css";

export function Button({
  id,
  label,
  icon: Icon,
  variant = "solid",
  active,
  disabled,
  ariaLabel,
  title,
  shape = "round",
  className = "",
  mode = "default",
  onClick,
  iconPosition = "left",
  path,
  ...props
}: ButtonProps) {
  const navigate = useNavigate();

  return (
    <button
      {...props}
      id={id}
      type="button"
      className={cx(
        styles.button,
        styles[variant],
        active && styles.active,
        styles[shape],
        styles[mode],
        className,
      )}
      aria-label={ariaLabel}
      aria-pressed={active}
      title={title ?? ariaLabel ?? label}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);

        if (path) navigate({ to: path });
      }}
    >
      {Icon && iconPosition === "left" && (
        <Icon
          className={styles.icon}
          aria-hidden="true"
        />
      )}
      {label && <strong className={styles.label}>{label}</strong>}
      {Icon && iconPosition === "right" && (
        <Icon
          className={styles.icon}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
