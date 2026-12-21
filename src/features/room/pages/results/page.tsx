import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { Card, PageHeader, UserAvatar } from "@components";
import { MiniPie, Legend } from "@features/game/components";
import { tierFor } from "@features/game/utils";
import { roomApi } from "@features/room/api";
import { useRoomState } from "@features/room/hooks";
import { isRoomCode, normalizeCode } from "@features/room/utils";
import styles from "./results.module.css";

export function RoomLobbyResultPage(){
    const { roomId = "" } = useParams();
    const code = normalizeCode(roomId);
    const room = useRoomState(code, isRoomCode(code));
    const meId = room.data?.me.userId;
    const finished = room.data?.room.status === "finished";

    const result = useQuery({
        queryKey: ["room", code, "result"],
        queryFn: () => roomApi.result(code),
        enabled: finished,
        staleTime: Infinity,
    });

    if(!finished || !result.data){
        return(
            <main id="page-room-lobby-result" className="page" aria-busy={finished}>
                <p className="text-summary">
                    {room.data?.room.status === "playing" ? "The match is still going.." : "Match hasn't started yet.."}
                </p>
            </main>
        );
    }

    const { ranking, rounds, winnerId } = result.data;
    const winner = ranking.find(entry => entry.player.id === winnerId);
    const names = new Map(ranking.map(entry => [entry.player.id, entry.player.displayName]));

    return(
        <main id="page-room-lobby-result" className="page" >
            <PageHeader
                title={winner ? (winner.player.id === meId ? "You won!" : `${winner.player.displayName} won`) : "Match finished"}
                align="left"
            />
            <section className={styles.scroll} aria-label="Results">
                <Card title="Ranking">
                    <ol className={styles.ranking}>
                        {ranking.map(entry => (
                            <li key={entry.player.id} className={styles.row}>
                                <span className={styles.rank} aria-label={`Place ${entry.rank}`}>{entry.rank}</span>
                                <UserAvatar className={styles.avatar} color={entry.player.avatarColor} name={entry.player.displayName} />
                                <span className={styles.name}>
                                    {entry.player.displayName}{entry.player.id === meId ? " (you)" : ""}
                                </span>
                                <span className={styles.score}>
                                    <strong>{entry.totalScore}</strong>
                                    <small>{tierFor(Math.round(entry.totalScore / Math.max(1, entry.scores.length))).label}</small>
                                </span>
                            </li>
                        ))}
                    </ol>
                </Card>
                {rounds.map(round => (
                    <Card key={round.index} title={round.prompt}>
                        <div className={styles.pies}>
                            <MiniPie values={round.answer.map(item => item.weight)} label="Answer" caption="Answer" />
                            {round.entries.map(entry => (
                                <MiniPie
                                    key={entry.userId}
                                    values={entry.guess.length ? entry.guess : round.answer.map(() => 0)}
                                    label={`${names.get(entry.userId) ?? "Player"}, ${entry.score} points`}
                                    caption={`${names.get(entry.userId) ?? "Player"} · ${entry.score}`}
                                />
                            ))}
                        </div>
                        <Legend labels={round.answer.map(item => item.label)} />
                    </Card>
                ))}
            </section>
        </main>
    );
}
