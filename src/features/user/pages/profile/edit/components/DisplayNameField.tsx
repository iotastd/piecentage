import styles from "./components.module.css";

export function DisplayNameField() {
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
        value="Asmin Gautam"
      />
    </label>
  );
}
