import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AsyncList, Button, Card, PageHeader, toast } from "@components";
import { useTitle } from "@hooks";
import { SettingsFieldDivider } from "@features/user/components";
import { messageOf } from "@features/user/hooks";
import { socialApi, suggestionApi } from "@features/user/api";
import styles from "@features/user/pages/friends/components/social.module.css";
import { PuzzlesListSection } from "./sections/PuzzlesModerationList";

export function PuzzlesModerationPage() {
  const reports = useQuery({
    queryKey: ["moderation", "reports"],
    queryFn: socialApi.openReports,
  });
  useTitle("Piecentage - Moderation");

  return (
    <main
      id="page-moderation"
      className="page page-user-settings"
    >
      <PageHeader
        title="Moderation"
        subtitle="Review puzzles"
        align="left"
      />
      <PuzzlesListSection />
      {/* <SettingsFieldDivider label="Puzzle suggestions" /> */}
      {/* <SettingsFieldDivider label="Reports" /> */}
      {/* <AsyncList
        query={reports}
        empty="No open reports."
        render={(item) => (
          <Card
            key={item.id}
            caption={item.reason}
            title={item.username ? `@${item.username}` : item.targetType}
          >
            <p>{item.details}</p>
            <div className={styles.actions}>
              {action("Resolve", () => socialApi.closeReport(item.id, "resolved"))}
              {action("Dismiss", () => socialApi.closeReport(item.id, "dismissed"))}
            </div>
          </Card>
        )}
      /> */}
    </main>
  );
}
