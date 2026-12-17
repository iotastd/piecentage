import { MdMoreVert } from "react-icons/md";
import styles from "./players.module.css";
import type { User } from "./players.types";
import { Dropdown, DropdownContent, DropdownDangerItem, DropdownItem, DropdownSeparator, DropdownTrigger, UserAvatar } from "@components";

export function PlayerItem({ user }: { user: User }){
    const adminId = "0";
    const isUserAdmin = true;
    const userId = "0"; // get the user's id

    function ActionList(){
        return(
            <Dropdown>
                <DropdownTrigger
                    render={
                        <button className={styles.actionList}>
                            <MdMoreVert className={styles.icon} />
                        </button>
                    }
                />
                <DropdownContent>
                    <DropdownItem>
                        View profile {/* Opens in a new tab */}
                    </DropdownItem>
                    {
                        isUserAdmin && (
                            <>
                            <DropdownSeparator />
                            <DropdownDangerItem>
                                Promote
                            </DropdownDangerItem>
                            <DropdownDangerItem>
                                Kick
                            </DropdownDangerItem>
                            <DropdownDangerItem>
                                Ban
                            </DropdownDangerItem>
                            </>
                        )
                    }
                </DropdownContent>
            </Dropdown>
        );
    }

    return(
        <div id="player-item" className={styles.item}>
            <UserAvatar className={styles.avatar} />
            <h1 className={styles.header}>
                <span className={styles.label}>
                    {user.displayName}
                </span>
                {user.id === userId && (
                    <span className={styles.summary}>
                        You
                    </span>
                )}
                {user.id === adminId && (
                    <span className={styles.summary}>
                        Admin
                    </span>
                )}
            </h1>
            <p className={styles.summary}>
                @{user.username}
            </p>
            {user.id !== userId && <ActionList />}
        </div>
    );
}