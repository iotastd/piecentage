import { ViewTransition, useEffect } from "react";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { Navbar, Navigator, PageHeader } from "@components";
import { useAuth } from "@hooks";
import { roomApi } from "@features/room/api";
import { roomPath } from "@features/room/utils";

import { RoomNavbar } from "./RoomNavbar";

export function RoomLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const mine = useQuery({
    queryKey: ["rooms", "mine"],
    queryFn: roomApi.mine,
    staleTime: 0,
  });

  // Someone already in a room goes straight back to it instead of starting another
  useEffect(() => {
    // Only a fresh answer counts: a cached one may be the room that was just left
    if (mine.data && mine.isFetchedAfterMount) {
      navigate({
        to: roomPath(mine.data.code, mine.data.status === "playing" ? "play" : "lobby"),
        replace: true,
      });
    }
  }, [mine.data, mine.isFetchedAfterMount, navigate]);

  return (
    <>
      <RoomNavbar />
      <PageHeader
        title="Room"
        subtitle={`Playing as ${user.isGuest ? user.displayName : `@${user.username}`}`}
        align="left"
        variant="fill"
      />
      <Navbar
        role="tablist"
        ariaLabel="Room options"
        centered
      >
        <Navigator
          to="/room/join"
          label="Join a game"
        />
        <Navigator
          to="/room/host"
          label="Host a game"
        />
      </Navbar>
      <ViewTransition update="page-transition">
        <Outlet />
      </ViewTransition>
    </>
  );
}
