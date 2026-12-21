import { UserAvatar } from "@components";
import { cx } from "@utils";

import styles from "./AvatarStack.module.css";
import type { AvatarStackProps } from "./AvatarStack.type";

export function AvatarStack({
    users,
    max = 4,
    size = "2.5rem",
    className = "",
}: AvatarStackProps) {
    const visible = users.slice(0, max);
    const extra = users.length - visible.length;

    return (
        <div
            className={cx(styles.stack, className)}
            style={{ "--size": size } as React.CSSProperties}
        >
            {visible.map((user) => (
                <UserAvatar
                    key={user.id}
                    avatarUrl={user.avatarUrl}
                    color={user.avatarColor}
                    name={user.name}
                    className={styles.item}
                />
            ))}
            {extra > 0 && <div className={cx(styles.item, styles.more)}>+{extra}</div>}
        </div>
    );
}