import type { IconType } from "react-icons";

import { Button } from "@components";

import styles from "./feedback.module.css";

interface EmptyStateProps {
  message: string;
  actionLabel?: string;
  IconComponent?: IconType;
  onAction?: () => void;
}

export function EmptyState({
  message,
  actionLabel,
  onAction,
  IconComponent,
}: EmptyStateProps) {
  return (
    <div
      className={styles.state}
      role="status"
    >
      {IconComponent && <IconComponent className={styles.emptyIcon} />}
      <p className={styles.emptyLabel}>{message}</p>
      {actionLabel && (
        <Button
          label={actionLabel}
          onClick={onAction}
        />
      )}
    </div>
  );
}
