import { Navbar, Navigator } from "@components";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdAccountCircle, MdNotifications, MdOutlineAccountCircle } from "react-icons/md";
import { Outlet } from "react-router";

export function AppNavbar(){
    return(
        <Navbar>
            <Navigator to="/" label="Piecentage" lead />
            <Navigator to="/inbox" icons={[IoMdNotificationsOutline, MdNotifications]} />
            <Navigator to="/user" icons={[MdOutlineAccountCircle, MdAccountCircle]} />
        </Navbar>
    );
}

export function AppLayout(){
    return(
        <>
        <AppNavbar />
        <Outlet />
        </>
    );
}