import type { IconType } from "react-icons";

export interface PageHeaderProps {
  IconComponent?: IconType;
  title?: string;
  titleBadge?: string;
  titleBadgeSucess?: boolean;
  subtitle?: string;
  align?: "left" | "center" | "right";
  variant?: "default" | "fill";
  className?: string;
  counter?: number;
}
