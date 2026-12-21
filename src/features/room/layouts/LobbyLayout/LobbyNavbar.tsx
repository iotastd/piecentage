import { MdArrowBack, MdGroup, MdOutlineGroup, MdOutlinePieChart, MdOutlineSettings, MdPieChart, MdSettings } from "react-icons/md";
import { useNavigate, useParams } from "react-router";
import { ConfirmDialog, Navbar, Navigator } from "@components";
import { useLeaveGuard, useRoomState } from "@features/room/hooks";
import { isRoomCode } from "@features/room/utils";

export function LobbyNavbar(){
    const { roomId = "" } = useParams();
    const navigate = useNavigate();
    const room = useRoomState(roomId, isRoomCode(roomId));
    const status = room.data?.room.status;
    const isHost = room.data?.me.isHost ?? false;
    const currentRoom = `/room/${roomId}`;

    const guard = useLeaveGuard(roomId, status === "lobby" || status === "playing");

    return(
        <Navbar ariaLabel="Room navigation">
            <Navigator
                label="Leave room"
                icons={[MdArrowBack]}
                onClick={() => navigate("/room/join")}
                lead
            />
            <Navigator
                to={currentRoom + "/lobby"}
                title="Players"
                icons={[MdOutlineGroup, MdGroup]}
            />
            <Navigator
                to={currentRoom + "/result"}
                title="Results"
                icons={[MdOutlinePieChart, MdPieChart]}
            />
            {isHost && status === "lobby" && (
                <Navigator
                    to={currentRoom + "/settings"}
                    title="Room settings"
                    icons={[MdOutlineSettings, MdSettings]}
                />
            )}
            <ConfirmDialog
                open={guard.open}
                onOpenChange={open => { if(!open){ guard.cancel(); } }}
                title="Leave this room?"
                description={status === "playing" ? "The game is still going. If you leave, you can't come back and your unanswered rounds score zero." : "You will leave the room and the others will carry on without you."}
                confirmLabel="Leave"
                cancelLabel="Stay"
                danger
                pending={guard.pending}
                onConfirm={guard.confirm}
            />
        </Navbar>
    );
}
