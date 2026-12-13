import { Outlet } from "react-router";
import { AuthProvider } from "./AuthProvider";

export function AppProvider(){
    return(
        <AuthProvider>
            <Outlet />
        </AuthProvider>
    );
}