import { useAuth } from "@hooks";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "@tanstack/react-router";
import { UserAvatar } from "@components";
import { ActionButton } from "./components/ActionButton";
import { ColorContainer } from "./components/ColorContainer";
import { DisplayNameField } from "./components/DisplayNameField";
import { IconContainer } from "./components/IconContainer";
import { avatarProps } from "@types";
import { messageOf, useUpdateProfile } from "@features/user/hooks";
import { SettingsFieldDivider } from "@features/user/components";
import { userPath } from "@features/user/utils";
import styles from "./components/components.module.css";

export function UserProfileEditPage() {
  const { username = "" } = useParams({ strict: false });
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user.displayName);
  const [avatarColor, setAvatarColor] = useState(user.avatarColor);
  const [iconLabel, setIconLabel] = useState(user.avatarIcon);
  const update = useUpdateProfile();
  const unchanged =
    displayName.trim() === user.displayName &&
    avatarColor === user.avatarColor &&
    iconLabel === user.avatarIcon;

  useEffect(() => {
    document.title = "Piecentage - Edit profile";
  }, []);

  // Only your own profile can be edited
  if (username !== user.username) {
    return (
      <Navigate
        to={userPath(username)}
        replace
      />
    );
  }

  return (
    <main
      id="page-user-profile-edit"
      className="page"
    >
      <DisplayNameField
        value={displayName}
        onChange={setDisplayName}
      />
      <div className={styles.stage}>
        <UserAvatar
          className="avatar"
          {...avatarProps({ avatarColor, avatarIcon: iconLabel })}
        />
        <IconContainer
          label={iconLabel}
          setIconLabel={setIconLabel}
        />
        <ColorContainer
          color={avatarColor}
          setColor={setAvatarColor}
        />
      </div>
      {update.error && (
        <p
          className="text-summary"
          role="alert"
        >
          {messageOf(update.error)}
        </p>
      )}
      <ActionButton
        disabled={unchanged || !displayName.trim() || update.isPending}
        onClick={() =>
          update.mutate({
            displayName: displayName.trim(),
            avatarColor,
            avatarIcon: iconLabel,
          })
        }
      />
    </main>
  );
}
