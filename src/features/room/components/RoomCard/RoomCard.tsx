import { AvatarStack, Button } from "@components";
import type { RoomCardProps } from "./RoomCard.types";
import styles from "./RoomCard.module.css";

export function RoomCard({ room, joining, onJoin }: RoomCardProps){
    const { host, settings, playerCount } = room;

    return(
        <article className={styles.card} aria-label={`${host.displayName}'s room`}>
            <div className={styles.info}>
                <AvatarStack
                    users={room.players.map(player => ({ id: player.id, avatarColor: player.avatarColor, name: player.displayName }))}
                    max={4}
                />
                <p className={styles.summary}>
                    <strong>{host.displayName}</strong> · {playerCount}/{settings.maxPlayers} players · {settings.rounds} rounds
                </p>
            </div>
            <Button
                label="Join"
                title={`Join ${host.displayName}'s room`}
                variant="solid-raised"
                disabled={joining}
                onClick={() => onJoin(room.code)}
            />
        </article>
    );
}
