import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "@components";
import { ApiClientError } from "@services";
import type { GameState } from "@types";

import { gameApi } from "../api";
import type { GameMode, Review, RoundSession } from "../types";
import { clockSkew, toGame, toReview } from "../utils";

export const gameKey = (mode: "daily" | "solo") => ["game", mode] as const;

async function load(mode: "daily" | "solo") {
  if (mode === "daily") {
    return gameApi.startDaily();
  }

  // Solo picks up the game in progress, and only starts a new one when there isn't any
  return (await gameApi.current("solo")) ?? gameApi.startSolo();
}

const messageOf = (error: unknown) =>
  error instanceof ApiClientError
    ? error.message
    : error
      ? "Could not reach the server"
      : null;

export function useGameSession(mode: "daily" | "solo"): RoundSession {
  const client = useQueryClient();
  const [review, setReview] = useState<Review | null>(null);
  const [expired, setExpired] = useState<number | null>(null);
  const notified = useRef<string | null>(null);
  const submittedRound = useRef<string | null>(null);

  const query = useQuery({
    queryKey: gameKey(mode),
    queryFn: () => load(mode),
    staleTime: Infinity,
    gcTime: 0,
    // After time runs out the server closes the round a moment later, so keep asking until it has
    refetchInterval: (current) =>
      expired !== null && current.state.data?.round?.index === expired ? 800 : false,
  });

  const state = query.data;
  const skew = state ? clockSkew(state.serverTime, query.dataUpdatedAt) : 0;
  const round = state?.round ?? null;

  const submit = useMutation({
    mutationFn: ({
      gameId,
      index,
      guess,
    }: {
      gameId: string;
      index: number;
      guess: number[];
    }) => gameApi.submit(gameId, index, guess),
    onSuccess: (data, variables) => {
      client.setQueryData<GameState>(gameKey(mode), data.state);
      setReview(toReview({ ...data.result, guess: variables.guess }));
      void client.invalidateQueries({ queryKey: ["stats"] });
    },
    // A dropped connection gets another try while the server is still accepting the round
    retry: (failures, error) => !(error instanceof ApiClientError) && failures < 2,
    onError: (error) => {
      submittedRound.current = null;
      toast.error(messageOf(error) ?? "Could not save your answer");

      // The round may have moved on while the answer was on its way
      if (error instanceof ApiClientError && [409, 410].includes(error.status)) {
        void query.refetch();
      }
    },
  });

  // The next question is asked for only once this screen is ready to show it, which starts its clock
  const next = useMutation({
    mutationFn: gameApi.next,
    onSuccess: (data) => client.setQueryData<GameState>(gameKey(mode), data),
  });
  const needsRound = !!state && state.game.status === "inProgress" && !round && !review;
  const { mutate: openRound, isIdle, isSuccess } = next;

  useEffect(() => {
    if (needsRound && state && (isIdle || isSuccess)) {
      openRound(state.game.id);
    }
  }, [needsRound, state, isIdle, isSuccess, openRound]);

  const phase = !state
    ? "loading"
    : review
      ? "reviewing"
      : round
        ? "answering"
        : state.game.status === "inProgress"
          ? "loading"
          : "over";

  return {
    phase,
    mode: mode as GameMode,
    question: round ? { prompt: round.prompt, labels: round.labels } : null,
    index: review ? (state?.results.at(-1)?.index ?? 0) : (round?.index ?? 0),
    total: state?.game.totalRounds ?? 0,
    timer:
      round && phase === "answering"
        ? { deadline: Date.parse(round.deadlineAt) - skew, limitMs: round.limitMs }
        : null,
    review,
    countdown: null,
    waiting: false,
    expired: expired !== null && expired === round?.index,
    submitting: submit.isPending,
    last:
      !!state &&
      (review
        ? state.game.status !== "inProgress"
        : (round?.index ?? 0) >= state.game.totalRounds - 1),
    game: state ? toGame(mode, state) : null,
    error: messageOf(query.error ?? next.error),
    retry: () => {
      next.reset();
      void query.refetch();
    },
    submit: (guess) => {
      const key = `${state?.game.id}:${round?.index}`;

      if (state && round && submittedRound.current !== key && !submit.isPending) {
        submittedRound.current = key;
        submit.mutate({ gameId: state.game.id, index: round.index, guess });
      }
    },
    next: () => setReview(null),
    expire: () => {
      const key = `${state?.game.id}:${round?.index}`;

      if (round && phase === "answering" && notified.current !== key) {
        notified.current = key;
        toast.info("Time's up! Submitting your guess...");
        setExpired(round.index);
      }
    },
  };
}

// Starts a brand new solo game (used by "Next game" and "Play solo")
export function useStartSolo() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: gameApi.startSolo,
    onSuccess: (state) => client.setQueryData<GameState>(gameKey("solo"), state),
    onError: (error) => toast.error(messageOf(error) ?? "Could not start a game"),
  });
}
