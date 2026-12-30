import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { PageHeader, toast } from "@components";
import { ApiClientError } from "@services";
import { PlayerList } from "@features/room/components/players/PlayerList";
import {
  useJoinRoom,
  useKick,
  useRoomState,
  useTransferHost,
} from "@features/room/hooks";
import { isRoomCode, normalizeCode, roomPath } from "@features/room/utils";
import { ActionsSection, WaitingSection } from "./sections";

export function RoomLobbyPage() {
  const { roomId = "" } = useParams({ strict: false });
  const code = normalizeCode(roomId);
  const valid = isRoomCode(code);
  const navigate = useNavigate();
  const room = useRoomState(code, valid);
  const join = useJoinRoom();
  const kick = useKick(code);
  const transferHost = useTransferHost(code);
  const tried = useRef(false);
  const state = room.data;
  const [counter, setCounter] = useState<number>(1000);

  useEffect(() => {
    // run timer for 90s
    const interval = setInterval(() => {
      setCounter((prev) => Math.max(0, prev - 100 / 90));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Opening a room link joins the room, as in most party games
  const notIn =
    room.error instanceof ApiClientError && room.error.code === "NOT_MEMBER";
  const missing =
    !valid || (room.error instanceof ApiClientError && room.error.status === 404);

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
        navigate({ to: "/room/join", replace: true });
      }
      return;
    }

    tried.current = true;
    join.mutate(code, { onError: () => navigate({ to: "/room/join", replace: true }) });
  }, [notIn, code, join, navigate]);

  useEffect(() => {
    if (missing) {
      toast.error("That room doesn't exist or has closed");
      navigate({ to: "/room/join", replace: true });
    }
  }, [missing, navigate]);

  useEffect(() => {
    if (state?.room.status === "playing") {
      navigate({ to: roomPath(code, "play"), replace: true });
    }
  }, [state?.room.status, code, navigate]);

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
        titleBadge={`${state.room.playerCount}/${state.room.settings.maxPlayers}`}
        titleBadgeSucess={enough}
        subtitle={`Room code is ${state.room.code}`}
        align="left"
        counter={counter}
      />
      <PlayerList
        players={players}
        meId={me.userId}
        canManage={me.isHost}
        onKick={(userId) => kick.mutate(userId)}
        onMakeHost={(userId) => transferHost.mutate(userId)}
      />
      {me.isHost && !enough && <WaitingSection />}
      <ActionsSection
        code={code}
        me={me}
        enough={enough}
      />
    </main>
  );
}
