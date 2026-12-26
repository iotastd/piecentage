import type React from "react";
import type { Switch } from "@base-ui/react/switch";

export type SwitchProps = React.ComponentProps<typeof Switch.Root> & {
  label: React.ReactNode;
  size?: "small" | "medium" | "large";
};
