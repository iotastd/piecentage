
import { create } from "zustand";
import { saveStorage } from "@utils";
import type { Game, GameMode } from "../types";
import {
    createGame,
    dailyKey,
    freshRound,
    loadBest,
    saveBest,
    today,
    totalScore,
} from "../utils";

interface GameStore {
    games: Record<GameMode, Game>;
    lockMode: boolean;
    showGuess: boolean;
    setShowGuess: (show: boolean) => void;
    open: (mode: GameMode) => void;
    restart: (mode: GameMode) => void;
    setValues: (mode: GameMode, values: number[]) => void;
    toggleLock: (mode: GameMode, index: number) => void;
    setLockMode: (on: boolean) => void;
    submit: (mode: GameMode) => void;
    next: (mode: GameMode) => void;
}

export const useGameStore = create<GameStore>()((set, get) => {
    const replace = (mode: GameMode, game: Game, lockMode?: boolean) =>
        set(state => ({
            games: { ...state.games, [mode]: game },
            lockMode: lockMode ?? state.lockMode,
        }));

    return {
        games: {
            daily: createGame("daily"),
            solo: createGame("solo"),
            online: createGame("online"),
        },

        lockMode: false,
        showGuess: false,

        setShowGuess: show => set({ showGuess: show }),

        open: mode => {
            const game = get().games[mode];

            if (mode === "daily" && game.day !== today()) {
                replace(mode, createGame(mode), false);
            } else if (get().lockMode) {
                set({ lockMode: false });
            }
        },

        restart: mode => replace(mode, createGame(mode), false),

        setValues: (mode, values) => {
            const game = get().games[mode];

            if (game.done || game.over || values.length !== game.values.length) {
                return;
            }

            replace(mode, { ...game, values });
        },

        toggleLock: (mode, index) => {
            const game = get().games[mode];

            if (game.done || game.over || index < 0 || index >= game.locks.length) {
                return;
            }

            replace(mode, {
                ...game,
                locks: game.locks.map((locked, i) =>
                    i === index ? !locked : locked
                ),
            });
        },

        setLockMode: on => set({ lockMode: on }),

        submit: mode => {
            const game = get().games[mode];

            if (game.done || game.over) {
                return;
            }

            const history = [
                ...game.history,
                {
                    question: game.deck[game.round],
                    guess: [...game.values],
                },
            ];

            if (mode === "daily") {
                saveStorage(
                    dailyKey(game.day),
                    history.map(round => round.guess)
                );
            }

            replace(mode, { ...game, history, done: true }, false);
        },

        next: mode => {
            const game = get().games[mode];

            if (!game.done || game.over) {
                return;
            }

            if (game.round === game.deck.length - 1) {
                let previousBest = game.previousBest;

                if (mode === "solo") {
                    previousBest = loadBest();
                    saveBest(Math.max(previousBest, totalScore(game.history)));
                }

                replace(mode, { ...game, over: true, previousBest }, false);
                return;
            }

            const round = game.round + 1;

            replace(mode, {
                ...game,
                round,
                ...freshRound(game.deck[round]),
            }, false);
        },
    };
});
