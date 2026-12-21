import type { PageSectionProps } from "./PageSection.types";
import { Button } from "@components"
import styles from "./PageSection.module.css";

export function PageSection({ id, title, children, action }: PageSectionProps){
    return(
        <section id={id} className={styles.section} aria-label={title}>
            <header className={styles.header}>
                <h2 className={styles.title}>
                    {title}
                </h2>
                {action && (
                    <Button icon={action.icon} title={action.title} ariaLabel={action.title} className={action.spinning ? "spin" : ""} onClick={action.onClick} />
                )}
            </header>
            <div className={styles.body}>
                {children}
            </div>
        </section>
    );
}
