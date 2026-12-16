import { Outlet } from "react-router";
import { UserProfileNavbar } from "./UserProfileNavbar";

export function UserProfileLayout(){
    return(
        <>
        <UserProfileNavbar />
        <Outlet />
        </>
    );
}