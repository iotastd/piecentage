import { useId } from "react";
import type { FieldProps } from "./Field.types";
import styles from "./Field.module.css";

export function Field({
    id,
    name,
    type = "text",
    label,
    ariaLabel,
    error,
    placeholder,
    autoComplete,
    autoCapitalize,
    inputMode,
    disabled,
    defaultValue,
    onChange,
    onBlur,
    ref,
    max = 32,
    variant = "default",
}: FieldProps){
    const generated = useId();
    const inputId = id ?? generated;
    const errorId = `${inputId}-error`;

    return(
        <div className={styles.wrapper}>
            {label && (
                <label className={styles.caption} htmlFor={inputId}>
                    {label}
                </label>
            )}
            <label className={`${styles.field} ${styles[variant]}`} htmlFor={inputId}>
                <input
                    id={inputId}
                    ref={ref}
                    name={name}
                    className={styles.input}
                    type={type}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    autoCapitalize={autoCapitalize}
                    inputMode={inputMode}
                    disabled={disabled}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    onBlur={onBlur}
                    maxLength={Number(max)}
                    aria-label={label ? undefined : ariaLabel ?? placeholder}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                />
            </label>
            {error && (
                <p id={errorId} className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
