import type React from "react";

export interface FieldProps{
    id?: string;
    name?: string;
    type?: React.HTMLInputTypeAttribute;
    placeholder?: string;
    variant?: "default" | "code";
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}