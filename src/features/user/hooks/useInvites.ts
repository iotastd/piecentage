import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";

import { toast } from "@components";
import { roomApi } from "@features/room/api";
import { setRoomState } from "@features/room/hooks";
import { roomPath } from "@features/room/utils";

import { messageOf } from "./useUserActions";

const invitesKey = ["social", "invites"] as const;

export const useInvites = () =>
  // Invitations only last as long as the waiting room, so they are checked often
  useQuery({ queryKey: invitesKey, queryFn: roomApi.invites, refetchInterval: 5_000 });

export function useInviteActions() {
  const client = useQueryClient();
  const navigate = useNavigate();
  const onSettled = () => client.invalidateQueries({ queryKey: invitesKey });
  const onError = (error: unknown) => toast.error(messageOf(error));

  const accept = useMutation({
    mutationFn: roomApi.acceptInvite,
    onSuccess: (state) => {
      setRoomState(client, state);
      void client.invalidateQueries({ queryKey: ["rooms"] });
      navigate({ to: roomPath(state.room.code, "lobby") });
    },
    onError,
    onSettled,
  });
  const decline = useMutation({
    mutationFn: roomApi.declineInvite,
    onError,
    onSettled,
  });

  return { accept, decline, pending: accept.isPending || decline.isPending };
}

export function useSendInvite(code: string) {
  return useMutation({
    mutationFn: (userId: string) => roomApi.invite(code, userId),
    onSuccess: () => toast.success("Invitation sent"),
    onError: (error) => toast.error(messageOf(error)),
  });
}
