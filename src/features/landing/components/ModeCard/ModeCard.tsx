import { Link } from "react-router";
import { MdLock, MdNavigateNext } from "react-icons/md";
import styles from "./ModeCard.module.css";
import type { ModeCardProps } from "./ModeCard.types";

export function ModeCard({
    path,
    label,
    summary,
    isLocked = false,
    variant = "solid",
}: ModeCardProps){
    const CardIcon = () => isLocked ? (
        <MdLock className={styles.icon} />
    ) : (
        <MdNavigateNext className={styles.icon} />
    );

    return(
        <Link to={path} className={`${styles.card} ${styles[variant]} ${isLocked && styles.locked}`} aria-disabled={isLocked} tabIndex={isLocked ? -1 : 0}>
            <strong className={styles.label}>
                {label}
            </strong>
            <small className={styles.summary}>
                {summary}
            </small>
            <CardIcon />
        </Link>
    );
}