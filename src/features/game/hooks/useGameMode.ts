import { useLocation } from "react-router";
import type { GameMode } from "../types";

export function useGameMode(): GameMode{
    const { pathname } = useLocation();
    return pathname.startsWith("/solo") ? "solo" : "daily";
}
