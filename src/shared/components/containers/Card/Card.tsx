import type { CardProps } from "./Card.types";
import styles from "./Card.module.css";

export function Card({ title, caption, children, className = "" }: CardProps){
    return(
        <section className={`${styles.card} ${className}`}>
            {caption && (
                <small className={styles.caption}>
                    {caption}
                </small>
            )}
            {title && (
                <h2 className={styles.title}>
                    {title}
                </h2>
            )}
            {children}
        </section>
    );
}
