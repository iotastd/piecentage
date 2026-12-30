import { profileColorOptions } from "@types";
import { ColorSwatch } from "./ColorSwatch";
import styles from "./components.module.css";
import type React from "react";

interface ColorContainerProps {
  color: string;
  setColor: React.Dispatch<React.SetStateAction<string>>;
}
export function ColorContainer({ color, setColor }: ColorContainerProps) {
  return (
    <section
      id="section-color-container"
      className={styles.container}
    >
      {profileColorOptions.map((option, i) => (
        <ColorSwatch
          active={option.label === color}
          key={option.color}
          color={option.color}
          label={option.label}
          angle={(360 / profileColorOptions.length) * i}
          delay={i * 10}
          onClick={() => setColor(option.label)}
        />
      ))}
    </section>
  );
}
