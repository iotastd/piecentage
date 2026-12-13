import { Outlet } from "react-router";
import { AuthProvider } from "./AuthProvider";
import { ViewTransition } from "react";

export function AppProvider(){
    return(
        <AuthProvider>
            <ViewTransition update="page-transition">
                <Outlet />
            </ViewTransition>
        </AuthProvider>
    );
}