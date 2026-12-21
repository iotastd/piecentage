import { z } from "zod";
import { api } from "@services";
import { sessionSchema, userSchema } from "@types";

const withUser = z.object({ user: userSchema });
const empty = z.object({});

export interface RegisterInput{
    username: string;
    email: string;
    password: string;
    displayName?: string;
}

export const authApi = {
    me: (signal?: AbortSignal) => api.get("/user/me", userSchema, signal),
    guest: () => api.post("/auth/guest", withUser),
    login: (input: { identifier: string; password: string }) => api.post("/auth/login", withUser, input),
    register: (input: RegisterInput) => api.post("/auth/register", withUser, input),
    logout: () => api.post("/auth/logout", empty),
    logoutAll: () => api.post("/auth/logout-all", empty),
    forgotPassword: (email: string) => api.post("/auth/forgot-password", empty, { email }),
    resetPassword: (input: { token: string; password: string }) => api.post("/auth/reset-password", empty, input),
    verifyEmail: (token: string) => api.post("/auth/verify-email", empty, { token }),
    requestVerification: () => api.post("/auth/verify-email/request", empty),
    sessions: () => api.get("/auth/sessions", z.array(sessionSchema)),
    revokeSession: (id: string) => api.delete(`/auth/sessions/${id}`, empty),
};
