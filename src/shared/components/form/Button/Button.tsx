import { cx } from "@utils";
import type { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

export function Button({
    id,
    label,
    icon: Icon,
    variant = "solid",
    pressed,
    disabled,
    ariaLabel,
    onClick,
}: ButtonProps){
    return(
        <button
            id={id}
            type="button"
            className={cx(styles.button, styles[variant], pressed && styles.pressed)}
            aria-label={ariaLabel}
            aria-pressed={pressed}
            disabled={disabled}
            onClick={onClick}
        >
            {Icon && <Icon className={styles.icon} />}
            {label && (
                <strong className={styles.label}>
                    {label}
                </strong>
            )}
        </button>
    );
}
