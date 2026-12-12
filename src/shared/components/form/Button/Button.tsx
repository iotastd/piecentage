import type { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

export function Button({ id, label, variant = "solid" }: ButtonProps){
    return(
        <button id={id} className={`${styles.button} ${styles[variant]}`}>
            <strong className={styles.label}>
                {label}
            </strong>
        </button>
    );
}