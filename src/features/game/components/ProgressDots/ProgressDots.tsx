import { cx } from "@utils";
import type { ProgressDotsProps } from "./ProgressDots.types";
import styles from "./ProgressDots.module.css";

export function ProgressDots({ total, current }: ProgressDotsProps){
    return(
        <div className={styles.dots} role="img" aria-label={`Question ${current + 1} of ${total}`}>
            {Array.from({ length: total }, (_, i) => (
                <span key={i} className={cx(styles.dot, i === current && styles.active)} />
            ))}
        </div>
    );
}
