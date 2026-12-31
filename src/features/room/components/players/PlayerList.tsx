import { PlayerItem } from "./PlayerItem";
import type { PlayerListProps } from "./players.types";

import styles from "./players.module.css";

export function PlayerList({
  players,
  meId,
  canManage,
  onKick,
  onMakeHost,
}: PlayerListProps) {
  return (
    <ul
      id="player-list"
      className={styles.list}
      aria-label="Players"
    >
      {players.map((entry) => (
        <PlayerItem
          key={entry.player.id}
          entry={entry}
          isMe={entry.player.id === meId}
          canManage={canManage}
          onKick={onKick}
          onMakeHost={onMakeHost}
        />
      ))}
    </ul>
  );
}
