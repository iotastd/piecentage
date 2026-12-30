import { SettingsFieldDivider, SettingsInputField } from "@features/user/components";
import { LoginSessions } from "../sections";

export function UserSettingsSecurityPage() {
  return (
    <main
      id="page-user-settings-security"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Secure your account" />
      <SettingsInputField
        id="password"
        label="Change password"
      />
      <SettingsFieldDivider
        label="Login sessions"
        margin="top"
      />
      <div className="container">
        <LoginSessions />
      </div>
    </main>
  );
}
