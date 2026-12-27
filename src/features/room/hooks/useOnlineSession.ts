import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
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
  const failed = room.error instanceof ApiClientError && [403, 404].includes(room.error.status);

  useEffect(() => {
    if (failed) {
      toast.error("You are not in this room");
      navigate("/", { replace: true });
    }
  }, [failed, navigate]);

  useEffect(() => {
    if (state?.room.status === "lobby") {
      navigate(roomPath(code, "lobby"), { replace: true });
    } else if (state?.room.status === "finished" || state?.room.status === "closed") {
      navigate(roomPath(code, "result"), { replace: true });
    }
  }, [state?.room.status, code, navigate]);

  const round = state?.round ?? null;
  const startsInMs = round && !round.started ? round.startsInMs - (now - room.dataUpdatedAt) : null;

  // Counts down the pause between rounds
  useEffect(() => {
    if (round?.started !== false) {
      return;
    }

    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [round?.started, round?.index]);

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
    round && !round.started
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
      : round?.started
        ? "answering"
        : state.room.status === "playing"
          ? "loading"
          : "over";
  const total = state?.room.totalRounds ?? 0;
  const pending = useRef(false);
  const expiredRef = useRef<number | null>(null);

  return {
    phase,
    mode: "online",
    question: round?.started ? { prompt: round.prompt, labels: round.labels } : null,
    index: review ? round!.index - 1 : (round?.index ?? 0),
    total,
    timer:
      round?.started && phase === "answering"
        ? { deadline: Date.parse(round.deadlineAt) - skew, limitMs: round.limitMs }
        : null,
    review,
    countdown: startsInMs === null ? null : Math.max(0, startsInMs),
    waiting: !!state?.me.answered && phase === "answering",
    submitting: submit.isPending,
    last: !!round && round.index >= total - 1,
    game: null,
    error: room.error ? messageOf(room.error) : null,
    submit: (guess) => {
      if (round?.started && !submit.isPending && !pending.current) {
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
