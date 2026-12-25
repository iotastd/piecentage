import { Outlet } from "react-router";
import { UserSettingsNavbar } from "./UserSettingsNavbar";

export function UserSettingsLayout() {
  return (
    <>
      <UserSettingsNavbar />
      <Outlet />
    </>
  );
}
