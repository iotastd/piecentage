import type { FormEventHandler, ReactNode } from "react";

export interface AuthFormProps{
    title: string;
    subtitle?: string;
    submitLabel: string;
    pending?: boolean;
    error?: string | null;
    onSubmit: FormEventHandler<HTMLFormElement>;
    children: ReactNode;
    footer?: ReactNode;
}
