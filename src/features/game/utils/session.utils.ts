import type { GameState, RoundResult } from "@types";

import type { Game, GameMode, Review, Round } from "../types";

export function toRound(result: RoundResult): Round {
  const labels = result.answer.map((item) => item.label);

  return {
    question: {
      prompt: result.prompt,
      labels,
      answer: result.answer.map((item) => item.weight),
    },
    // A round nobody answered has no guess; it is drawn as an empty pie
    guess: result.guess.length ? result.guess : labels.map(() => 0),
    score: result.score,
    author: result.author,
  };
}

export function toReview(
  result: Pick<RoundResult, "prompt" | "guess" | "answer" | "score">,
): Review {
  const round = toRound({
    ...result,
    author: null,
    index: 0,
    status: "submitted",
    timeMs: 0,
  });

  return {
    prompt: result.prompt,
    labels: round.question.labels,
    guess: round.guess,
    answer: round.question.answer,
    score: result.score,
  };
}

export function toGame(mode: GameMode, state: GameState): Game {
  return {
    mode,
    history: state.results.map(toRound),
    score: state.game.totalScore,
    previousBest: state.game.previousBest,
  };
}

// Milliseconds the server's clock is ahead of this device's, so countdowns match what the server enforces
export function clockSkew(serverTime: string, receivedAt: number) {
  return Date.parse(serverTime) - receivedAt;
}
