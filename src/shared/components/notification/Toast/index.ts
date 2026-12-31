import { toast as sonner } from "sonner";

import { playError, playNotice, playSuccess } from "@utils";

const sounds = { success: playSuccess, error: playError, info: playNotice };

// The message is the id, so repeating it refreshes the toast on screen instead of stacking another
const once = (kind: keyof typeof sounds) => (message: string) => {
  sounds[kind]();
  return sonner[kind](message, { id: message });
};

export const toast = {
  success: once("success"),
  error: once("error"),
  info: once("info"),
};
