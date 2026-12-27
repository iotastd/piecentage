import { LoginSessions, SettingsFieldDivider, SettingsInputField } from "@features/user/components";

export function UserSettingsSecurityPage() {
  return (
    <main
      id="page-user-settings-security"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Secure your account" />
      <SettingsInputField
        id="password"
        variant="navigator"
        label="Password"
      />
      <SettingsInputField
        id="passkeys"
        variant="navigator"
        label="Passkeys"
        tags={[{ label: "New!" }]}
      />
      <SettingsFieldDivider
        label="Login sessions"
        margin="top"
      />
      <LoginSessions />
    </main>
  );
}
