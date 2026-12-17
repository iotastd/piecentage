import type { FieldProps } from "./Field.types";
import styles from "./Field.module.css";

export function Field({
    id,
    name,
    type = "text",
    placeholder,
    onChange,
    variant = "default",
}: FieldProps){
    return(
        <label className={styles.field} htmlFor={id}>
            <input
                id={id}
                name={name}
                className={`${styles.input} ${styles[variant]}`}
                type={type}
                placeholder={placeholder}
                onChange={onChange}
            />
        </label>
    );
}