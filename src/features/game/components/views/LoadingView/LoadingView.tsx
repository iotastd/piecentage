import { cx } from "@utils";
import { Button } from "@components";

import type { LoadingViewProps } from "./LoadingView.types";

import styles from "./LoadingView.module.css";

export function LoadingView({ error, onRetry }: LoadingViewProps) {
  return (
    <section
      className={cx(styles.view)}
      aria-busy={!error}
    >
      <div className={cx(styles.piechart)} />
      <span
        className="text-summary"
        role="status"
      >
        {error ?? "Loading.."}
      </span>
      {error && (
        <Button
          label="Try again"
          onClick={onRetry}
        />
      )}
    </section>
  );
}
