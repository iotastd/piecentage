import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { MdContentCopy } from "react-icons/md";
import { Button, PageHeader, toast } from "@components";
import { ApiClientError } from "@services";
import { copyText } from "@utils";
import { PlayerList } from "@features/room/components/players/PlayerList";
import {
  useJoinRoom,
  useKick,
  useRoomState,
  useTransferHost,
  useStartRoom,
} from "@features/room/hooks";
import { isRoomCode, normalizeCode, roomPath } from "@features/room/utils";

export function RoomLobbyPage() {
  const { roomId = "" } = useParams();
  const code = normalizeCode(roomId);
  const valid = isRoomCode(code);
  const navigate = useNavigate();
  const room = useRoomState(code, valid);
  const join = useJoinRoom();
  const start = useStartRoom(code);
  const kick = useKick(code);
  const transferHost = useTransferHost(code);
  const tried = useRef(false);
  const state = room.data;

  // Opening a room link joins the room, as in most party games
  const notIn = room.error instanceof ApiClientError && room.error.code === "NOT_MEMBER";
  const missing = !valid || (room.error instanceof ApiClientError && room.error.status === 404);

  // Only an arrival joins. Someone who was in and no longer is (left, removed) is never put back.
  const wasMember = !!state && !room.error && room.isFetchedAfterMount;

  useEffect(() => {
    if (wasMember) {
      tried.current = true;
    }
  }, [wasMember]);

  useEffect(() => {
    if (!notIn) {
      return;
    }
    if (tried.current) {
      if (!join.isPending) {
        navigate("/room/join", { replace: true });
      }
      return;
    }

    tried.current = true;
    join.mutate(code, { onError: () => navigate("/room/join", { replace: true }) });
  }, [notIn, code, join, navigate]);

  useEffect(() => {
    if (missing) {
      toast.error("That room doesn't exist or has closed");
      navigate("/room/join", { replace: true });
    }
  }, [missing, navigate]);

  useEffect(() => {
    if (state?.room.status === "playing") {
      navigate(roomPath(code, "play"), { replace: true });
    }
  }, [state?.room.status, code, navigate]);

  async function copyLink() {
    const done = await copyText(`${window.location.origin}/room/${code}/lobby`);
    toast[done ? "success" : "error"](done ? "Invite link copied" : "Could not copy the link");
  }

  if (!state) {
    return (
      <main
        id="page-room-lobby"
        className="page"
        aria-busy="true"
      >
        <p className="text-summary">Joining…</p>
      </main>
    );
  }

  const { me, players } = state;
  const enough = state.room.playerCount >= 2;

  return (
    <main
      id="page-room-lobby"
      className="page"
    >
      <PageHeader
        title="Players"
        subtitle={`Room code is ${state.room.code} · ${state.room.playerCount}/${state.room.settings.maxPlayers}`}
        align="left"
      />
      <PlayerList
        players={players}
        meId={me.userId}
        canManage={me.isHost}
        onKick={(userId) => kick.mutate(userId)}
        onMakeHost={(userId) => transferHost.mutate(userId)}
      />
      <div className="container-x center">
        <Button
          icon={MdContentCopy}
          title="Copy invite link"
          onClick={() => void copyLink()}
        />
        <Button
          id="button-room-start"
          label={me.isHost ? "Start" : "Waiting for the host"}
          variant="primary"
          disabled={!me.isHost || !enough || start.isPending}
          onClick={() => start.mutate(undefined)}
        />
      </div>
      {me.isHost && !enough && <p className="text-summary">Waiting for another player…</p>}
    </main>
  );
}
