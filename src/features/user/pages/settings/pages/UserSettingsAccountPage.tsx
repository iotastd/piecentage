import {
  SettingsFieldDivider,
  LFFooter,
  SettingsInputField,
} from "@features/user/components";
import { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { MdPhone } from "react-icons/md";
import { AccountCredentialModals, DataControls } from "../sections";
import { useAuth } from "@hooks";

export function UserSettingsAccountPage() {
  const { user } = useAuth();
  const [credential, setCredential] = useState<"username" | "email" | null>(null);

  return (
    <main
      id="page-user-settings-account"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Change your credentials" />

      <SettingsInputField
        id="username"
        label="Username"
        placeholder={`@${user?.username}`}
        onClick={() => setCredential("username")}
      />

      <SettingsInputField
        id="email"
        label="Email"
        tags={
          user.emailVerified
            ? []
            : [
                {
                  label: "Not verified",
                  IconComponent: IoMdCloseCircle,
                  variant: "outlined",
                },
              ]
        }
        placeholder={user.email ?? "Add an email address"}
        onClick={() => setCredential("email")}
      />

      <SettingsInputField
        id="phone"
        label="Phone"
        tags={[
          {
            label: "Not linked",
            IconComponent: MdPhone,
          },
        ]}
      />

      <SettingsFieldDivider
        label="My data"
        margin="top"
      />

      <DataControls user={user} />

      <LFFooter
        options={[
          {
            path: `/user/${user.id}/edit`,
            label: "Change avatar or display name",
          },
          {
            path: `/user/${user.id}/settings/security`,
            label: "Change password",
          },
        ]}
      />

      <AccountCredentialModals
        user={user}
        credential={credential}
        onClose={() => setCredential(null)}
      />
    </main>
  );
}
