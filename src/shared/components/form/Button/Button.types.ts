import type { IconType } from "react-icons";

export interface ButtonProps{
    id?: string;
    label?: string;
    icon?: IconType;
    variant?: "primary" | "solid";
    active?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    title?: string;
    onClick?: () => void;
}
