import { useLocation } from "react-router";
import type { GameMode } from "../types/game.types";

export function useGameMode(): GameMode{
    const { pathname } = useLocation();
    return pathname.startsWith("/solo") ? "solo" : "daily";
}
