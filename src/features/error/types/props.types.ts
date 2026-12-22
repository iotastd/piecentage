import type { ButtonVariants } from "@components";
import type { IconType } from "react-icons";
export interface Action{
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