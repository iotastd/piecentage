import { Outlet } from "@tanstack/react-router";

import { PageHeader } from "@components";

import { UserFriendsNavbar } from "./UserFriendsNavbar";

export function UserFriendsLayout() {
  return (
    <>
      <PageHeader
        title="My friends"
        variant="fill"
      />
      <UserFriendsNavbar />
      <Outlet />
    </>
  );
}
