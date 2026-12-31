import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "@components";
import { ApiClientError } from "@services";

import { roomApi } from "../api";
import { leaveRoomKey, setRoomState } from "./useRoomState";

const messageOf = (error: unknown) =>
  error instanceof ApiClientError ? error.message : "Could not reach the server";

function useRoomMutation<Input>(
  run: (input: Input) => ReturnType<typeof roomApi.create>,
  onDone?: () => void,
) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: run,
    onSuccess: (state) => {
      setRoomState(client, state);
      void client.invalidateQueries({ queryKey: ["rooms"] });
      onDone?.();
    },
    onError: (error) => toast.error(messageOf(error)),
  });
}

export const useCreateRoom = () => useRoomMutation(roomApi.create);
export const useJoinRoom = () => useRoomMutation(roomApi.join);
export const useStartRoom = (code: string) =>
  useRoomMutation(() => roomApi.start(code));
export const useRoomSettings = (code: string) =>
  useRoomMutation((input: Parameters<typeof roomApi.settings>[1]) =>
    roomApi.settings(code, input),
  );
export const useTransferHost = (code: string) =>
  useRoomMutation((userId: string) => roomApi.transferHost(code, userId));
export const useKick = (code: string) =>
  useRoomMutation((userId: string) => roomApi.kick(code, userId));

export function useLeaveRoom() {
  const client = useQueryClient();

  return useMutation({
    mutationKey: leaveRoomKey,
    mutationFn: roomApi.leave,
    // Forget "my current room" at once, so no screen sends the player back into it
    onSuccess: () => {
      client.setQueryData(["rooms", "mine"], null);
      void client.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}
