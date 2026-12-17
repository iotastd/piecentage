import { Button, PageHeader } from "@components";
import { PlayerList } from "@features/room/components/players/PlayerList";
import type { User } from "@features/room/components/players/players.types";
import { useState } from "react";
import { useParams } from "react-router";

export function RoomLobbyPage(){
    const { roomId } = useParams();
    const [players] = useState<User[]>([
        {
            id: "0",
            username: "guest1",
            displayName: "Guest 1"
        }
    ]);

    return(
        <main id="page-room-lobby" className="page" >
            <PageHeader title="Players" subtitle={`Room code is ${roomId}`} align="left" />
            <PlayerList players={players} />
            <Button id="button-room-start" label="Start" variant="primary" />
        </main>
    );
}