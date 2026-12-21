import { Outlet } from "react-router";
import { LobbyNavbar } from "./LobbyNavbar";
import { ViewTransition } from "react";

export function LobbyLayout(){
    return(
        <>
        <LobbyNavbar />
        <ViewTransition update="page-transition">
            <Outlet />
        </ViewTransition>
        </>
    );
}
