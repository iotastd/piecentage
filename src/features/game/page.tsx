import { useEffect } from "react";
import type { MouseEvent } from "react";
import { useRouteName } from "@hooks";
import { Results } from "./components/Results/Results";
import { RoundView } from "./components/RoundView/RoundView";
import { useGameStore } from "./stores/game.store";
import type { GameMode } from "./types/game.types";

interface GamePageProps{
    mode: GameMode;
}

export function GamePage({ mode }: GamePageProps){
    const routeName = useRouteName();
    const game = useGameStore(state => state.games[mode]);
    const lockMode = useGameStore(state => state.lockMode);
    const open = useGameStore(state => state.open);
    const setLockMode = useGameStore(state => state.setLockMode);

    useEffect(() => {
        document.title = "Piecentage - " + routeName;
    }, [routeName]);

    useEffect(() => {
        open(mode);
    }, [mode, open]);

    useEffect(() => {
        if(!lockMode){
            return;
        }

        const onKeyDown = (e: KeyboardEvent) => {
            if(e.key === "Escape"){
                setLockMode(false);
                document.getElementById("button-lock")?.focus();
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [lockMode, setLockMode]);

    // A tap anywhere except a slice (or the lock button) leaves lock view
    function leaveLockMode(e: MouseEvent){
        if(lockMode && !(e.target as Element).closest("[data-lock]")){
            setLockMode(false);
        }
    }

    return(
        <main id="page-game" className="page" onClick={leaveLockMode}>
            {game.over ? (
                <Results mode={mode} game={game} />
            ) : (
                <RoundView key={game.round} mode={mode} />
            )}
        </main>
    );
}
