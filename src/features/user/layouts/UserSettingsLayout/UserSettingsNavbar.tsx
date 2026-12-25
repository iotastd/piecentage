import { Navbar, Navigator } from "@components";
import { usePreviousRoute } from "@providers";
import { MdNavigateBefore } from "react-icons/md";
import { useLocation } from "react-router";

export function UserSettingsNavbar() {
  const previousRoute = usePreviousRoute();
  const { pathname } = useLocation();

  return (
    <Navbar>
      <Navigator
        lead
        to={previousRoute ?? "/"}
        icons={[MdNavigateBefore]}
        title="Save and exit"
        forceInactive
      />
      <Navigator to={pathname} label="Account" />
      <Navigator to={pathname + "/privacy"} label="Privacy" />
      <Navigator to={pathname + "/security"} label="Security" />
      <Navigator to={pathname + "/prefrences"} label="Prefrences" />
      <Navigator to={pathname + "/saftey"} label="Saftey" />
      <Navigator to={pathname + "/accessibility"} label="Accessibility" />
    </Navbar>
  );
}
