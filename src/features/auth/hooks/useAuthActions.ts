import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@components";
import { authApi } from "../api";
import { setMember } from "../utils";
import type { RegisterInput } from "../api";

export const meKey = ["me"] as const;

// Signing in as someone else must not leave the previous person's cached data behind
function useSwitchUser(){
    const client = useQueryClient();

    return (user: Awaited<ReturnType<typeof authApi.login>>["user"]) => {
        client.clear();
        client.setQueryData(meKey, user);
        setMember(!user.isGuest);
    };
}

export function useLogin(){
    const switchUser = useSwitchUser();
    return useMutation({ mutationFn: authApi.login, onSuccess: data => switchUser(data.user) });
}

export function useRegister(){
    const switchUser = useSwitchUser();
    return useMutation({ mutationFn: (input: RegisterInput) => authApi.register(input), onSuccess: data => switchUser(data.user) });
}

export function useLogout(){
    const client = useQueryClient();

    return useMutation({
        mutationFn: authApi.logout,
        onSettled: () => {
            // The next visit starts a fresh guest session
            setMember(false);
            client.clear();
            void client.invalidateQueries({ queryKey: meKey });
        },
        onError: () => toast.error("Could not sign out cleanly, but this device is signed out"),
    });
}
