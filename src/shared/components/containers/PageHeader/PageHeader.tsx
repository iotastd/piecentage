import type { PageHeaderProps } from "./PageHeader.types";
import styles from "./PageHeader.module.css";

export function PageHeader({ title, subtitle, align = "center" }: PageHeaderProps){
    return(
        <header className={`${styles.header} ${styles[align]}`}>
            <h1 className={styles.title}>
                {title}
            </h1>
            <p className={styles.subtitle}>
                {subtitle}
            </p>
        </header>
    );
}