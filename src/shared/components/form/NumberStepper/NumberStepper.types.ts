import type React from "react";
import type { NumberField } from "@base-ui/react/number-field";

export type NumberStepperProps = React.ComponentProps<typeof NumberField.Root> & {
  label: React.ReactNode;
  size?: "medium" | "large";
};
