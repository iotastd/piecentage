import { MdNavigateBefore } from "react-icons/md";
import { Navbar, Navigator } from "@components";

export function UserProfileNavbar(){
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