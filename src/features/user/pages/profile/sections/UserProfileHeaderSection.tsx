import { PageHeader, UserAvatar } from "@components";
import styles from "./sections.module.css";

interface UserProfileActionsSectionProps{
    displayName?: string;
    avatarColor?: number;
    username?: string | null;
    bio?: string;
}
export function UserProfileHeaderSection({
    avatarColor = 0,
    displayName = "Guest",
    username = "@guest"
}: UserProfileActionsSectionProps){
    return(
        <section id="section-user-profile-header" className={styles.header}>
            <UserAvatar
                color={avatarColor}
                name={displayName}
                className={styles.avatar}
            />
            <PageHeader
                align="left"
                title={displayName}
                subtitle={"@" + username}
                className={styles.container}
            />
            <article className={styles.bio}>
                A normal bio for testing purposes
            </article>
        </section>
    );
}