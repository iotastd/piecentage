import { useLocation } from "@tanstack/react-router";

import type { GameMode } from "../types";

export function useGameMode(): GameMode {
  const { pathname } = useLocation();

  if (pathname.startsWith("/room/")) {
    return "online";
  }

  return pathname.startsWith("/solo") ? "solo" : "daily";
}
