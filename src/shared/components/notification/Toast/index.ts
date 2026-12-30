import { toast as sonner } from "sonner";

// The message is the id, so repeating it refreshes the toast on screen instead of stacking another
const once = (kind: "success" | "error" | "info") => (message: string) =>
  sonner[kind](message, { id: message });

export const toast = {
  success: once("success"),
  error: once("error"),
  info: once("info"),
};
