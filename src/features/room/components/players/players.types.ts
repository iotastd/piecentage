export interface User{
    id: string;
    username: string;
    displayName: string;
} // get this from "@types"

export interface PlayerListProps{
    players: User[];
}
