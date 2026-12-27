import type { CSSProperties } from "react";
import styles from "./components.module.css";
import { cx } from "@utils";
import type React from "react";
import type { IconType } from "react-icons";

interface IconSwatchProps {
  Icon: IconType;
  angle: number;
  delay: number;
  active: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
export function IconSwatch({ Icon, angle, delay, active, onClick }: IconSwatchProps) {
  return (
    <button
      className={cx(styles.swatch, active && styles.active)}
      onClick={onClick}
      style={
        {
          "--angle": `${angle}deg`,
          "--delay": `${delay}ms`,
        } as CSSProperties
      }
    >
      <Icon className={styles.icon} />
    </button>
  );
}
