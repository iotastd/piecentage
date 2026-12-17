import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { Toggle } from "@base-ui/react/toggle";
import { cx } from "@utils";

import type {
    ToggleGroupProps,
    ToggleGroupItemProps,
} from "./ToggleGroup.types";

export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
    return (
        <ToggleGroupPrimitive
            {...props}
            className={cx("flex flex-wrap items-center gap-2", className as string)}
        />
    );
}

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
    return (
        <Toggle
            {...props}
            className={() =>
                cx(
                    "inline-flex items-center justify-center",
                    "rounded-(--radius) border px-3 py-1.5",
                    "text-sm font-medium transition-colors",
                    "disabled:pointer-events-none disabled:opacity-50",
                    className as string
                )
            }
            style={(state) => ({
                "cursor": "pointer",
                padding: "0.625rem 1.25rem",
                backgroundColor: state.pressed ? "var(--icon)" : "var(--surface)",
                color: state.pressed ? "var(--background)" : "var(--summary)",
                borderColor: state.pressed ? "var(--accent)" : "var(--surface-overlay)",
            })}
        />
    );
}