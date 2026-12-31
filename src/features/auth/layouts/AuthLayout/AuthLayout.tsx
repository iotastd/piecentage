import { ViewTransition } from "react";
import { MdNavigateBefore } from "react-icons/md";
import { Outlet } from "@tanstack/react-router";

import { Navbar, Navigator } from "@components";

export function AuthLayout() {
  return (
    <>
      <Navbar ariaLabel="Account navigation">
        <Navigator
          to="/"
          label="Back"
          title="Homepage"
          icons={[MdNavigateBefore]}
        />
      </Navbar>
      <ViewTransition update="page-transition">
        <Outlet />
      </ViewTransition>
    </>
  );
}
