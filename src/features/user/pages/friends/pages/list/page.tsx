import { useInvites } from "@features/user/hooks";
import { FriendsList, InvitationList } from "@features/user/pages/friends/components";
import { useTitle } from "@hooks";

export function UserFriendsListPage() {
  const { data } = useInvites();

  useTitle("Piecentage - Friends");

  return (
    <main
      id="page-friends"
      className="page"
    >
      {data && data.length > 0 && <InvitationList />}
      <FriendsList showField={data && data.length > 0} />
    </main>
  );
}
