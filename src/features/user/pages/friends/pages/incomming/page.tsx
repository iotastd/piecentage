import { Button } from "@components";
import { useAuth, useTitle } from "@hooks";
import { MdArrowForward } from "react-icons/md";

import { Button } from "@components";
import { useAuth, useTitle } from "@hooks";
import { IncommingList } from "@features/user/pages/friends/components";

export function UserFriendsIncommingPage() {
  const { user } = useAuth();

  useTitle("Piecentage - Incomming friend requests");

  return (
    <main
      id="page-inbox"
      className="page"
    >
      {user.isGuest ? (
        <>
          <Button
            label="Create an account"
            title="Create an account to view inbox"
            path="/register"
            icon={MdArrowForward}
            iconPosition="right"
          />
        </>
      ) : (
        <IncommingList />
      )}
    </main>
  );
}
