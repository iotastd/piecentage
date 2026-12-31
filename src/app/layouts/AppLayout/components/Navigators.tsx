import { useState } from "react";
import {
  MdAccountCircle,
  MdGroup,
  MdNavigateBefore,
  MdOutlineAccountCircle,
  MdOutlineGroup,
  MdOutlineSearch,
  MdSearch,
} from "react-icons/md";
import { useLocation } from "@tanstack/react-router";

import {
  ConfirmDialog,
  Dropdown,
  DropdownContent,
  DropdownDangerItem,
  DropdownLink,
  DropdownSeparator,
  DropdownTrigger,
  Navigator,
} from "@components";
import { useAuth } from "@hooks";
import { useLogout } from "@features/auth/hooks";
import { userPath } from "@features/user/utils";

import { avatarIconFor } from "./avatarIcon";

export function BrandLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="-8 -8 528 528"
      fill="currentColor"
      className="brand-logo"
    >
      <path
        fillRule="evenodd"
        d="M170.8 0.2A381 381 0 0 1 503.7 458.3A41 41 0 0 1 423.5 441.3A299 299 0 0 0 162.3 81.8A41 41 0 0 1 170.8 0.2ZM1.2 477L102.8 154.3A18.6 18.6 0 0 1 119.7 141.3A238.1 238.1 0 0 1 334.3 503.1A18.6 18.6 0 0 1 318.4 512L26.9 512A26.9 26.9 0 0 1 1.2 477ZM149.7 248.3a36.9 36.9 0 1 0 73.8 0a36.9 36.9 0 1 0-73.8 0ZM94.2 394a36.9 36.9 0 1 0 73.8 0a36.9 36.9 0 1 0-73.8 0ZM242.4 367.1a36.9 36.9 0 1 0 73.8 0a36.9 36.9 0 1 0-73.8 0Z"
      />
    </svg>
  );
}

export function AccountPageNavigator() {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <Dropdown
      open={open}
      onOpenChange={setOpen}
    >
      <DropdownTrigger
        render={
          <Navigator
            icons={
              user.isGuest
                ? [MdOutlineAccountCircle, MdAccountCircle]
                : [avatarIconFor(user), avatarIconFor(user)]
            }
            ariaLabel="Account"
            title="Account"
            onClick={() => {}}
            active={open}
          />
        }
      />

      <DropdownContent>
        {user.isGuest || (
          <DropdownLink to={userPath(user.username)}>Profile</DropdownLink>
        )}
        <DropdownLink to="/premium">Premium</DropdownLink>
        {!user.isGuest && (
          <>
            <DropdownLink to="/suggestions">Suggestions</DropdownLink>
          </>
        )}
        {user.role === "admin" && (
          <DropdownLink to="/moderation">Moderation</DropdownLink>
        )}
        <DropdownSeparator />

        {user.isGuest ? (
          <>
            <DropdownLink to="/login">Login</DropdownLink>
            <DropdownLink to="/register">Register</DropdownLink>
          </>
        ) : (
          <DropdownDangerItem onClick={() => setAsking(true)}>
            Log out
          </DropdownDangerItem>
        )}
      </DropdownContent>

      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title="Log out?"
        description="You can sign back in any time."
        confirmLabel="Log out"
        pending={logout.isPending}
        onConfirm={() =>
          logout.mutate(undefined, { onSettled: () => setAsking(false) })
        }
      />
    </Dropdown>
  );
}

export function UserFriendsIncommingPageNavigator() {
  const { user } = useAuth();

  return (
    <Navigator
      to={userPath(user.username, "friends")}
      icons={[MdOutlineGroup, MdGroup]}
      ariaLabel="Friends"
      title="My friends"
    />
  );
}

export function LandingPageNavigator() {
  const { pathname } = useLocation();

  const MainIcon = pathname === "/" ? BrandLogo : MdNavigateBefore;

  return (
    <Navigator
      to="/"
      lead
      label="Piecentage"
      title="Go to homepage"
      icons={[MainIcon]}
    />
  );
}

export function UserSearchNavigator(){
    return(
        <Navigator
          to="/user/search"
          icons={[MdOutlineSearch, MdSearch]}
          title="Search for a user"
        />
    );
}
