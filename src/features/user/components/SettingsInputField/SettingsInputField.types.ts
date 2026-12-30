import type { IconType } from "react-icons";

export type IconComponent = IconType;

export interface TagType {
  label?: string;
  IconComponent?: IconComponent;
  variant?: "filled" | "outlined";
}

export interface SettingsInputFieldProps {
  id?: string;
  label?: string;
  variant?: "navigator" | "danger";
  placeholder?: string;
  tags?: TagType[];
  IconComponent?: IconComponent;
  onClick?: () => void;
  disabled?: boolean;
}
