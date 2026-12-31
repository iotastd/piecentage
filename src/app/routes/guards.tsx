import { useState } from "react";
import { Navigate, useLocation, useParams } from "@tanstack/react-router";

import { useAuth } from "@hooks";
import { AccessGate } from "@features/auth/components/AccessGate/AccessGate";
import { userPath } from "@features/user/utils";

// Signed-in members have no use for the sign-in and sign-up forms
export function GuestOnly({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  // Judged on arrival only: signing in on this very page must be free to go where it was headed
  const [arrivedAsMember] = useState(() => !user.isGuest);

  return !arrivedAsMember ? (
    children
  ) : (
    <Navigate
      to="/"
      replace
    />
  );
}

// Your own pages: someone else's address leads to their public profile instead
export function OwnPage({ children }: { children: React.ReactNode }) {
  const { username = "" } = useParams({ strict: false });
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [nameOnArrival] = useState(user.username);
  // You renamed yourself on this very page: stay on it, under the new name
  const renamed = username === nameOnArrival && username !== user.username;
  // The address changes a moment before the route's parameter does, so compare whole segments
  const segments = pathname.split("/");
  const arrived = segments[2] === user.username;
  const target = renamed
    ? segments.map((part, index) => (index === 2 ? user.username : part)).join("/")
    : userPath(username);

  return (
    <AccessGate need="member">
      {username === user.username || (renamed && arrived) ? (
        children
      ) : (
        <Navigate
          to={target}
          replace
        />
      )}
    </AccessGate>
  );
}
