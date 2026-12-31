import { Link } from "@tanstack/react-router";

import type { LFFooterProps } from "./LFFooter.types";

import styles from "./LFFooter.module.css";

export function LFFooter({ options }: LFFooterProps) {
  return (
    <footer className={styles.footer}>
      <span className={styles.title}>Looking for something else?</span>
      <ul className={styles.options}>
        {options.map((opt) => (
          <li className={styles.opt}>
            <Link
              className={styles.link}
              to={opt.path}
            >
              {opt.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
