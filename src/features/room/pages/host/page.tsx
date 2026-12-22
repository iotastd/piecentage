import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@components";
import { RoomOptions } from "@features/room/components/RoomOptions";
import type { RoomOptionValues } from "@features/room/components/RoomOptions";
import { useCreateRoom } from "@features/room/hooks";
import { roomPath } from "@features/room/utils";

const DEFAULTS: RoomOptionValues = { maxPlayers: 4, rounds: 5, roundSeconds: 30, visibility: "public" };

export function RoomHostPage(){
    const navigate = useNavigate();
    const create = useCreateRoom();
    const [options, setOptions] = useState(DEFAULTS);

    return(
        <main id="page-room-host" className="page">
            <section id="section-host-options" aria-label="Options">
                <h2>
                    Options
                </h2>
                <div className="body">
                    <RoomOptions value={options} onChange={setOptions} disabled={create.isPending} />
                </div>
                <div className="action">
                    <Button
                        label="Create"
                        variant="primary"
                        disabled={create.isPending}
                        onClick={() => create.mutate(options, {
                            onSuccess: state => navigate(roomPath(state.room.code, "lobby")),
                        })}
                    />
                </div>
            </section>
        </main>
    );
}
