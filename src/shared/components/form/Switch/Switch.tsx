import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cx } from "@utils";

import type { SwitchProps } from "./Switch.types";

export function Switch({ label, className, ...props }: SwitchProps) {
    return (
        <label
            className="flex items-center justify-between gap-4 text-sm font-medium cursor-pointer w-full"
        >
            <span style={{
                color: "var(--summary)",
                fontSize: "1.2rem"
            }}>{label}</span>
            <SwitchPrimitive.Root
                {...props}
                className={() =>
                    cx(
                        "inline-flex shrink-0 items-center rounded-full border transition-colors",
                        "disabled:pointer-events-none disabled:opacity-50",
                        className as string
                    )
                }
                style={(state) => ({
                    width: "2.5rem",
                    height: "1.5rem",
                    padding: "2px",
                    backgroundColor: state.checked
                        ? "var(--accent)"
                        : "var(--surface-raised)",
                    borderColor: state.checked
                        ? "var(--accent)"
                        : "var(--surface-overlay)",
                })}
            >
                <SwitchPrimitive.Thumb
                    className="block rounded-full transition-transform"
                    style={(state) => ({
                        width: "1.125rem",
                        height: "1.125rem",
                        backgroundColor: "var(--label)",
                        transform: state.checked
                            ? "translateX(1rem)"
                            : "translateX(0)",
                    })}
                />
            </SwitchPrimitive.Root>
        </label>
    );
}