import { MdPerson } from "react-icons/md";

import styles from "./UserAvatar.module.css";
import type { UserAvatarProps } from "./UserAvatar.types";
import { cx } from "@utils";

export function UserAvatar({ avatarUrl, className = "" }: UserAvatarProps){
    return(
        avatarUrl ?? (
            <div className={cx(styles.avatar, className)}>
                <MdPerson className={styles.icon} />
            </div>
        )
    );
}