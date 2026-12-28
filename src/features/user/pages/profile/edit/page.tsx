import { useAuth } from "@hooks";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";
import { UserAvatar } from "@components";
import { ActionButton, ColorContainer, DisplayNameField, IconContainer } from "./components";
import { avatarProps } from "@types";
import { messageOf, useUpdateProfile } from "@features/user/hooks";

export function UserProfileEditPage() {
  const { userId = "" } = useParams();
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

  // uhh.. if it's not you then get out i guess
  if (userId !== user.id) {
    return (
      <Navigate
        to={`/user/${userId}`}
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
