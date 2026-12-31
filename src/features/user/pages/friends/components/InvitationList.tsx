import { MdCheck, MdClose } from "react-icons/md";

import { Button } from "@components";
import { useInviteActions, useInvites } from "@features/user/hooks";

import { PlayerRow } from "./PlayerRow";

export function InvitationList() {
  const invites = useInvites();
  const { accept, decline, pending } = useInviteActions();

  return invites.data?.map((invite) => (
    <PlayerRow
      key={invite.id}
      player={invite.from}
      note="invited you to their room"
      search={{ from: "friends" }}
    >
      {(["decline", "accept"] as const).map((name) => (
        <Button
          key={name}
          variant={name === "accept" ? "accent" : "danger-reduced"}
          icon={name === "accept" ? MdCheck : MdClose}
          ariaLabel={name === "accept" ? "Accept invitation" : "Decline invitation"}
          disabled={pending}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            (name === "accept" ? accept : decline).mutate(invite.id);
          }}
        />
      ))}
    </PlayerRow>
  ));
}
