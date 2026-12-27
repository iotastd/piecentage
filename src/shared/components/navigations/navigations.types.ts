import type React from "react";
import type { IconType } from "react-icons";
import type { To } from "react-router";

export interface NavigatorProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "onClick"
> {
  id?: string;
  to?: To;
  label?: string;
  icons?: [IconType?, IconType?];
  lead?: boolean;
  active?: boolean;
  variant?: "default" | "toggle";
  pressed?: boolean;
  role?: "tab";
  ariaLabel?: string;
  title?: string;
  onClick?: React.MouseEventHandler;
  className?: string;
  forceInactive?: boolean;
}

export interface NavbarProps {
  children: React.ReactNode;
  centered?: boolean;
  ariaLabel?: string;
  className?: string;
  role?: "tablist";
}
