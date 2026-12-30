import styles from "./feedback.module.css";

export function Skeleton({ rows = 3, height = 3 }: { rows?: number; height?: number }) {
  return (
    <div
      className={styles.stack}
      role="status"
      aria-label="Loading"
    >
      {Array.from({ length: rows }, (_, index) => (
        <span
          key={index}
          className={styles.skeleton}
          style={{ height: height + "rem" }}
        />
      ))}
    </div>
  );
}
