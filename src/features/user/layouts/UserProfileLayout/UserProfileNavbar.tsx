import { MdNavigateBefore, MdWarning } from "react-icons/md";
import { Navbar, Navigator } from "@components";
import { useMatch, useParams } from "react-router";

export function UserProfileNavbar(){
    const match = useMatch("/user/:userId/edit");
    const { userId } = useParams(); 
    return(
        <Navbar>
            <Navigator
                to={match ? `/user/${userId}` : "/"}
                label="Back"
                title="Homepage"
                icons={[MdNavigateBefore, MdNavigateBefore]}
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