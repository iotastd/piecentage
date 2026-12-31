import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "@components";
import { ApiClientError } from "@services";

import { authApi } from "../api";
import { resetSession, setMember } from "../utils";
import type { RegisterInput } from "../api";

export const meKey = ["me"] as const;

// Signing in as someone else must not leave the previous person's cached data behind
function useSwitchUser() {
  const client = useQueryClient();

  return (user: Awaited<ReturnType<typeof authApi.login>>["user"]) => {
    client.removeQueries({ predicate: (query) => query.queryKey[0] !== meKey[0] });
    client.setQueryData(meKey, user);
    setMember(!user.isGuest);
  };
}

export function useLogin() {
  const switchUser = useSwitchUser();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => switchUser(data.user),
  });
}

export function useRegister() {
  const switchUser = useSwitchUser();
  return useMutation({
    mutationFn: (input: RegisterInput) => authApi.register(input),
    onSuccess: (data) => switchUser(data.user),
  });
}

// Ends the session on this device; the next screen belongs to a fresh guest
export function useEndSession() {
  const client = useQueryClient();

  return () => {
    setMember(false);
    void resetSession(client);
  };
}

export function useLogout() {
  const endSession = useEndSession();

  return useMutation({
    mutationFn: async () => {
      try {
        await authApi.logout();
      } catch (error) {
        // Already signed out on the server is as good as signing out
        if (!(error instanceof ApiClientError && error.status === 401)) {
          throw error;
        }
      }
    },
    onSuccess: endSession,
    onError: () =>
      toast.error("Could not sign out. Check your connection and try again"),
  });
}
