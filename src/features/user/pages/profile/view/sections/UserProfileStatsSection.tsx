import { PageHeader } from "@components";
import styles from "./sections.module.css";
import { ScoreDial } from "@features/game/components";
import type { PublicProfile } from "@types";
import { timeAgo } from "@utils";
import { StatsChip, StreakBadge } from "@features/user/components";
import { MdFlag, MdLocalFireDepartment } from "react-icons/md";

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
          stats.lastPlayedAt ? `Last played ${timeAgo(stats.lastPlayedAt)}` : "No games yet"
        }
        align="left"
        className={styles.statsHeader}
      />
      <StreakBadge streakCount={stats.streak} />
      <div className={styles.scoreBox}>
        <ScoreDial
          size="lg"
          score={stats.bestDailyScore}
          caption="Best Daily"
          numbered
        />
        <ScoreDial
          size="lg"
          score={stats.bestSoloScore}
          caption="Best Solo"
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
      </div>
    </section>
  );
}
