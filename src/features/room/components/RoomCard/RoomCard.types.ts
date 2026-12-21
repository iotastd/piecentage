import type { RoomListItem } from "@types";

export interface RoomCardProps{
    room: RoomListItem;
    joining: boolean;
    onJoin: (code: string) => void;
}
