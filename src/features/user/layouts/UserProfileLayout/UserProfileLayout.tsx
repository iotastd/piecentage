import { Outlet } from "react-router";
import { UserProfileNavbar } from "./UserProfileNavbar";
import { ViewTransition } from "react";

export function UserProfileLayout(){
    return(
        <>
        <UserProfileNavbar />
        <ViewTransition update="page-transition">
            <Outlet />
        </ViewTransition>
        </>
    );
}