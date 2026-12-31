import { ViewTransition } from "react";
import { Outlet, useLocation } from "@tanstack/react-router";

import { Navbar, Navigator, PageHeader } from "@components";

export function ModeratorLayout() {
  const { pathname } = useLocation();
  const users = pathname.endsWith("/users");

  return (
    <>
      <PageHeader
        title="Moderation"
        subtitle={users ? "Review reported users" : "Review suggested puzzles"}
        align="left"
        variant="fill"
      />
      <Navbar
        role="tablist"
        ariaLabel="Moderation sections"
        centered
      >
        <Navigator
          to="/moderation"
          label="Puzzles"
        />
        <Navigator
          to="/moderation/users"
          label="Users"
        />
      </Navbar>
      <ViewTransition update="page-transition">
        <Outlet />
      </ViewTransition>
    </>
  );
}
