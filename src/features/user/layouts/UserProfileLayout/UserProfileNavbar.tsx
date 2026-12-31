import { MdNavigateBefore, MdOutlineSettings, MdSettings } from "react-icons/md";
import { useLocation, useParams, useSearch } from "@tanstack/react-router";

import { Navbar, Navigator } from "@components";
import { useAuth } from "@hooks";
import { userPath } from "@features/user/utils";

export function UserProfileNavbar() {
  const { pathname } = useLocation();
  const { username = "" } = useParams({ strict: false });
  const { from } = useSearch({ strict: false });
  const { user } = useAuth();
  const nested = /\/(edit|friends)\/?$/.test(pathname);
  const ownProfile = !user.isGuest && username === user.username;

  return (
    <Navbar>
      <Navigator
        to={
          from === "search"
            ? "/user/search"
            : from === "outgoing"
              ? `${userPath(user.username)}/friends/outgoing`
              : from === "incomming"
                ? `${userPath(user.username)}/friends/incomming`
                : from === "friends"
                  ? `${userPath(user.username)}/friends`
                  : nested
                    ? userPath(username)
                    : "/"
        }
        onClick={() => (from === "lobby" ? window.close() : undefined)}
        label="Back"
        title={nested ? "Profile" : "Homepage"}
        icons={[MdNavigateBefore, MdNavigateBefore]}
        lead
      />
      {ownProfile && (
        <Navigator
          to={userPath(username, "settings")}
          ariaLabel="Settings"
          icons={[MdOutlineSettings, MdSettings]}
        />
      )}
    </Navbar>
  );
}
