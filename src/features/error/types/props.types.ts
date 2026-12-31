import type { IconType } from "react-icons";

import type { ButtonVariants } from "@components";
export interface Action {
  icon?: IconType;
  label?: string;
  path?: string;
  onClick?: () => void;
  variant?: ButtonVariants;
}
export interface ErrorPageProps {
  code: number;
  message: string;
  action?: Action;
}
