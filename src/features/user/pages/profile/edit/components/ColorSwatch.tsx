import type { CSSProperties } from "react";
import type React from "react";

import type { ColorType } from "@types";
import { cx } from "@utils";

import styles from "./components.module.css";

interface ColorSwatchProps {
  color: ColorType;
  label: string;
  angle: number;
  delay: number;
  active: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
export function ColorSwatch({
  color,
  label,
  angle,
  delay,
  active,
  onClick,
}: ColorSwatchProps) {
  return (
    <button
      type="button"
      aria-label={`Colour ${label}`}
      aria-pressed={active}
      className={cx(styles.swatch, active && styles.active)}
      onClick={onClick}
      style={
        {
          background: color,
          "--angle": `${angle}deg`,
          "--delay": `${delay}ms`,
        } as CSSProperties
      }
    />
  );
}
