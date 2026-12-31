import type { CSSProperties } from "react";
import type React from "react";
import type { IconType } from "react-icons";

import { cx } from "@utils";

import styles from "./components.module.css";

interface IconSwatchProps {
  Icon: IconType;
  label: string;
  angle: number;
  delay: number;
  active: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
export function IconSwatch({
  Icon,
  label,
  angle,
  delay,
  active,
  onClick,
}: IconSwatchProps) {
  return (
    <button
      type="button"
      aria-label={`Icon ${label}`}
      aria-pressed={active}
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
