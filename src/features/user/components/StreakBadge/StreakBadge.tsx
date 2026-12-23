import { MdLocalFireDepartment } from "react-icons/md";
import styles from "./StreakBadge.module.css";
import type { StreakBadgeProps } from "./StreakBadge.types";
import { cx } from "@utils";

export function StreakBadge({ streakCount = 0 }: StreakBadgeProps){
    const fontSize = `${Math.max(0.5, 1.5 - String(streakCount).length * 0.15)}em`;

    return(
        <div className={styles.badge}>
            <MdLocalFireDepartment className={cx(
                styles.icon,
                streakCount == 0 && styles.dead
            )} />
            <h1 className={styles.count} style={{ fontSize }}>
                {streakCount > 0 && streakCount}
            </h1>
        </div>
    );
}