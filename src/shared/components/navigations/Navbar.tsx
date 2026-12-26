import { cx } from "@utils";
import styles from "./navigations.module.css";
import type { NavbarProps } from "./navigations.types";

export function Navbar({ children, centered = false, ariaLabel, role }: NavbarProps) {
  const className = cx(
    styles.navbar,
    centered && styles.centered,
    role === "tablist" && styles.tablist,
  );

  if (role === "tablist") {
    return (
      <div
        className={className}
        role="tablist"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    );
  }

  return (
    <nav
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </nav>
  );
}
