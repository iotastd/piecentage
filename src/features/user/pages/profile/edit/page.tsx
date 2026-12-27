import { useAuth } from "@hooks";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";
import { UserAvatar } from "@components";
import { ActionButton, ColorContainer, DisplayNameField, IconContainer } from "./components";
import { getIconFromLabel, profileColorOptions, profileIconOptions, type ColorType } from "@types";

export function UserProfileEditPage() {
  const { userId = "" } = useParams();
  const { user } = useAuth();
  const [avatarColor, setAvatarColor] = useState<ColorType>(profileColorOptions[0].color);
  const [iconLabel, setIconLabel] = useState(profileIconOptions[0].label);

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
      <DisplayNameField />
      <UserAvatar
        className="avatar"
        color={avatarColor}
        IconComponent={getIconFromLabel(iconLabel)}
      />
      <IconContainer
        label={iconLabel}
        setIconLabel={setIconLabel}
      />
      <ColorContainer
        color={avatarColor}
        setColor={setAvatarColor}
      />
      <ActionButton />
    </main>
  );
}
