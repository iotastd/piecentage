import { PageHeader } from "@components";
import styles from "./sections.module.css"
import { ScoreDial } from "@features/game/components";
import type { UserProfileData } from "@types";
import { StatsChip, StreakBadge } from "@features/user/components";
import { MdFlag, MdLocalFireDepartment } from "react-icons/md";

interface UserProfileStatsSectionProps{
    data: UserProfileData;
}
export function UserProfileStatsSection({ data }: UserProfileStatsSectionProps){
    const lastPlayed = String((new Date).getHours()) + "hrs";
    
    return(
        <section id="section-user-profile-stats" className={styles.stats}>
            <PageHeader
                title="Stats"
                subtitle={`Last played ${lastPlayed} ago`}
                align="left"
                className={styles.statsHeader}
            />
            <StreakBadge streakCount={data.stats?.streak || 0} />
            <div className={styles.scoreBox}>
                <ScoreDial
                    size="lg"
                    score={data.stats?.bestDailyScore || 0}
                    caption="Best Daily"
                    numbered
                />
                <ScoreDial
                    size="lg"
                    score={data.stats?.bestSoloScore || 0}
                    caption="Best Solo"
                    numbered
                />
            </div>
            <div className={styles.statsChips}>
                <StatsChip
                    IconElement={MdFlag}
                    label="Finished games"
                    value={data.stats?.gamesCompleted}
                />
                <StatsChip
                    label="Best streak"
                    IconElement={MdLocalFireDepartment}
                    value={data.stats?.bestStreak}
                />
            </div>
        </section>
    );
}