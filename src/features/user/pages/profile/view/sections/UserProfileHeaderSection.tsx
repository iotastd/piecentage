import { PageHeader, UserAvatar } from "@components";
import { avatarProps } from "@types";

import styles from "./sections.module.css";

interface UserProfileActionsSectionProps {
  isGuest: boolean;
  displayName?: string;
  avatar?: { avatarColor: string; avatarIcon: string };
  username?: string | null;
}
export function UserProfileHeaderSection({
  isGuest,
  avatar,
  displayName = "Guest",
  username,
}: UserProfileActionsSectionProps) {
  return (
    <section
      id="section-user-profile-header"
      className={styles.header}
    >
      <UserAvatar
        {...(avatar && avatarProps(avatar))}
        name={isGuest ? "Guest" : displayName}
        className={styles.avatar}
      />
      <PageHeader
        align="left"
        title={displayName}
        subtitle={isGuest ? "@guest" : "@" + username}
        className={styles.container}
      />
    </section>
  );
}
