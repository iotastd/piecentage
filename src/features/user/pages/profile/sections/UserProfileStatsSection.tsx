import { PageHeader } from "@components";
import styles from "./sections.module.css"

export function UserProfileStatsSection(){
    return(
        <section id="section-user-profile-stats" className={styles.stats}>
            <PageHeader
                title="Stats"
                subtitle="2026/10"
                align="left"
                variant="fill"
                className={styles.statsHeader}
            />
            
        </section>
    );
}