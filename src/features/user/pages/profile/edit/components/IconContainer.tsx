import type React from "react";

import { profileIconOptions } from "@types";
import { cx } from "@utils";

import { IconSwatch } from "./IconSwatch";

import styles from "./components.module.css";

interface IconContainerProps {
  label: string;
  setIconLabel: React.Dispatch<React.SetStateAction<string>>;
}
export function IconContainer({ label, setIconLabel }: IconContainerProps) {
  return (
    <section
      id="section-Icon-container"
      className={cx(styles.container, styles.icons)}
    >
      {profileIconOptions.map((option, i) => (
        <IconSwatch
          active={option.label === label}
          key={option.label}
          Icon={option.Component}
          label={option.label}
          angle={(360 / profileIconOptions.length) * i}
          delay={i * 10}
          onClick={() => setIconLabel(option.label)}
        />
      ))}
    </section>
  );
}
