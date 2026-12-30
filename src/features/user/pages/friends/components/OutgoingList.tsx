import { MdDelete, MdPersonAdd } from "react-icons/md";

import { AsyncList, Button } from "@components";
import { useFriends, useSocialAction } from "@features/user/hooks";
import { PlayerRow } from "@features/user/pages/friends/components/PlayerRow";
import { useAuth } from "@hooks";

import styles from "./social.module.css";

export function OutgoingList() {
  const { user } = useAuth();
  const friends = useFriends(!user.isGuest);
  const action = useSocialAction();

  return (
    <AsyncList
      query={{ ...friends, data: friends.data?.outgoing }}
      empty="You haven't sent any friend requests.."
      EmptyStateIconComponent={MdPersonAdd}
      className={styles.incommingList}
      render={(player) => (
        <PlayerRow
          search={{ from: "outgoing" }}
          key={player.id}
          player={player}
        >
          {(["decline"] as const).map((name) => (
            <Button
              key={name}
              variant={"danger-reduced"}
              icon={MdDelete}
              disabled={action.isPending}
              title="Cancel your friend request"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                return action.mutate({ action: name, userId: player.id });
              }}
            />
          ))}
        </PlayerRow>
      )}
    />
  );
}
