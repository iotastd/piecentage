import { useEffect } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FaCrown } from "react-icons/fa";

import { Card, UserAvatar } from "@components";
import { MiniPie, Legend } from "@features/game/components";
import { tierFor } from "@features/game/utils";
import { roomApi } from "@features/room/api";
import { useRoomState } from "@features/room/hooks";
import { isRoomCode, normalizeCode, roomPath } from "@features/room/utils";
import { cx } from "@utils";
import { avatarProps } from "@types";

import styles from "./results.module.css";

export function RoomLobbyResultPage() {
  const { roomId = "" } = useParams({ strict: false });
  const code = normalizeCode(roomId);
  const room = useRoomState(code, isRoomCode(code));
  const meId = room.data?.me.userId;
  const playing = room.data?.room.status === "playing";
  const navigate = useNavigate();

  // Stored apart from the room, so it can be read even after the room is gone
  const result = useQuery({
    queryKey: ["match", code, room.data?.lastMatch?.id ?? null],
    queryFn: () => roomApi.result(code),
    enabled: isRoomCode(code),
    staleTime: Infinity,
    retry: false,
  });

  // The next match started: back into it
  useEffect(() => {
    if (playing) {
      navigate({ to: roomPath(code, "play"), replace: true });
    }
  }, [playing, code, navigate]);

  if (!result.data) {
    return (
      <main
        id="page-room-lobby-result"
        className="page"
        aria-busy={result.isFetching}
      >
        <p className="text-summary">
          {playing ? "The match is still going.." : "Match hasn't started yet.."}
        </p>
      </main>
    );
  }

  const { ranking, rounds, winnerId, endedEarly } = result.data;
  const names = new Map(
    ranking.map((entry) => [entry.player.id, entry.player.displayName]),
  );

  return (
    <main
      id="page-room-lobby-result"
      className="page"
    >
      <section
        className={styles.scroll}
        aria-label="Results"
      >
        {endedEarly && (
          <p
            className="text-summary"
            role="status"
          >
            The game ended early because there weren’t enough players left.
          </p>
        )}
        <Card
          title="Ranking"
          className={cx(styles.card, styles.container)}
        >
          <ol className={styles.ranking}>
            {ranking.map((entry) => (
              <li
                key={entry.player.id}
                className={styles.row}
              >
                {entry.player.id === winnerId ? (
                  <span className={cx(styles.badge)}>
                    <FaCrown className={styles.icon} />
                  </span>
                ) : (
                  <span
                    className={styles.rank}
                    aria-label={`Place ${entry.rank}`}
                  >
                    #{entry.rank}
                  </span>
                )}
                <UserAvatar
                  className={styles.avatar}
                  {...avatarProps(entry.player)}
                  name={entry.player.displayName}
                />
                <span className={styles.name}>
                  {entry.player.displayName}
                  {entry.player.id === meId ? (
                    <span className={styles.badge}>you</span>
                  ) : (
                    ""
                  )}
                </span>
                <span className={styles.score}>
                  <strong>{entry.totalScore}</strong>
                  <small>
                    {
                      tierFor(
                        Math.round(entry.totalScore / Math.max(1, entry.scores.length)),
                      ).label
                    }
                  </small>
                </span>
              </li>
            ))}
          </ol>
        </Card>
        {rounds.map((round) => (
          <Card
            key={round.index}
            caption={`#${round.index + 1}${round.author ? ` · suggested by @${round.author}` : ""}`}
            title={round.prompt}
            className={styles.card}
          >
            <div className={styles.pies}>
              <MiniPie
                values={round.answer.map((item) => item.weight)}
                label="Answer"
                caption="Answer"
              />
              {round.entries.map((entry) => (
                <MiniPie
                  key={entry.userId}
                  values={entry.guess.length ? entry.guess : round.answer.map(() => 0)}
                  label={`${names.get(entry.userId) ?? "Player"}, ${entry.score} points`}
                  caption={`${names.get(entry.userId) ?? "Player"} · ${entry.score}`}
                />
              ))}
            </div>
            <Legend labels={round.answer.map((item) => item.label)} />
          </Card>
        ))}
      </section>
    </main>
  );
}
