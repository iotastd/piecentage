import type { IconType } from "react-icons";

import { UserAvatar } from "@components";
import { cx } from "@utils";
import { avatarProps } from "@types";

import type { AvatarStackProps } from "./AvatarStack.type";

import styles from "./AvatarStack.module.css";

const EmptyIcon: IconType = () => <svg />;

export function AvatarStack({
  users,
  max = 4,
  size = "2.5rem",
  className = "",
  placeholders = "hide",
}: AvatarStackProps) {
  const visible = users.slice(0, max);
  const extra = users.length - visible.length;
  const remaining = placeholders === "show" ? max - visible.length : 0;

  return (
    <div
      className={cx(styles.stack, className)}
      style={{ "--size": size } as React.CSSProperties}
    >
      {visible.map((user) => (
        <UserAvatar
          key={user.id}
          {...avatarProps(user)}
          name={user.name}
          className={cx(styles.item, styles.user)}
        />
      ))}

      {Array.from({ length: remaining }, (_, i) => (
        <UserAvatar
          key={`placeholder-${i}`}
          className={styles.item}
          IconComponent={EmptyIcon}
        />
      ))}

      {extra > 0 && <div className={cx(styles.item, styles.more)}>+{extra}</div>}
    </div>
  );
}
