import { Navbar, Navigator } from "@components";
import { useRouteName } from "@hooks";
import { MdChevronLeft, MdLock, MdLockOpen } from "react-icons/md";
import { Outlet } from "react-router";

export function GameNavbar(){
    const routeName = useRouteName();

    return(
        <Navbar>
            <Navigator to="/" icons={[MdChevronLeft]} lead />
            <Navigator label={routeName} lead />
            <Navigator icons={[MdLockOpen, MdLock]} />
        </Navbar>
    );
}

export function GameLayout(){
    return(
        <>
        <GameNavbar />
        <Outlet />
        </>
    );
}