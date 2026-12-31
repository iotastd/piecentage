import { Switch } from "@components";
import { useAuth } from "@hooks";
import { useUpdatePreferences } from "@features/user/hooks";
import { SettingsFieldDivider } from "@features/user/components";

export function UserSettingsPrivacyPage() {
  const { user } = useAuth();
  const update = useUpdatePreferences();

  return (
    <main
      id="page-user-settings-privacy"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="What to show in your profile" />
      <div className="container">
        <Switch
          label="Show my stats"
          size="medium"
          checked={user.preferences.publicStats}
          disabled={update.isPending}
          onCheckedChange={(publicStats) => update.mutate({ publicStats })}
        />
      </div>
      <SettingsFieldDivider
        label="Friends & Online"
        margin="top"
      />
      <div className="container">
        <Switch
          label="Receive friend requests"
          size="medium"
          checked={user.preferences.friendRequests}
          disabled={update.isPending}
          onCheckedChange={(friendRequests) => update.mutate({ friendRequests })}
        />
        <Switch
          label="Allow invitations"
          size="medium"
          checked={user.preferences.allowInvites}
          disabled={update.isPending}
          onCheckedChange={(allowInvites) => update.mutate({ allowInvites })}
        />
      </div>
    </main>
  );
}
