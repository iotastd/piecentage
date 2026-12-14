export interface ModeCardProps{
    path: string;
    label: string;
    summary: string;
    variant?: "primary" | "solid";
    isLocked?: boolean;
    premiumOnly?: boolean;
}