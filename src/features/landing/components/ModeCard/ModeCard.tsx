import { Link } from "react-router";
import { MdLock, MdNavigateNext } from "react-icons/md";
import { FaCrown } from "react-icons/fa";

import { cx } from "@utils";

import styles from "./ModeCard.module.css";
import type { ModeCardProps } from "./ModeCard.types";

export function ModeCard({
    path,
    label,
    summary,
    isLocked = false,
    variant = "solid",
    premiumOnly = false,
}: ModeCardProps){
    const doesUserHavePremium = premiumOnly; // replace to check if user is subscried

    const content = (
        <>
        <strong className={styles.label}>
            {label}
        </strong>
        <small className={styles.summary}>
            {summary}
        </small>
        { premiumOnly ? (
            <FaCrown className={styles.icon} aria-hidden="true" />
        ) : isLocked ? (
            <MdLock className={styles.icon} aria-hidden="true" />
        ) : (
            <MdNavigateNext className={styles.icon} aria-hidden="true" />
        )}
        </>
    );

    if(isLocked || doesUserHavePremium){
        return(
            <button
                type="button"
                disabled
                className={cx(styles.card, styles[variant], isLocked && styles.disabled, premiumOnly && styles.premiumOnly)}
                title={`${label} ${isLocked ? "(Coming soon)" : doesUserHavePremium ? "(Premium only)" : "(Play untimited games)"}`}
                aria-label={`${label}: ${summary} (Coming soon)`}
            >
                {content}
            </button>
        );
    }

    return(
        <Link
            to={path}
            className={cx(styles.card, styles[variant])}
            title={`Play ${label}`}
        >
            {content}
        </Link>
    );
}
