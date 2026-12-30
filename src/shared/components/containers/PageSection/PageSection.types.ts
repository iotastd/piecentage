import type React from "react";
import type { IconType } from "react-icons";

export interface PageSectionProps {
  id?: string;
  title: string;
  children?: React.ReactNode;
  variant?: "solid" | "transparent";
  className?: string;
  action?: {
    icon?: IconType;
    title: string;
    spinning?: boolean;
    onClick?: () => void;
  };
}
