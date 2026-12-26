import type { CSSProperties } from "react";

import { MdPerson } from "react-icons/md";

import styles from "./UserAvatar.module.css";

import type { UserAvatarProps } from "./UserAvatar.types";

import { cx } from "@utils";

export function UserAvatar({ avatarUrl, color, name, className = "" }: UserAvatarProps) {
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
              background: `var(--slice-${((color - 1) % 8) + 1})`,
              "--avatar-icon": "var(--color-background)",
            } as CSSProperties)
          : undefined
      }
    >
      <MdPerson
        className={styles.icon}
        aria-hidden="true"
      />
    </div>
  );
}
