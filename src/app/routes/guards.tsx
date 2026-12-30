import { useState } from "react";
import { Navigate, useParams } from "@tanstack/react-router";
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

  return (
    <AccessGate need="member">
      {username === user.username ? (
        children
      ) : (
        <Navigate
          to={userPath(username)}
          replace
        />
      )}
    </AccessGate>
  );
}
