import { SettingsFieldDivider, LFFooter, SettingsInputField } from "@features/user/components";
import { IoMdCloseCircle } from "react-icons/io";
import { MdDelete, MdDownload, MdPhone } from "react-icons/md";
import { useParams } from "react-router";

export function UserSettingsAccountPage() {
  const { userId } = useParams();

  return (
    <main
      id="page-user-settings-account"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Change your credentials" />
      <SettingsInputField
        id="username"
        variant="navigator"
        label="Username"
        placeholder="@impact"
      />
      <SettingsInputField
        id="email"
        variant="navigator"
        label="Email"
        tags={[
          {
            label: "Not verified",
            IconComponent: IoMdCloseCircle,
            variant: "outlined",
          },
        ]}
        placeholder="asmingtm.me@gmail.com"
      />
      <SettingsInputField
        id="phone"
        variant="navigator"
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
      <SettingsInputField
        label="Download my data"
        IconComponent={MdDownload}
      />
      <SettingsInputField
        variant="danger"
        label="Delete my account"
        IconComponent={MdDelete}
      />
      <LFFooter
        options={[
          {
            path: `/user/${userId}/edit`,
            label: "Change avatar or display name",
          },
          {
            path: `/user/${userId}/settings/security`,
            label: "Change password",
          },
        ]}
      />
    </main>
  );
}
