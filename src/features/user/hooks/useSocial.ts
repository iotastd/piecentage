import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "@components";
import { messageOf } from "@features/user/hooks";
import { socialApi } from "@features/user/api";

export const useFriends = (enabled = true) =>
  useQuery({ queryKey: ["social", "friends"], queryFn: socialApi.overview, enabled });

const ACTIONS = {
  request: [socialApi.request, "Friend request sent"],
  accept: [socialApi.accept, "You are now friends"],
  decline: [socialApi.remove, "Request declined"],
  cancel: [socialApi.remove, "Request cancelled"],
  remove: [socialApi.remove, "Friend removed"],
  block: [socialApi.block, "Player blocked"],
  unblock: [socialApi.unblock, "Player unblocked"],
} as const;

export type SocialAction = keyof typeof ACTIONS;

// One place for every action on another player, so all screens refresh the same way
export function useSocialAction() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: ({ action, userId }: { action: SocialAction; userId: string }) =>
      ACTIONS[action][0](userId),
    onSuccess: (_data, { action }) => toast.success(ACTIONS[action][1]),
    onError: (error) => toast.error(messageOf(error)),
    // Also after a failure: the other side may have changed things meanwhile
    onSettled: () =>
      Promise.all(
        ["social", "profile", "rooms"].map((key) =>
          client.invalidateQueries({ queryKey: [key] }),
        ),
      ),
  });
}
