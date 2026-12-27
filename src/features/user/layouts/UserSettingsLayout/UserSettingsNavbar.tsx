import { MdNavigateBefore } from "react-icons/md";
import { useParams } from "react-router";

import { Navbar, Navigator } from "@components";
import { usePreviousRoute } from "@providers";

export function UserSettingsNavbar() {
  const previousRoute = usePreviousRoute();
  const { userId } = useParams();
  const pathname = `/user/${userId}/settings`;

  return (
    <Navbar role="tablist">
      <Navigator
        lead
        to={previousRoute !== "/" || `/user/${userId}` ? `/user/${userId}` : previousRoute}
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
        label="Prefrences"
      />
      <Navigator
        to={pathname + "/saftey"}
        label="Saftey"
      />
      <Navigator
        to={pathname + "/accessibility"}
        label="Accessibility"
        lead
      />
    </Navbar>
  );
}
