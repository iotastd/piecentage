import type { IconType } from "react-icons";

import type { ColorType } from "@types";

export interface UserAvatarProps {
  avatarUrl?: string;
  color?: ColorType;
  name?: string;
  className?: string;
  IconComponent?: IconType;
}
