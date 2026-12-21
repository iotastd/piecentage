import type { ComponentProps } from "react";
import type { OTPInput } from "input-otp";

export type InputOTPProps = Omit<
    ComponentProps<typeof OTPInput>,
    "children" | "render" | "containerClassName"
>;