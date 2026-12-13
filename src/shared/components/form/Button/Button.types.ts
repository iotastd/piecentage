import type { IconType } from "react-icons";

export interface ButtonProps{
    id?: string,
    label?: string;
    icon?: IconType;
    variant?: "primary" | "solid";
    pressed?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    onClick?: () => void;
}
