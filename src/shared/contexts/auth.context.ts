import { createContext } from "react";
import type { ApiUser } from "@types";

export interface AuthContextValue{
    user: ApiUser;
    isGuest: boolean;
    // Forget the cached user so the next request asks the server again
    refresh: () => Promise<unknown>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
