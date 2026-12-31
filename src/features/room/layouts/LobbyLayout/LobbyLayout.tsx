import { Outlet } from "@tanstack/react-router";
import { ViewTransition } from "react";

import { LobbyNavbar } from "./LobbyNavbar";

export function LobbyLayout() {
  return (
    <>
      <LobbyNavbar />
      <ViewTransition update="page-transition">
        <Outlet />
      </ViewTransition>
    </>
  );
}
