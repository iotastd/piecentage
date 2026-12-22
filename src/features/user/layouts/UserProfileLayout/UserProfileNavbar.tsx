import { MdNavigateBefore, MdWarning } from "react-icons/md";
import { Navbar, Navigator } from "@components";
import { useMatch } from "react-router";

export function UserProfileNavbar(){
    const match = useMatch("/user/:userId/edit");
    return(
        <Navbar>
            <Navigator
                to="/"
                label="Back"
                title="Homepage"
                icons={[MdNavigateBefore]}
                lead
            />
            {match && (
                <>
                <Navigator
                    lead
                    label="This page is under construction!"
                />
                <Navigator
                    icons={[MdWarning]}
                    title="Expect bugs and improper UI"
                />
                </>
            )}
        </Navbar>
    );
}