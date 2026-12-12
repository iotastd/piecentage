import type React from "react";
import type { IconType } from "react-icons";
import type { To } from "react-router";

export interface NavigatorProps{
    to?: To;
    label?: string;
    icons?: [IconType?, IconType?];
    lead?: boolean;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    className?: string;
}

export interface NavbarProps{
    children: React.JSX.Element[];
}