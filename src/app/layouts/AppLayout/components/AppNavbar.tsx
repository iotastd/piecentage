import { useLocation } from "@tanstack/react-router";

import { Navbar } from "@components";
import { useAuth } from "@hooks";

import {
  AccountPageNavigator,
  LandingPageNavigator,
  UserFriendsIncommingPageNavigator,
  UserSearchNavigator,
} from "./Navigators";

export function AppNavbar() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const friendsPath = `/user/${user.username}/friends`;
  const friendsPages = [
    friendsPath,
    `${friendsPath}/incomming`,
    `${friendsPath}/outgoing`,
    "/user/search",
  ];

  return (
    <Navbar ariaLabel="Main navigation">
      <LandingPageNavigator />
      {!user.isGuest && !friendsPages.includes(pathname) && (
        <UserFriendsIncommingPageNavigator />
      )}
      {!user.isGuest && friendsPages.includes(pathname) && <UserSearchNavigator />}
      <AccountPageNavigator />
    </Navbar>
  );
}
