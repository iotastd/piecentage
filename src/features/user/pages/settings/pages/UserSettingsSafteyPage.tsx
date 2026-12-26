import { SettingsInputField } from "@features/user/components";

export function UserSettingsSafteyPage() {
  return (
    <main
      id="page-user-settings-saftey"
      className="page page-user-settings"
    >
      <SettingsInputField label="Blocked accounts" />
      <SettingsInputField label="Reported accounts" />
    </main>
  );
}
