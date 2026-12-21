import type { IconType } from "react-icons";
export type ButtonVariants = "primary" | "solid" | "solid-raised";
export type ButtonShape = "round" | "circle" | "play";
export interface ButtonProps{
    id?: string;
    label?: string;
    icon?: IconType;
    variant?: ButtonVariants;
    active?: boolean;
    shape?: ButtonShape;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    title?: string;
    onClick?: () => void;
}
