import { useId } from "react";
import { NumberField } from "@base-ui/react/number-field";
import { MdAdd, MdRemove } from "react-icons/md";

import { cx } from "@utils";

import type { NumberStepperProps } from "./NumberStepper.types";

import styles from "./NumberStepper.module.css";

export function NumberStepper({ label, size = "large", ...props }: NumberStepperProps) {
  const id = useId();

  return (
    <NumberField.Root
      {...props}
      id={id}
      className={cx(styles.root, styles[size])}
    >
      <label
        htmlFor={id}
        className={styles.label}
      >
        {label}
      </label>
      <NumberField.Group className={styles.group}>
        <NumberField.Decrement className={styles.button}>
          <MdRemove />
        </NumberField.Decrement>
        <NumberField.Input className={styles.input} />
        <NumberField.Increment className={styles.button}>
          <MdAdd />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
