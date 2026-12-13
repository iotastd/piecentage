import type { CardProps } from "./Card.types";
import styles from "./Card.module.css";

export function Card({ title, caption, children }: CardProps){
    return(
        <section className={styles.card}>
            {caption && (
                <small className={styles.caption}>
                    {caption}
                </small>
            )}
            {title && (
                <h3 className={styles.title}>
                    {title}
                </h3>
            )}
            {children}
        </section>
    );
}
