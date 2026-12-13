import { useEffect, useRef, useState, ViewTransition } from "react";
import {
    MdBalance,
    MdCheck,
    MdChevronLeft,
    MdOutlineLock,
    MdOutlineLockOpen
} from "react-icons/md";
import { Outlet } from "react-router";

import { Navbar, Navigator } from "@components";
import { useRouteName } from "@hooks";
import { useGameMode } from "@features/game/hooks";
import { useGameStore } from "@features/game/stores";
import type { GameMode, Round } from "@features/game/types";
import { totalScore } from "@features/game/utils";
import { BiCopy } from "react-icons/bi";

function copyFallback(text: string){
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
}

async function copyText(text: string){
    try{
        await navigator.clipboard.writeText(text);
        return true;
    }catch{
        return copyFallback(text);
    }
}

function CompareButton(){
    const showGuess = useGameStore(state => state.showGuess);
    const setShowGuess = useGameStore(state => state.setShowGuess);

    return(
        <Navigator
            id="button-compare"
            icons={[MdBalance, MdBalance]}
            active={!showGuess}
            onClick={() => setShowGuess(!showGuess)}
            title="Compare"
            variant="toggle"
        />
    )
}

function CopyResultButton({ mode, history }: { mode: GameMode; history: Round[] }){
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => () => {
        if(timerRef.current !== null){
            window.clearTimeout(timerRef.current);
        }
    }, []);

    async function handleCopy(){
        const average = totalScore(history) / (history.length || 1);
        const filled = Math.round(average / 200);
        const text = `Piecentage ${mode} ` + "●".repeat(filled) + "○".repeat(5 - filled);

        if(!(await copyText(text))){
            return;
        }

        setCopied(true);
        if(timerRef.current !== null){
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
            setCopied(false);
            timerRef.current = null;
        }, 2000);
    }

    return(
        <>
        <Navigator
            id="button-copy"
            icons={[BiCopy, MdCheck]}
            active={copied}
            ariaLabel={copied ? "Result copied" : "Copy result"}
            title={copied ? "Copied!" : "Copy result"}
            onClick={handleCopy}
        />
        <span className="sr-only" aria-live="polite">
            {copied ? "Result copied to clipboard" : ""}
        </span>
        </>
    );
}

export function GameNavbar(){
    const routeName = useRouteName();
    const mode = useGameMode();
    const game = useGameStore(state => state.games[mode]);
    const lockMode = useGameStore(state => state.lockMode);
    const setLockMode = useGameStore(state => state.setLockMode);
    return(
        <Navbar ariaLabel="Game navigation">
            <Navigator to="/" icons={[MdChevronLeft]} ariaLabel="Back to home" title="Back to home" lead />
            <Navigator label={routeName} lead />
            {(!game.done && !game.over) && (
                <Navigator
                    id="button-lock"
                    icons={[MdOutlineLockOpen, MdOutlineLock]}
                    active={lockMode}
                    pressed={lockMode}
                    ariaLabel={lockMode ? "Exit lock mode" : "Lock slices"}
                    title={lockMode ? "Exit lock mode" : "Lock slices"}
                    onClick={() => setLockMode(!lockMode)}
                    variant="toggle"
                />
            )}
            {(game.over) && (
                <CopyResultButton key={mode} mode={mode} history={game.history} />
            )}
            {(game.done && !game.over) && (
                <CompareButton key={mode} />
            )}
        </Navbar>
    );
}

export function GameLayout(){
    return(
        <>
        <GameNavbar />
        <ViewTransition update="page-transition">
            <Outlet />
        </ViewTransition>
        </>
    );
}
