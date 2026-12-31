import { z } from "zod";

import { api } from "@services";
import { gameStateSchema, submitResultSchema } from "@types";

const current = gameStateSchema.nullable();

export const gameApi = {
  startDaily: () => api.post("/game/daily", gameStateSchema),
  startSolo: () => api.post("/game/solo", gameStateSchema),
  current: (mode: "daily" | "solo") => api.get(`/game/current?mode=${mode}`, current),
  next: (gameId: string) => api.post(`/game/${gameId}/next`, gameStateSchema),
  submit: (gameId: string, index: number, guess: number[]) =>
    api.post(`/game/${gameId}/rounds/${index}/submit`, submitResultSchema, { guess }),
  abandon: (gameId: string) => api.post(`/game/${gameId}/abandon`, gameStateSchema),
  history: (page: number) =>
    api.get(
      `/user/me/games?page=${page}&limit=10`,
      z.object({ items: z.array(z.unknown()), total: z.number() }),
    ),
};
