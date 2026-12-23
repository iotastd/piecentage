import type { IconType } from "react-icons";

export interface StatsChipProps{
    IconElement?: IconType;
    label?: string;
    value?: string | number;
}