import { MdAdd, MdArrowBack, MdCheck, MdLink, MdTimer } from "react-icons/md";
import { FaPlay } from "react-icons/fa";
import { useState } from "react";

import { Button, Modal, toast } from "@components";
import { copyText } from "@utils";
import { useStartRoom } from "@features/room/hooks";
import { FriendsList } from "@features/user/pages/friends/components";
import { AccessGate } from "@features/auth/components/AccessGate/AccessGate";
import { useAuth } from "@hooks";

import styles from "./sections.module.css";

export interface MeType {
  userId: string;
  isHost: boolean;
  answered: boolean;
}
interface ActionsSectionProps {
  code: string;
  me: MeType;
  enough: boolean;
}

export function ActionsSection({ code, me, enough }: ActionsSectionProps) {
  const start = useStartRoom(code);
  const [friendsModal, setFriendsModal] = useState(false);

  const copyLink = async () => {
    const done = await copyText(`${window.location.origin}/room/${code}/lobby`);
    toast[done ? "success" : "error"](
      done ? "Invite link copied" : "Could not copy the link",
    );
  };

  return (
    <section
      id="section-actions"
      className={styles.actionList}
    >
      <Button
        id="button-room-start"
        label={me.isHost ? "Start" : "Waiting for host.."}
        variant={me.isHost ? "primary" : "text"}
        icon={me.isHost ? FaPlay : MdTimer}
        iconPosition={me.isHost ? "right" : "left"}
        disabled={!me.isHost || !enough || start.isPending}
        onClick={() => start.mutate(undefined)}
        className={styles.actionBtn}
      />
      <div className="container-x center">
        <Button
          icon={MdLink}
          iconPosition="right"
          label="Copy room link"
          title="Copy invite link"
          onClick={() => void copyLink()}
          className={styles.solidBtn}
        />
        <Button
          icon={MdAdd}
          iconPosition="right"
          label="Invite friends"
          title="Invite from your friends list"
          onClick={() => void setFriendsModal(true)}
        />
      </div>
      <InvitationModal
        code={code}
        open={friendsModal}
        onOpenChange={setFriendsModal}
      />
    </section>
  );
}

interface InvitationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  code: string;
}
function InvitationModal({ open, onOpenChange, code }: InvitationModalProps) {
  const { user } = useAuth();

  return (
    <Modal
      title={user.isGuest ? "" : "Invite your friends"}
      open={open}
      onOpenChange={onOpenChange}
      footer={
        user.isGuest ? (
          <Button
            label="Go back"
            variant="solid-raised"
            icon={MdArrowBack}
            onClick={() => onOpenChange(!open)}
          />
        ) : (
          <Button
            variant="primary"
            label="Done"
            icon={MdCheck}
            iconPosition="right"
            onClick={() => onOpenChange(!open)}
          />
        )
      }
    >
      <AccessGate need="member">
        <FriendsList
          objective="invite"
          code={code}
        />
      </AccessGate>
    </Modal>
  );
}
