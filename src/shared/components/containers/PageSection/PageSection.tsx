import type { PageSectionProps } from "./PageSection.types";
import { Button } from "@components"
import styles from "./PageSection.module.css";

export function PageSection({ id, title, children, action }: PageSectionProps){
    return(
        <section id={id} className={styles.section}>
            <h1 className={styles.header}>
                <h1 className={styles.title}>
                    {title}
                </h1>
                <Button icon={action?.icon} onClick={action?.onClick} />
            </h1>
            <div className={styles.body}>
                {children}
            </div>
        </section>
    );
}