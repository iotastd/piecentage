import { NumberStepper, Switch } from "@components";
import { LFFooter, SettingsFieldDivider } from "@features/user/components";
import { useParams } from "react-router";

export function UserSettingsPrefrencesPage() {
  const { userId } = useParams();

  return (
    <main
      id="page-user-settings-prefrences"
      className="page page-user-settings"
    >
      <SettingsFieldDivider label="Theme" />
      <div className="container">
        <Switch
          label="Dark mode (light theme coming soon)"
          size="medium"
          checked
          disabled
        />
      </div>
      <SettingsFieldDivider
        label="Haptics"
        margin="top"
      />
      <div className="container">
        <NumberStepper
          label="Vibration intensity (coming soon)"
          disabled
          size="medium"
          defaultValue={0}
          min={0}
          max={10}
        />
      </div>
      <LFFooter
        options={[
          {
            path: `/user/${userId}/accessibility`,
            label: "Reduce motion",
          },
          {
            path: `/user/${userId}/accessibility`,
            label: "Color blind mode",
          },
        ]}
      />
    </main>
  );
}
