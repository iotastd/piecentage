export type GameMode = "daily" | "solo" | "online";

export interface Question {
  prompt: string;
  labels: string[];
  answer: number[];
}

export interface Round {
  question: Question;
  guess: number[];
  // The score the server gave. Without it (never the case for real games) it is worked out from the guess.
  score?: number;
  // The player who suggested the question
  author?: string | null;
}

// What the result screens need to know about a finished game
export interface Game {
  mode: GameMode;
  history: Round[];
  // The whole game on the 0 to 1000 scale, as scored by the server
  score: number;
  previousBest: number;
}

// A round that is over, as shown while looking at the answer
export interface Review {
  prompt: string;
  labels: string[];
  guess: number[];
  answer: number[];
  score: number;
}

export type SessionPhase = "loading" | "answering" | "reviewing" | "over";

// Everything the round screen needs, whichever mode feeds it (daily, solo or an online room)
export interface RoundSession {
  phase: SessionPhase;
  mode: GameMode;
  question: { prompt: string; labels: string[] } | null;
  index: number;
  total: number;
  // Deadline on this device's clock, already corrected for the difference to the server's clock
  timer: { deadline: number; limitMs: number } | null;
  review: Review | null;
  // Online only: time until the next round begins
  countdown: number | null;
  // Online only: you answered and others are still playing
  waiting: boolean;
  // Time ran out on this round: nothing can be changed any more
  expired: boolean;
  submitting: boolean;
  last: boolean;
  game: Game | null;
  error: string | null;
  retry: () => void;
  submit: (guess: number[]) => void;
  next: () => void;
  expire: () => void;
}
