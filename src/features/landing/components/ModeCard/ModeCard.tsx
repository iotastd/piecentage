import { Link } from "@tanstack/react-router";
import { MdLock, MdNavigateNext } from "react-icons/md";
import { FaCrown } from "react-icons/fa";

import { cx } from "@utils";
import { useAuth } from "@hooks";

import type { ModeCardProps } from "./ModeCard.types";

import styles from "./ModeCard.module.css";

export function ModeCard({
  path,
  label,
  summary,
  isLocked = false,
  variant = "solid",
  premiumOnly = false,
  done = false,
}: ModeCardProps) {
  const { user } = useAuth();
  const locked = premiumOnly && !user.isPremium;

  const content = (
    <>
      <strong className={styles.label}>{label}</strong>
      <small className={styles.summary}>{summary}</small>
      {locked ? (
        <FaCrown
          className={styles.icon}
          aria-hidden="true"
        />
      ) : isLocked ? (
        <MdLock
          className={styles.icon}
          aria-hidden="true"
        />
      ) : (
        <MdNavigateNext
          className={styles.icon}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (isLocked) {
    return (
      <button
        type="button"
        disabled
        className={cx(styles.card, styles[variant], styles.disabled)}
        title={`${label} (Coming soon)`}
        aria-label={`${label}: ${summary} (Coming soon)`}
      >
        {content}
      </button>
    );
  }

  const title = locked
    ? `${label} (Premium only)`
    : done
      ? `${label}: see today’s results`
      : `Play ${label}`;

  return (
    <Link
      to={locked ? "/premium" : path}
      className={cx(styles.card, styles[variant], done && styles.done)}
      title={title}
    >
      {content}
    </Link>
  );
}
