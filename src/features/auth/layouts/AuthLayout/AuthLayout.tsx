import { ViewTransition } from "react";
import { Outlet } from "react-router";

export function AuthLayout(){
    return(
        <>
        <ViewTransition update="page-transition">
            <Outlet />
        </ViewTransition>
        </>
    );
}