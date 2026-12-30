import { MdFlag, MdLocalFireDepartment, MdStar } from "react-icons/md";

import { PageHeader } from "@components";
import { timeAgo } from "@utils";
import type { PublicProfile } from "@types";
import { ScoreDial } from "@features/game/components";
import { StatsChip, StreakBadge } from "@features/user/components";

import styles from "./sections.module.css";

interface UserProfileStatsSectionProps {
  stats: NonNullable<PublicProfile["stats"]>;
}
export function UserProfileStatsSection({ stats }: UserProfileStatsSectionProps) {
  return (
    <section
      id="section-user-profile-stats"
      className={styles.stats}
    >
      <PageHeader
        title="Stats"
        subtitle={
          stats.lastPlayedAt
            ? `Last played ${timeAgo(stats.lastPlayedAt)}`
            : "No games yet"
        }
        align="left"
        className={styles.statsHeader}
      />
      <StreakBadge streakCount={stats.streak} />
      <div className={styles.scoreBox}>
        <ScoreDial
          size="md"
          score={stats.daily.bestScore}
          caption="Best Daily"
          numbered
        />
        <ScoreDial
          size="md"
          score={stats.solo.bestScore}
          caption={stats.solo.bestScore === 0 ? "Never played solo" : "Best Solo"}
          numbered
        />
      </div>
      <div className={styles.statsChips}>
        <StatsChip
          IconElement={MdFlag}
          label="Finished games"
          value={stats.gamesCompleted}
        />
        <StatsChip
          label="Best streak"
          IconElement={MdLocalFireDepartment}
          value={stats.bestStreak}
        />
        <StatsChip
          label="Multiplayer wins"
          IconElement={MdStar}
          value={stats.room.won}
        />
      </div>
      <div className={styles.table}>
        <table className={styles.modes}>
          <caption className="sr-only">Statistics by game mode</caption>
          <thead>
            <tr>
              <th scope="col">Mode</th>
              <th scope="col">Played</th>
              <th scope="col">Average</th>
              <th scope="col">Best</th>
            </tr>
          </thead>
          <tbody>
            {(
              [
                ["Daily", stats.daily],
                ["Solo", stats.solo],
                ["Multiplayer", stats.room],
              ] as const
            ).map(([name, mode]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{mode.played}</td>
                <td>{mode.averageScore}</td>
                <td>{mode.bestScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
