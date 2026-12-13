import type { Game, GameMode } from "../../types/game.types";

export type ResultTab = "summary" | "compare";

export interface ResultsProps{
    mode: GameMode;
    game: Game;
}

export interface ResultViewProps{
    mode: GameMode;
    game: Game;
}
