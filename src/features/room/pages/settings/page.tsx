import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { Button } from "@components";
import { RoomOptions } from "@features/room/components/RoomOptions";
import type { RoomOptionValues } from "@features/room/components/RoomOptions";
import { useRoomSettings, useRoomState } from "@features/room/hooks";
import { roomPath } from "@features/room/utils";

export function RoomLobbySettingsPage(){
    const { roomId = "" } = useParams();
    const navigate = useNavigate();
    const room = useRoomState(roomId);
    const save = useRoomSettings(roomId);
    const [draft, setDraft] = useState<RoomOptionValues | null>(null);
    const state = room.data;

    // Only the host can change settings, and only while the room is waiting
    const allowed = !!state && state.me.isHost && state.room.status === "lobby";

    useEffect(() => {
        if(state && !allowed){
            navigate(roomPath(roomId, "lobby"), { replace: true });
        }
    }, [state, allowed, roomId, navigate]);

    if(!state || !allowed){
        return <main id="page-room-lobby-settings" className="page" aria-busy="true" />;
    }

    const value = draft ?? { ...state.room.settings, visibility: state.room.visibility };

    return(
        <main id="page-room-lobby-settings" className="page" >
            <RoomOptions value={value} onChange={setDraft} disabled={save.isPending} />
            <Button
                label="Save"
                variant="primary"
                disabled={save.isPending || draft === null}
                onClick={() => save.mutate(value, { onSuccess: () => navigate(roomPath(roomId, "lobby")) })}
            />
        </main>
    );
}
