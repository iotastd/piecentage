import { useEffect, useRef, useState, ViewTransition } from "react";
import {
    MdBalance,
    MdCheck,
    MdChevronLeft,
    MdOutlineLock,
    MdOutlineLockOpen
} from "react-icons/md";
import { Outlet, useNavigate, useParams } from "react-router";

import { ConfirmDialog, Navbar, Navigator } from "@components";
import { useRouteName } from "@hooks";
import { copyText } from "@utils";
import { useLeaveGuard } from "@features/room/hooks";
import { useGameMode } from "@features/game/hooks";
import { useGameStore } from "@features/game/stores";
import type { GameMode, Round } from "@features/game/types";
import { totalScore } from "@features/game/utils";
import { BiCopy } from "react-icons/bi";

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
    const navigate = useNavigate();
    const { roomId = "" } = useParams();
    const phase = useGameStore(state => state.phase);
    const history = useGameStore(state => state.history);
    const lockMode = useGameStore(state => state.lockMode);
    const setLockMode = useGameStore(state => state.setLockMode);
    const online = mode === "online";

    // In an online game, anything that leaves the room asks first
    const guard = useLeaveGuard(roomId, online && phase !== "over");

    return(
        <Navbar ariaLabel="Game navigation">
            {online ? (
                <Navigator onClick={() => navigate("/room/join")} icons={[MdChevronLeft]} ariaLabel="Leave room" title="Leave room" lead />
            ) : (
                <Navigator to="/" icons={[MdChevronLeft]} ariaLabel="Back to home" title="Back to home" lead />
            )}
            <Navigator label={routeName} lead />
            {phase === "answering" && (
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
            {phase === "over" && !online && (
                <CopyResultButton key={mode} mode={mode} history={history} />
            )}
            {phase === "reviewing" && (
                <CompareButton key={mode} />
            )}
            <ConfirmDialog
                open={guard.open}
                onOpenChange={open => { if(!open){ guard.cancel(); } }}
                title="Leave this room?"
                description="The game is still going. If you leave, you can't come back and your unanswered rounds score zero."
                confirmLabel="Leave"
                cancelLabel="Stay"
                danger
                pending={guard.pending}
                onConfirm={guard.confirm}
            />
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
