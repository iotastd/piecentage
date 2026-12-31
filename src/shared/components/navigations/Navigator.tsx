import { Link } from "@tanstack/react-router";

import { cx } from "@utils";

import type { NavigatorProps } from "./navigations.types";

import styles from "./navigations.module.css";

export function Navigator({
  id,
  to,
  onClick,
  icons = [],
  label,
  className = "",
  lead = false,
  active = false,
  pressed,
  role,
  ariaLabel,
  title,
  forceInactive,
  variant = "default",
  ...buttonProps
}: NavigatorProps) {
  const [IconInactive, IconActive] = icons;
  const tooltip = title ?? ariaLabel ?? label;

  const classes = (isActive: boolean) => {
    if (forceInactive) {
      isActive = false;
    }

    return cx(
      styles.navigator,
      isActive ? styles.active : styles.inactive,
      lead && styles.lead,
      className && styles[className],
      styles[variant],
    );
  };

  const body = (
    <span className={styles.body}>
      {IconInactive && (
        <IconInactive
          className={cx(styles.icon, styles.inactive)}
          aria-hidden="true"
        />
      )}
      {IconActive && (
        <IconActive
          className={cx(styles.icon, styles.active)}
          aria-hidden="true"
        />
      )}
      {label && <strong className={styles.label}>{label}</strong>}
    </span>
  );

  if (to) {
    return (
      <Link
        id={id}
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        title={tooltip}
        activeOptions={{ exact: true, includeSearch: false }}
        activeProps={{ className: classes(true) }}
        inactiveProps={{ className: classes(active) }}
      >
        {body}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        {...buttonProps}
        id={id}
        type="button"
        role={role}
        aria-label={ariaLabel}
        aria-selected={role === "tab" ? active : undefined}
        aria-pressed={role === "tab" ? undefined : pressed}
        title={tooltip}
        onClick={onClick}
        className={classes(active)}
      >
        {body}
      </button>
    );
  }

  return (
    <span
      id={id}
      title={tooltip}
      className={classes(active)}
    >
      {body}
    </span>
  );
}
