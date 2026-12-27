import { profileColorOptions, type ColorType } from "@types";
import { ColorSwatch } from "./ColorSwatch";
import styles from "./components.module.css";
import type React from "react";

interface ColorContainerProps {
  color: ColorType;
  setColor: React.Dispatch<React.SetStateAction<ColorType>>;
}
export function ColorContainer({ color, setColor }: ColorContainerProps) {
  return (
    <section
      id="section-color-container"
      className={styles.container}
    >
      {profileColorOptions.map((option, i) => (
        <ColorSwatch
          active={option.color === color}
          key={option.color}
          color={option.color}
          angle={(360 / profileColorOptions.length) * i}
          delay={i * 10}
          onClick={() => setColor(option.color)}
        />
      ))}
    </section>
  );
}
