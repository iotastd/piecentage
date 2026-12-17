import type { FieldProps } from "./Field.types";
import styles from "./Field.module.css";

export function Field({
    id,
    name,
    type = "text",
    placeholder,
    onChange,
    max = 32,
    variant = "default",
}: FieldProps){
    return(
        <label className={`${styles.field} ${styles[variant]}`} htmlFor={id}>
            <input
                id={id}
                name={name}
                className={styles.input}
                type={type}
                placeholder={placeholder}
                onChange={onChange}
                maxLength={max}
            />
        </label>
    );
}