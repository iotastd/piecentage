import { Outlet } from "@tanstack/react-router";

import { UserSettingsNavbar } from "./UserSettingsNavbar";

export function UserSettingsLayout() {
  return (
    <>
      <UserSettingsNavbar />
      <Outlet />
    </>
  );
}
