import { useEffect } from "react";
import { useIsMutating, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiBase } from "@services";
import { toast } from "@components";
import type { RoomState } from "@types";

import { roomApi } from "../api";

export const roomKey = (code: string) => ["room", code] as const;
export const leaveRoomKey = ["leave-room"] as const;

// The room as the server sees it. A live connection says "something changed" and the room is then
// asked for again, so every detail still comes through the normal, permission-checked request.
export function useRoomState(code: string, enabled = true) {
  const client = useQueryClient();

  // While leaving, the server saying "you're not in this room" is expected, not news to react to
  const leaving = useIsMutating({ mutationKey: leaveRoomKey }) > 0;
  const watching = enabled && !leaving;

  const query = useQuery({
    queryKey: roomKey(code),
    queryFn: ({ signal }) => roomApi.state(code, signal),
    enabled: watching,
    staleTime: 5_000,
    // If the live connection drops, the room is still checked now and then
    refetchInterval: 15_000,
  });

  const member = query.isSuccess;

  useEffect(() => {
    if (!watching || !member) {
      return;
    }

    const source = new EventSource(`${apiBase}/rooms/${code}/events`, {
      withCredentials: true,
    });
    const refresh = () => void client.invalidateQueries({ queryKey: roomKey(code) });

    source.addEventListener("room", refresh);
    // Toasts are de-duplicated by text, so several listening screens show each notice once
    const notices = {
      kicked: "You were removed from the room",
      promoted: "You are now the host",
      expired: "Time’s up! Starting the game",
      timeout: "Time’s up! There weren’t enough players",
      dismissed: "The room was dismissed",
    };

    for (const [event, message] of Object.entries(notices)) {
      source.addEventListener(event, () => toast.info(message));
    }

    source.addEventListener("removed", () => {
      source.close();
      refresh();
    });

    return () => source.close();
  }, [code, watching, member, client]);

  return query;
}

export function setRoomState(
  client: ReturnType<typeof useQueryClient>,
  state: RoomState,
) {
  client.setQueryData(roomKey(state.room.code), state);
}
