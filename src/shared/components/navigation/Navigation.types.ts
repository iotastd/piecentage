import type React from "react";
import type { IconType } from "react-icons";
import type { To } from "react-router";

export interface NavigatorProps{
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
    onClick?: React.MouseEventHandler<HTMLElement>;
    className?: string;
}

export interface NavbarProps{
    children: React.ReactNode;
    centered?: boolean;
    ariaLabel?: string;
    role?: "tablist";
}
