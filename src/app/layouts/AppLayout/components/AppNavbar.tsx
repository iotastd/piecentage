import { Navbar } from "@components";

import { AccountPageNavigator, LandingPageNavigator, InboxPageNavigator } from "./Navigators";

export function AppNavbar(){
    return(
        <Navbar ariaLabel="Main navigation">
            <LandingPageNavigator />
            <InboxPageNavigator />
            <AccountPageNavigator />
        </Navbar>
    );
}