import { MdArrowForward } from "react-icons/md";

import { Button } from "@components";
import { useAuth, useTitle } from "@hooks";
import { OutgoingList } from "@features/user/pages/friends/components";

export function UserFriendsOutgoingPage() {
  const { user } = useAuth();

  useTitle("Piecentage - Outgoing friend requests");

  return (
    <main
      id="page-friends-outgoing"
      className="page"
    >
      {user.isGuest ? (
        <Button
          label="Create an account"
          title="Create an account to view inbox"
          path="/register"
          icon={MdArrowForward}
          iconPosition="right"
        />
      ) : (
        <OutgoingList />
      )}
    </main>
  );
}
