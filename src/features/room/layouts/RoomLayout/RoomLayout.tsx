import { Outlet } from "react-router";
import { RoomNavbar } from "./RoomNavbar";
import { Navbar, Navigator, PageHeader } from "@components";
import { ViewTransition } from "react";

export function RoomLayout(){
    const user = {
        // fetch the user
        username: "guest",
    };

    return(
        <>
        <RoomNavbar />
        <PageHeader
            title="Room"
            subtitle={`Playing as @${user.username}`}
            align="left"
            variant="fill"
        />
        <Navbar centered>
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