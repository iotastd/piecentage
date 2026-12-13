import { Navbar, Navigator } from "@components";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdAccountCircle, MdNotifications, MdOutlineAccountCircle } from "react-icons/md";
import { Outlet } from "react-router";
import { ViewTransition } from "react";

export function AppNavbar(){
    return(
        <Navbar ariaLabel="Main navigation">
            <Navigator to="/" label="Piecentage" title="Piecentage home" lead />
            <Navigator to="/inbox" icons={[IoMdNotificationsOutline, MdNotifications]} ariaLabel="Inbox" title="Inbox" />
            <Navigator to="/user/guest" icons={[MdOutlineAccountCircle, MdAccountCircle]} ariaLabel="Account" title="Account" />
        </Navbar>
    );
}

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
