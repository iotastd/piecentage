// import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@components";
import { useTitle } from "@hooks";
// import { SettingsFieldDivider } from "@features/user/components";
// import { messageOf } from "@features/user/hooks";
// import { socialApi } from "@features/user/api";
import { PuzzlesListSection } from "./sections/PuzzlesModerationList";

export function PuzzlesModerationPage() {
  // const reports = useQuery({
  //   queryKey: ["moderation", "reports"],
  //   queryFn: socialApi.openReports,
  // });
  useTitle("Piecentage - Moderation");

  return (
    <main
      id="page-moderation"
      className="page page-user-settings"
    >
      <PuzzlesModerationList />
    </main>
  );
}
