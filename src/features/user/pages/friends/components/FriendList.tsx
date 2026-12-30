import { AsyncList, Button } from "@components";
import { useFriends, useSocialAction } from "@features/user/hooks";
import { PlayerRow } from "./PlayerRow";
import { MdAdd, MdDelete, MdGroups } from "react-icons/md";

interface FriendsListProps {
  objective?: "view" | "invite";
}
export function FriendsList({ objective = "view" }: FriendsListProps) {
  const friends = useFriends();
  const action = useSocialAction();

  return (
    <AsyncList
      query={{ ...friends, data: friends.data?.friends }}
      empty="You don't got no friends.."
      EmptyStateIconComponent={MdGroups}
      render={(player) => (
        <PlayerRow
          search={{ from: "friends" }}
          key={player.id}
          player={player}
        >
          <Button
            icon={objective === "view" ? MdDelete : MdAdd}
            variant={objective === "view" ? "danger-reduced" : "accent"}
            disabled={action.isPending}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();

              return objective === "view"
                ? action.mutate({ action: "remove", userId: player.id })
                : 0;
            }}
          />
        </PlayerRow>
      )}
    />
  );
}
