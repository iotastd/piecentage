import { MdNavigateBefore } from "react-icons/md";
import { useParams } from "@tanstack/react-router";

import { Navbar, Navigator } from "@components";
import { userPath } from "@features/user/utils";

export function UserSettingsNavbar() {
  const { username = "" } = useParams({ strict: false });
  const pathname = userPath(username, "settings");

  return (
    <Navbar role="tablist">
      <Navigator
        lead
        to={userPath(username)}
        icons={[MdNavigateBefore]}
        title="Save and exit"
        forceInactive
      />
      <Navigator
        to={pathname}
        label="Account"
      />
      <Navigator
        to={pathname + "/privacy"}
        label="Privacy"
      />
      <Navigator
        to={pathname + "/security"}
        label="Security"
      />
      <Navigator
        to={pathname + "/prefrences"}
        label="Preferences"
      />
      <Navigator
        to={pathname + "/saftey"}
        label="Safety"
      />
      <Navigator
        to={pathname + "/accessibility"}
        label="Accessibility"
        lead
      />
    </Navbar>
  );
}
