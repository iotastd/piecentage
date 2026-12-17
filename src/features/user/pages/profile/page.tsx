import { PageHeader } from "@components";
import { useParams } from "react-router";

export function UserProfilePage(){
    const { username } = useParams();

    return(
        <main id="page-user-profile" className="page" >
            <PageHeader
                align="left"
                title="Guest Account"
                subtitle={username}
            />
        </main>
    );
}