import { Switch } from "@components";
import { useAuth } from "@hooks";
import { useUpdatePreferences } from "@features/user/hooks";
import { LFFooter, SettingsFieldDivider } from "@features/user/components";
import { userPath } from "@features/user/utils";

export function UserSettingsAccessibilityPage() {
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
          label="Color blind mode"
          size="medium"
          checked={user.preferences.colorBlind}
          disabled={update.isPending}
          onCheckedChange={(colorBlind) => update.mutate({ colorBlind })}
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
            path: userPath(user.username, "settings/prefrences"),
            label: "Haptics",
          },
          {
            path: userPath(user.username, "settings/prefrences"),
            label: "Dark mode",
          },
        ]}
      />
    </main>
  );
}
