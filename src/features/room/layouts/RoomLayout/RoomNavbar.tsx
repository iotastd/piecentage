import { Navbar, Navigator } from "@components";
import { MdNavigateBefore } from "react-icons/md";

export function RoomNavbar(){
    return(
        <Navbar>
            <Navigator
                to="/"
                label="Back"
                title="Homepage"
                icons={[MdNavigateBefore]}
            />
        </Navbar>
    );
}