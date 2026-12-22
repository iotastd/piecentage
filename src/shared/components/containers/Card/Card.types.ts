import type { ReactNode } from "react";

export interface CardProps{
    title?: string;
    caption?: string;
    children?: ReactNode;
    className?: string;
}
