import { cx } from "@utils";

import type { NavbarProps } from "./navigations.types";

import styles from "./navigations.module.css";

export function Navbar({
  children,
  centered = false,
  ariaLabel,
  role,
  className,
}: NavbarProps) {
  const navbarClassName = cx(
    styles.navbar,
    centered && styles.centered,
    role === "tablist" && styles.tablist,
    className,
  );

  if (role === "tablist") {
    return (
      <div
        className={navbarClassName}
        role="tablist"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    );
  }

  return (
    <nav
      className={navbarClassName}
      aria-label={ariaLabel}
    >
      {children}
    </nav>
  );
}
