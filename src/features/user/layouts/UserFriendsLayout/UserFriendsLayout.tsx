import { PageHeader } from "@components";
import { Outlet } from "@tanstack/react-router";
import { UserFriendsNavbar } from "./UserFriendsNavbar";

export function UserFriendsLayout() {
  return (
    <>
      <PageHeader
        title="My friends"
        align="center"
      />
      <UserFriendsNavbar />
      <Outlet />
    </>
  );
}
