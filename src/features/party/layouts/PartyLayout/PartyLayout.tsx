import { Outlet } from "react-router";
import { PartyNavbar } from "./PartyNavbar";

export function PartyLayout(){
    return(
        <>
        <PartyNavbar />
        <Outlet />
        </>
    );
}