import type React from "react";

export interface FieldProps{
    id?: string;
    name?: string;
    type?: React.HTMLInputTypeAttribute;
    label?: string;
    ariaLabel?: string;
    error?: string;
    placeholder?: string;
    autoComplete?: string;
    autoCapitalize?: "off" | "none" | "characters";
    inputMode?: "text" | "email" | "numeric";
    disabled?: boolean;
    defaultValue?: string;
    max?: number | string;
    variant?: "default" | "code";
    ref?: React.Ref<HTMLInputElement>;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}
