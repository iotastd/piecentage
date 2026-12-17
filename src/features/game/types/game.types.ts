export type GameMode = "daily" | "solo" | "online";

export interface Question{
    prompt: string;
    labels: string[];
    answer: number[];
}

export interface Round{
    question: Question;
    guess: number[];
}

export interface Game{
    mode: GameMode;
    day: number;
    deck: Question[];
    round: number;
    values: number[];
    locks: boolean[];
    done: boolean;
    over: boolean;
    history: Round[];
    previousBest: number;
}
