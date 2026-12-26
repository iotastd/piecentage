import { Switch } from "@components";
import { SettingsFieldDivider } from "@features/user/components";

export function UserSettingsPrivacyPage() {
  return (
    <main
      id="page-user-settings-privacy"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="What to show in your profile" />
      <div className="container">
        <Switch
          label="Current streak"
          size="medium"
          checked
        />
        <Switch
          label="Highest streak"
          size="medium"
          checked
        />
        <Switch
          label="Highest daily"
          size="medium"
          checked
        />
        <Switch
          label="Highest solo"
          size="medium"
          checked
        />
        <Switch
          label="Total games played"
          size="medium"
          checked
        />
      </div>
      <SettingsFieldDivider
        label="Friends & Online"
        margin="top"
      />
      <div className="container">
        <Switch
          label="Recieve friend requests"
          size="medium"
          checked
        />
      </div>
    </main>
  );
}
