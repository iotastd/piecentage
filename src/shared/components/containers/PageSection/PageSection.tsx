import type { PageSectionProps } from "./PageSection.types";
import styles from "./PageSection.module.css";

export function PageSection({ id, title, children }: PageSectionProps){
    return(
        <section id={id} className={styles.section}>
            <h1 className={styles.title}>
                {title}
            </h1>
            <div className={styles.body}>
                {children}
            </div>
        </section>
    );
}