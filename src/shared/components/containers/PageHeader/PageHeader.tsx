import { cx } from "@utils";
import { ScoreDial } from "@features/game/components";

import type { PageHeaderProps } from "./PageHeader.types";

import styles from "./PageHeader.module.css";

export function PageHeader({
  title,
  subtitle,
  titleBadge,
  titleBadgeSucess,
  align = "center",
  variant = "default",
  className = "",
  counter,
  IconComponent,
}: PageHeaderProps) {
  return (
    <header
      className={`${styles.header} ${styles[variant]} ${styles[align]} ${className}`}
    >
      {IconComponent && <IconComponent className={styles.icon} />}
      <h1 className={styles.title}>
        {title}{" "}
        {titleBadge && (
          <code
            className={cx(styles.code, titleBadgeSucess ? styles.sucess : styles.error)}
          >
            {titleBadge}
          </code>
        )}
      </h1>
      <p className={styles.subtitle}>{subtitle}</p>
      {counter && (
        <ScoreDial
          customNumber={Math.round(counter / 10)}
          score={counter}
          className={styles.counter}
        />
      )}
    </header>
  );
}
