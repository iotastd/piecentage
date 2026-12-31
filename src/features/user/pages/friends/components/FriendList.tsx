import { useState } from "react";
import { MdAdd, MdCheck, MdDelete, MdGroups } from "react-icons/md";

import { AsyncList, Button } from "@components";
import { useFriends, useSendInvite, useSocialAction } from "@features/user/hooks";

import { PlayerRow } from "./PlayerRow";
import { SettingsFieldDivider } from "@features/user/components";

import styles from "./social.module.css";

interface FriendsListProps {
  objective?: "view" | "invite";
  code?: string;
  showField?: boolean;
}
export function FriendsList({
  objective = "view",
  code = "",
  showField,
}: FriendsListProps) {
  const friends = useFriends();
  const action = useSocialAction();
  const invite = useSendInvite(code);
  const [invited, setInvited] = useState<string[]>([]);

  return (
    <section className={styles.friendList}>
      {showField && <SettingsFieldDivider label="My friends" />}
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
              icon={
                objective === "view"
                  ? MdDelete
                  : invited.includes(player.id)
                    ? MdCheck
                    : MdAdd
              }
              variant={objective === "view" ? "danger-reduced" : "accent"}
              ariaLabel={
                objective === "view"
                  ? `Remove ${player.displayName}`
                  : `Invite ${player.displayName}`
              }
              disabled={
                action.isPending || invite.isPending || invited.includes(player.id)
              }
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                if (objective === "view") {
                  action.mutate({ action: "remove", userId: player.id });
                } else {
                  invite.mutate(player.id, {
                    onSuccess: () => setInvited((current) => [...current, player.id]),
                  });
                }
              }}
            />
          </PlayerRow>
        )}
      />
    </section>
  );
}
