import type { PageSectionProps } from "./PageSection.types";
import { Button } from "@components";
import styles from "./PageSection.module.css";
import { cx } from "@utils";

export function PageSection({
  id,
  title,
  children,
  className = "",
  action,
  variant = "solid",
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cx(styles.section, styles[variant], className)}
      aria-label={title}
    >
      <header className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {action && (
          <Button
            icon={action.icon}
            title={action.title}
            ariaLabel={action.title}
            className={action.spinning ? "spin" : ""}
            onClick={action.onClick}
          />
        )}
      </header>
      <div className={cx(styles.body, `${className}-body`)}>{children}</div>
    </section>
  );
}
