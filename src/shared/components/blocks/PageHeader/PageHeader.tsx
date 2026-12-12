import type { PageHeaderProps } from "./PageHeader.types";
import styles from "./PageHeader.module.css";

export function PageHeader({ title, subtitle }: PageHeaderProps){
    return(
        <header className={styles.header}>
            <h1 className={styles.title}>
                {title}
            </h1>
            <p className={styles.subtitle}>
                {subtitle}
            </p>
        </header>
    );
}