import { create } from "zustand";
import type { Round, SessionPhase } from "../types";

interface GameUi{
    lockMode: boolean;
    showGuess: boolean;
    phase: SessionPhase;
    history: Round[];
    setLockMode: (on: boolean) => void;
    setShowGuess: (show: boolean) => void;
    setPhase: (phase: SessionPhase, history?: Round[]) => void;
}

// Only what the screens share between the navigation bar and the page. Games themselves live on the server.
export const useGameStore = create<GameUi>()(set => ({
    lockMode: false,
    showGuess: false,
    phase: "loading",
    history: [],
    setLockMode: lockMode => set({ lockMode }),
    setShowGuess: showGuess => set({ showGuess }),
    setPhase: (phase, history) => set(state => ({
        phase,
        history: history ?? state.history,
        lockMode: phase === "answering" ? state.lockMode : false,
        showGuess: phase === "reviewing" ? state.showGuess : false,
    })),
}));
