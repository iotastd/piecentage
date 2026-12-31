import type { CSSProperties } from "react";
import { MdPerson } from "react-icons/md";

import { cx } from "@utils";

import type { UserAvatarProps } from "./UserAvatar.types";

import styles from "./UserAvatar.module.css";

export function UserAvatar({
  avatarUrl,
  color,
  name,
  IconComponent,
  className = "",
}: UserAvatarProps) {
  if (avatarUrl) {
    return (
      <img
        className={cx(styles.avatar, className)}
        src={avatarUrl}
        alt={name ?? ""}
      />
    );
  }

  return (
    <div
      className={cx(styles.avatar, className)}
      role={name ? "img" : undefined}
      aria-label={name}
      title={name}
      style={
        color
          ? ({
              background: color,
              "--avatar-icon": "var(--color-background)",
            } as CSSProperties)
          : undefined
      }
    >
      {IconComponent ? (
        <IconComponent
          className={styles.icon}
          aria-hidden="true"
        />
      ) : (
        <MdPerson
          className={styles.icon}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
