import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiBase } from "@services";
import type { RoomState } from "@types";
import { roomApi } from "../api";

export const roomKey = (code: string) => ["room", code] as const;

// The room as the server sees it. A live connection says "something changed" and the room is then
// asked for again, so every detail still comes through the normal, permission-checked request.
export function useRoomState(code: string, enabled = true){
    const client = useQueryClient();

    const query = useQuery({
        queryKey: roomKey(code),
        queryFn: ({ signal }) => roomApi.state(code, signal),
        enabled,
        staleTime: 5_000,
        // If the live connection drops, the room is still checked now and then
        refetchInterval: 15_000,
    });

    const member = query.isSuccess;

    useEffect(() => {
        if(!enabled || !member){
            return;
        }

        const source = new EventSource(`${apiBase}/rooms/${code}/events`, { withCredentials: true });
        const refresh = () => void client.invalidateQueries({ queryKey: roomKey(code) });

        source.addEventListener("room", refresh);
        source.addEventListener("removed", () => {
            source.close();
            refresh();
        });

        return () => source.close();
    }, [code, enabled, member, client]);

    return query;
}

export function setRoomState(client: ReturnType<typeof useQueryClient>, state: RoomState){
    client.setQueryData(roomKey(state.room.code), state);
}
