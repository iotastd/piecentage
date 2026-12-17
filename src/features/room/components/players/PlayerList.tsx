import { PlayerItem } from "./PlayerItem";
import styles from "./players.module.css";
import type { PlayerListProps } from "./players.types";

export function PlayerList({ players }: PlayerListProps){
    return(
        <section id="player-list" className={styles.list}>{
            players.map(user => <PlayerItem key={user.id} user={user} />)
        }</section>
    );
}