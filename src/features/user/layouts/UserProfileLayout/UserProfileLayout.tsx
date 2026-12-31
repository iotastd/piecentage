import { Outlet } from "@tanstack/react-router";
import { ViewTransition } from "react";

import { UserProfileNavbar } from "./UserProfileNavbar";

export function UserProfileLayout() {
  return (
    <>
      <UserProfileNavbar />
      <ViewTransition update="page-transition">
        <Outlet />
      </ViewTransition>
    </>
  );
}
