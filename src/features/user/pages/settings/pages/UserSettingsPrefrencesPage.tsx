import { Switch } from "@components";
import { useAuth } from "@hooks";
import { LFFooter, SettingsFieldDivider } from "@features/user/components";
import { useUpdatePreferences } from "@features/user/hooks";
import { userPath } from "@features/user/utils";
import { setHapticsEnabled, vibrate } from "@utils";

export function UserSettingsPrefrencesPage() {
  const { user } = useAuth();
  const update = useUpdatePreferences();
  const accessibility = userPath(user.username, "settings/accessibility");

  return (
    <main
      id="page-user-settings-prefrences"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Theme" />
      <div className="container">
        <Switch
          label="Dark mode (light theme not available yet)"
          size="medium"
          checked
          disabled
        />
      </div>
      <SettingsFieldDivider
        label="Sound & Haptics"
        margin="top"
      />
      <div className="container">
        <Switch
          label="Sound effects"
          size="medium"
          checked={user.preferences.sound}
          disabled={update.isPending}
          onCheckedChange={(sound) => update.mutate({ sound })}
        />
        <Switch
          label="Vibration"
          size="medium"
          checked={user.preferences.haptics}
          disabled={update.isPending}
          onCheckedChange={(haptics) => {
            setHapticsEnabled(haptics);
            vibrate();
            update.mutate({ haptics });
          }}
        />
      </div>
      <LFFooter
        options={[
          { path: accessibility, label: "Reduce motion" },
          { path: accessibility, label: "Color blind mode" },
        ]}
      />
    </main>
  );
}
