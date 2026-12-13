import { Navbar, Navigator } from "@components";
import { useRouteName } from "@hooks";
import { MdChevronLeft, MdOutlineLock, MdOutlineLockOpen } from "react-icons/md";
import { Outlet } from "react-router";
import { useGameMode } from "../hooks/useGameMode";
import { useGameStore } from "../stores/game.store";

export function GameNavbar(){
    const routeName = useRouteName();
    const mode = useGameMode();
    const lockable = useGameStore(state => !state.games[mode].done && !state.games[mode].over);
    const lockMode = useGameStore(state => state.lockMode);
    const setLockMode = useGameStore(state => state.setLockMode);

    return(
        <Navbar>
            <Navigator to="/" icons={[MdChevronLeft]} lead />
            <Navigator label={routeName} lead />
            {lockable && (
                <Navigator
                    id="button-lock"
                    icons={[MdOutlineLockOpen, MdOutlineLock]}
                    active={lockMode}
                    onClick={() => setLockMode(!lockMode)}
                />
            )}
        </Navbar>
    );
}

export function GameLayout(){
    return(
        <>
        <GameNavbar />
        <Outlet />
        </>
    );
}
