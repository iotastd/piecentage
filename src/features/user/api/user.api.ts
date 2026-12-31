import { z } from "zod";

import { api } from "@services";
import { publicProfileSchema, statsSchema, userSchema } from "@types";
import type { Preferences } from "@types";

const empty = z.object({});

export interface ProfileInput {
  displayName?: string;
  username?: string;
  avatarColor?: string;
  avatarIcon?: string;
}

export const userApi = {
  profile: (username: string) =>
    api.get(`/user/profile/${encodeURIComponent(username)}`, publicProfileSchema),
  stats: () => api.get("/user/me/stats", statsSchema),
  updateProfile: (input: ProfileInput) => api.patch("/user/me", userSchema, input),
  updatePreferences: (input: Partial<Preferences>) =>
    api.patch("/user/me/preferences", userSchema, input),
  changeEmail: (input: { email: string; password: string }) =>
    api.patch("/user/me/email", userSchema, input),
  changePassword: (input: { currentPassword: string; newPassword: string }) =>
    api.patch("/user/me/password", empty, input),
  exportData: () => api.get("/user/me/export", z.unknown()),
  deleteAccount: (password?: string) =>
    api.delete("/user/me", empty, password ? { password } : {}),
};
