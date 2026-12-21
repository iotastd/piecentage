import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@components";
import { ApiClientError } from "@services";
import type { ApiUser } from "@types";
import { meKey } from "@features/auth/hooks";
import { userApi } from "../api";

export const messageOf = (error: unknown) => error instanceof ApiClientError
    ? error.errors[0]?.message ?? error.message
    : "Could not reach the server";

export const useProfile = (id: string) => useQuery({ queryKey: ["profile", id], queryFn: () => userApi.profile(id), staleTime: 60_000 });
export const useMyStats = () => useQuery({ queryKey: ["stats"], queryFn: userApi.stats });

// An update returns the new version of the account, which replaces the cached one everywhere at once
function useAccountMutation<Input>(run: (input: Input) => Promise<ApiUser>, success: string){
    const client = useQueryClient();

    return useMutation({
        mutationFn: run,
        onSuccess: user => {
            client.setQueryData(meKey, user);
            void client.invalidateQueries({ queryKey: ["profile", user.id] });
            toast.success(success);
        },
    });
}

export const useUpdateProfile = () => useAccountMutation(userApi.updateProfile, "Profile saved");
export const useUpdatePreferences = () => useAccountMutation(userApi.updatePreferences, "Preferences saved");
export const useChangeEmail = () => useAccountMutation(userApi.changeEmail, "Email changed. Please confirm it");
