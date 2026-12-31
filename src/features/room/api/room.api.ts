import { z } from "zod";

import { api } from "@services";
import {
  myRoomSchema,
  roomPageSchema,
  roomInviteSchema,
  roomResultSchema,
  roomStateSchema,
} from "@types";

export interface RoomSettingsInput {
  maxPlayers?: number;
  rounds?: number;
  roundSeconds?: number;
  visibility?: "public" | "private";
}

const empty = z.object({});

export const roomApi = {
  create: (input: RoomSettingsInput) => api.post("/rooms", roomStateSchema, input),
  mine: () => api.get("/rooms/mine", myRoomSchema),
  list: (cursor: string | null, limit = 8) =>
    api.get(
      `/rooms?limit=${limit}${cursor ? `&cursor=${cursor}` : ""}`,
      roomPageSchema,
    ),
  state: (code: string, signal?: AbortSignal) =>
    api.get(`/rooms/${code}`, roomStateSchema, signal),
  join: (code: string) => api.post(`/rooms/${code}/join`, roomStateSchema),
  leave: (code: string) => api.post(`/rooms/${code}/leave`, empty),
  settings: (code: string, input: RoomSettingsInput) =>
    api.patch(`/rooms/${code}/settings`, roomStateSchema, input),
  start: (code: string) => api.post(`/rooms/${code}/start`, roomStateSchema),
  kick: (code: string, userId: string) =>
    api.delete(`/rooms/${code}/players/${userId}`, roomStateSchema),
  transferHost: (code: string, userId: string) =>
    api.post(`/rooms/${code}/players/${userId}/host`, roomStateSchema),
  ready: (code: string, index: number) =>
    api.post(`/rooms/${code}/rounds/${index}/ready`, roomStateSchema),
  submit: (code: string, index: number, guess: number[]) =>
    api.post(`/rooms/${code}/rounds/${index}/submit`, roomStateSchema, { guess }),
  invites: () => api.get("/rooms/invites", z.array(roomInviteSchema)),
  invite: (code: string, userId: string) =>
    api.post(`/rooms/${code}/invites/${userId}`, empty),
  acceptInvite: (id: string) =>
    api.post(`/rooms/invites/${id}/accept`, roomStateSchema),
  declineInvite: (id: string) => api.delete(`/rooms/invites/${id}`, empty),
  result: (code: string) => api.get(`/rooms/${code}/result`, roomResultSchema),
};
