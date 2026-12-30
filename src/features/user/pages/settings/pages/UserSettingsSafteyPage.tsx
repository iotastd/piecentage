// import { useQuery } from "@tanstack/react-query";
// import { AsyncList, Button } from "@components";
// import { socialApi } from "@features/user/api/social.api";
// import { PlayerRow } from "@features/user/pages/friends/components/PlayerRow";
// import { useSocialAction } from "@features/user/hooks";
import { SettingsInputField } from "@features/user/components";

export function UserSettingsSafteyPage() {
  // const blocked = useQuery({
  //   queryKey: ["social", "blocked"],
  //   queryFn: socialApi.blocked,
  // });
  // const reports = useQuery({
  //   queryKey: ["social", "reports"],
  //   queryFn: socialApi.myReports,
  // });
  // const action = useSocialAction();

  return (
    <main
      id="page-user-settings-saftey"
      className="page page-user-settings"
    >
      <SettingsInputField label="Blocked accounts" />
      <SettingsInputField label="Reported accounts" />

      {/* <div className="container">
        <AsyncList
          query={blocked}
          empty="You haven’t blocked anyone."
          render={(player) => (
            <PlayerRow
              key={player.id}
              player={player}
            >
              <Button
                label="Unblock"
                disabled={action.isPending}
                onClick={() => action.mutate({ action: "unblock", userId: player.id })}
              />
            </PlayerRow>
          )}
        />
      </div> */}
      {/* <div className="container">
        <AsyncList
          query={reports}
          empty="You haven’t reported anyone."
          render={(report) => (
            <p key={report.id}>
              {report.username ? `@${report.username}` : "Removed account"} ·{" "}
              {report.reason.replace("_", " ")} · <strong>{report.status}</strong>
            </p>
          )}
        />
      </div> */}
    </main>
  );
}
