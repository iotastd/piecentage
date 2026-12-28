import { Switch } from "@components";
import { useAuth } from "@hooks";
import { useUpdatePreferences } from "@features/user/hooks";
import { LFFooter, SettingsFieldDivider } from "@features/user/components";
import { useParams } from "react-router";

export function UserSettingsAccessibilityPage() {
  const { userId } = useParams();
  const { user } = useAuth();
  const update = useUpdatePreferences();

  return (
    <main
      id="page-user-settings-accesibility"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Vision" />
      <div className="container">
        <Switch
          label="Color blind mode (coming soon)"
          size="medium"
          checked={false}
          disabled
        />
      </div>
      <SettingsFieldDivider
        label="Animations"
        margin="top"
      />
      <div className="container">
        <Switch
          label="Reduce motion"
          size="medium"
          checked={user.preferences.motion === "reduce"}
          disabled={update.isPending}
          onCheckedChange={(on) => update.mutate({ motion: on ? "reduce" : "system" })}
        />
      </div>
      <LFFooter
        options={[
          {
            path: `/user/${userId}/prefrences`,
            label: "Haptics",
          },
          {
            path: `/user/${userId}/prefrences`,
            label: "Dark mode",
          },
        ]}
      />
    </main>
  );
}
