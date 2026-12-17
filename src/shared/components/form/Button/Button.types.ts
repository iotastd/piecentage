import type { IconType } from "react-icons";

export interface ButtonProps{
    id?: string;
    label?: string;
    icon?: IconType;
    variant?: "primary" | "solid" | "solid-raised";
    active?: boolean;
    shape?: "round" | "circle" | "play";
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    title?: string;
    onClick?: () => void;
}
