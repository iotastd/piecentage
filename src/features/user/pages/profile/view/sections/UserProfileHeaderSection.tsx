import { PageHeader, UserAvatar } from "@components";
import styles from "./sections.module.css";
import type { ProfileColorObject } from "@types";

interface UserProfileActionsSectionProps {
  isGuest: boolean;
  displayName?: string;
  avatarColor?: ProfileColorObject;
  username?: string | null;
  bio?: string;
}
export function UserProfileHeaderSection({
  isGuest,
  avatarColor,
  displayName = "Guest",
  username = "@guest",
  bio,
}: UserProfileActionsSectionProps) {
  return (
    <section
      id="section-user-profile-header"
      className={styles.header}
    >
      <UserAvatar
        color={avatarColor}
        name={isGuest ? "Guest" : displayName}
        className={styles.avatar}
      />
      <PageHeader
        align="left"
        title={displayName}
        subtitle={isGuest ? "@guest" : "@" + username}
        className={styles.container}
      />
      <article className={styles.bio}>{bio}</article>
    </section>
  );
}
