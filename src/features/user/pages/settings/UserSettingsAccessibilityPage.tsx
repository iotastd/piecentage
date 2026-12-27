import { Switch } from "@components";
import { LFFooter, SettingsFieldDivider } from "@features/user/components";
import { useParams } from "react-router";

export function UserSettingsAccessibilityPage() {
  const { userId } = useParams();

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
        />
      </div>
      <LFFooter
        options={[
          {
            path: `/user/${userId}/prefrences`,
            label: "Haptics",
          },
          {
            path: `/user/${userId}/prefrences`,
            label: "Dark mode",
          },
        ]}
      />
    </main>
  );
}
