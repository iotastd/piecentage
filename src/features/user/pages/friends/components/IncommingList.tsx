import { MdCheck, MdCheckCircle, MdClose } from "react-icons/md";

import { AsyncList, Button } from "@components";
import { useFriends, useSocialAction } from "@features/user/hooks";
import { PlayerRow } from "@features/user/pages/friends/components/PlayerRow";
import { useAuth } from "@hooks";

import styles from "./social.module.css";

export function IncommingList() {
  const { user } = useAuth();
  const friends = useFriends(!user.isGuest);
  const action = useSocialAction();

  return (
    <AsyncList
      query={{ ...friends, data: friends.data?.incoming }}
      empty="All caught up!"
      className={styles.incommingList}
      EmptyStateIconComponent={MdCheckCircle}
      render={(player) => (
        <PlayerRow
          search={{ from: "incomming" }}
          key={player.id}
          player={player}
        >
          {(["decline", "accept"] as const).map((name) => (
            <Button
              key={name}
              variant={name === "accept" ? "accent" : "danger-reduced"}
              icon={name === "accept" ? MdCheck : MdClose}
              ariaLabel={name === "accept" ? "Accept request" : "Decline request"}
              disabled={action.isPending}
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
