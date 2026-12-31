import { useState } from "react";

import { SettingsFieldDivider, SettingsInputField } from "@features/user/components";
import { useAuth } from "@hooks";

import { AccountCredentialModals, LoginSessions, type Credential } from "../sections";

export function UserSettingsSecurityPage() {
  const { user } = useAuth();
  const [credential, setCredential] = useState<Credential>(null);

  return (
    <main
      id="page-user-settings-security"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Secure your account" />
      <SettingsInputField
        id="password"
        label="Change password"
        onClick={() => setCredential("password")}
      />
      <SettingsFieldDivider
        label="Login sessions"
        margin="top"
      />
      <div className="container">
        <LoginSessions />
      </div>
      <AccountCredentialModals
        user={user}
        credential={credential}
        onClose={() => setCredential(null)}
      />
    </main>
  );
}
