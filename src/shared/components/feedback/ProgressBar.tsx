import { useEffect, useState } from "react";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";

import styles from "./feedback.module.css";

export function ProgressBar() {
  const busy = useIsFetching() + useIsMutating() > 0;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(busy), busy ? 300 : 0);
    return () => clearTimeout(id);
  }, [busy]);

  return visible && busy ? (
    <div
      className={styles.progress}
      aria-hidden="true"
    />
  ) : null;
}
