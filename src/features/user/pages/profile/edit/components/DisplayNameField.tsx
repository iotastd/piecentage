import styles from "./components.module.css";

interface DisplayNameFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function DisplayNameField({ value, onChange }: DisplayNameFieldProps) {
  return (
    <label
      htmlFor="displayName"
      className={styles.field}
    >
      <p className={styles.summary}>Display as</p>
      <input
        type="text"
        name="displayName"
        id="displayName"
        className={styles.input}
        maxLength={40}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
