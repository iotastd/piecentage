import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "@components";
import { ApiClientError } from "@services";
import type { RoomState } from "@types";
import type { RoundSession } from "@features/game/types";
import { clockSkew, toReview } from "@features/game/utils";
import { roomApi } from "../api";
import { roomPath } from "../utils";
import { roomKey, setRoomState, useRoomState } from "./useRoomState";

const messageOf = (error: unknown) =>
  error instanceof ApiClientError ? error.message : "Could not reach the server";

// The same round screen as solo and daily, fed by a room: everyone plays the same round at the same time
export function useOnlineSession(code: string): RoundSession {
  const client = useQueryClient();
  const navigate = useNavigate();
  const room = useRoomState(code);
  const state = room.data;
  const skew = state ? clockSkew(state.serverTime, room.dataUpdatedAt) : 0;
  const [now, setNow] = useState(() => Date.now());
  const [expired, setExpired] = useState<number | null>(null);

  // Not in the room any more (removed, closed, wrong code): back to the start
  const failed =
    room.error instanceof ApiClientError && [403, 404].includes(room.error.status);

  useEffect(() => {
    if (failed) {
      toast.error("You are not in this room");
      navigate({ to: "/", replace: true });
    }
  }, [failed, navigate]);

  useEffect(() => {
    if (state?.room.status === "lobby") {
      navigate({ to: roomPath(code, "lobby"), replace: true });
    } else if (state?.room.status === "closed") {
      toast.info("This room has closed");
      navigate({ to: "/room/join", replace: true });
    } else if (state?.room.status === "finished") {
      navigate({ to: roomPath(code, "result"), replace: true });
    }
  }, [state?.room.status, code, navigate]);

  const round = state?.round ?? null;
  const roundIndex = round?.index;
  const waitingToStart = round?.started === false;
  const startsInMs =
    round && !round.started
      ? Math.max(0, round.startsInMs - Math.max(0, now - room.dataUpdatedAt))
      : null;
  // The question arrives just before the shared start, and is shown exactly at it
  const live = !!round && (round.started || (round.prompt !== "" && startsInMs === 0));

  // Tell the server this screen is ready: the round starts as soon as everyone's is
  useEffect(() => {
    if (waitingToStart && roundIndex !== undefined) {
      roomApi
        .ready(code, roundIndex)
        .then((next) => setRoomState(client, next))
        // The server starts the round anyway after a short wait
        .catch(() => undefined);
    }
  }, [waitingToStart, roundIndex, code, client]);

  // Counts down the pause between rounds
  useEffect(() => {
    if (!waitingToStart) {
      return;
    }

    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [waitingToStart, roundIndex]);

  // The countdown must not depend on a live event arriving: ask again when it ends
  const { refetch, dataUpdatedAt, errorUpdatedAt } = room;

  useEffect(() => {
    if (!round || round.started) {
      return;
    }

    const id = setTimeout(() => void refetch(), Math.max(500, round.startsInMs + 100));
    return () => clearTimeout(id);
  }, [round, refetch, dataUpdatedAt, errorUpdatedAt]);

  // When the clock runs out, keep asking until the server has closed the round
  useQuery({
    queryKey: [...roomKey(code), "chase", expired],
    queryFn: () =>
      roomApi.state(code).then((next) => {
        setRoomState(client, next);
        return next.round?.index ?? -1;
      }),
    enabled: expired !== null && state?.round?.index === expired,
    refetchInterval: 800,
  });

  const submit = useMutation({
    mutationFn: ({ index, guess }: { index: number; guess: number[] }) =>
      roomApi.submit(code, index, guess),
    onSuccess: (next) => setRoomState(client, next),
    onError: (error) => {
      toast.error(messageOf(error));
      void room.refetch();
    },
  });

  // Looking at the answer: the round that just ended, while the next one waits to begin
  const reviewed =
    round && !live
      ? (state?.results.find((result) => result.index === round.index - 1) ?? null)
      : null;
  const mine = reviewed?.entries.find((entry) => entry.userId === state?.me.userId);
  const review = reviewed
    ? toReview({
        prompt: reviewed.prompt,
        guess: mine?.guess ?? [],
        answer: reviewed.answer,
        score: mine?.score ?? 0,
      })
    : null;

  const phase: RoundSession["phase"] = !state
    ? "loading"
    : review
      ? "reviewing"
      : live
        ? "answering"
        : state.room.status === "playing"
          ? "loading"
          : "over";
  const total = state?.room.totalRounds ?? 0;
  const expiredRef = useRef<number | null>(null);

  return {
    phase,
    mode: "online",
    question: live ? { prompt: round.prompt, labels: round.labels } : null,
    index: review ? round!.index - 1 : (round?.index ?? 0),
    total,
    timer:
      live && phase === "answering"
        ? { deadline: Date.parse(round.deadlineAt) - skew, limitMs: round.limitMs }
        : null,
    review,
    countdown: startsInMs,
    expired: expired !== null && expired === round?.index,
    waiting: !!state?.me.answered && phase === "answering",
    submitting: submit.isPending,
    last: !!round && round.index >= total - 1,
    game: null,
    error: room.error ? messageOf(room.error) : null,
    retry: () => void room.refetch(),
    submit: (guess) => {
      if (live && expired !== round.index && !submit.isPending) {
        submit.mutate({ index: round.index, guess });
      }
    },
    next: () => undefined,
    expire: () => {
      if (round && phase === "answering" && expiredRef.current !== round.index) {
        expiredRef.current = round.index;
        toast.info("Time's up! Moving on");
        setExpired(round.index);
      }
    },
  };
}

export type { RoomState };
