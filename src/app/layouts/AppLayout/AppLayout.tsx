import { Outlet } from "react-router";

import { ViewTransition } from "react";
import { AppNavbar } from "./components/AppNavbar";

export function AppLayout(){
    return(
        <>
        <AppNavbar />
        <ViewTransition update="page-transition">
            <Outlet />
        </ViewTransition>
        </>
    );
}
