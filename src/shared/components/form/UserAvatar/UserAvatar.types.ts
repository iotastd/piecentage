import type { ColorType } from "@types";
import type { IconType } from "react-icons";

export interface UserAvatarProps {
  avatarUrl?: string;
  color?: ColorType;
  name?: string;
  className?: string;
  IconComponent?: IconType;
}
