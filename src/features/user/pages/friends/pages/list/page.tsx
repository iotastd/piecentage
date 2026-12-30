import { FriendsList } from "@features/user/pages/friends/components";
import { useTitle } from "@hooks";

export function UserFriendsListPage() {
  useTitle("Piecentage - Friends");

  return (
    <main
      id="page-friends"
      className="page"
    >
      <FriendsList />
    </main>
  );
}
