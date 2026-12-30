import type { ComponentPropsWithoutRef } from "react";
import type { IconType } from "react-icons";

export type ButtonVariants =
  | "primary"
  | "accent"
  | "solid"
  | "solid-raised"
  | "text"
  | "danger"
  | "danger-reduced";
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
  mode?: "default" | "floating";
}
