import { Link } from "react-router";
import { MdLock, MdNavigateNext } from "react-icons/md";
import { cx } from "@utils";
import styles from "./ModeCard.module.css";
import type { ModeCardProps } from "./ModeCard.types";

export function ModeCard({
    path,
    label,
    summary,
    isLocked = false,
    variant = "solid",
}: ModeCardProps){
    const content = (
        <>
        <strong className={styles.label}>
            {label}
        </strong>
        <small className={styles.summary}>
            {summary}
        </small>
        {isLocked ? (
            <MdLock className={styles.icon} aria-hidden="true" />
        ) : (
            <MdNavigateNext className={styles.icon} aria-hidden="true" />
        )}
        </>
    );

    if(isLocked){
        return(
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
