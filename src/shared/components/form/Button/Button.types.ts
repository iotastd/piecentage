import type { ComponentPropsWithoutRef } from "react";
import type { IconType } from "react-icons";

export type ButtonVariants = "primary" | "solid" | "solid-raised" | "text";
export type ButtonShape = "round" | "circle" | "play";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  icon?: IconType;
  variant?: ButtonVariants;
  active?: boolean;
  shape?: ButtonShape;
  ariaLabel?: string;
  path?: string;
  iconPosition?: "left" | "right";
}
