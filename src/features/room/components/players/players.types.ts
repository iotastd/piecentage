import type { RoomState } from "@types";

export type RoomPlayerEntry = RoomState["players"][number];

export interface PlayerListProps {
  players: RoomPlayerEntry[];
  // The person looking at the list
  meId: string;
  canManage: boolean;
  onKick: (userId: string) => void;
  onMakeHost: (userId: string) => void;
}
