import { useState } from "react";

import { MdMoreVert } from "react-icons/md";

import styles from "./players.module.css";

import type { RoomPlayerEntry } from "./players.types";

import {
  ConfirmDialog,
  Dropdown,
  DropdownContent,
  DropdownDangerItem,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
  UserAvatar,
} from "@components";
import { avatarProps } from "@types";
import { userPath } from "@features/user/utils";

interface PlayerItemProps {
  entry: RoomPlayerEntry;
  isMe: boolean;
  canManage: boolean;
  onMakeHost: (userId: string) => void;
  onKick: (userId: string) => void;
}

export function PlayerItem({
  entry,
  isMe,
  canManage,
  onKick,
  onMakeHost,
}: PlayerItemProps) {
  const [asking, setAsking] = useState(false);

  const { player } = entry;

  return (
    <li className={styles.item}>
      <UserAvatar
        className={styles.avatar}
        {...avatarProps(player)}
        name={player.displayName}
      />

      <h2 className={styles.header}>
        <span className={styles.label}>{player.displayName}</span>
        {isMe && <span className={styles.summary}>You</span>}
        {entry.isHost && <span className={styles.summary}>Host</span>}
      </h2>
      <span className={styles.summary}>@{player.username}</span>

      {!isMe && (
        <Dropdown>
          <DropdownTrigger
            render={
              <button
                className={styles.actionList}
                title={`Actions for ${player.displayName}`}
                aria-label={`Actions for ${player.displayName}`}
              >
                <MdMoreVert
                  className={styles.icon}
                  aria-hidden="true"
                />
              </button>
            }
          />
          <DropdownContent>
            <DropdownItem
              onClick={() =>
                window.open(
                  `${userPath(player.username)}?${new URLSearchParams({ from: "lobby" })}`,
                  "_blank",
                  "noopener",
                )
              }
            >
              View profile
            </DropdownItem>
            {canManage && (
              <>
                <DropdownSeparator />
                <DropdownItem onClick={() => onMakeHost(player.id)}>
                  Promote
                </DropdownItem>
                <DropdownDangerItem onClick={() => setAsking(true)}>
                  Kick
                </DropdownDangerItem>
              </>
            )}
          </DropdownContent>
        </Dropdown>
      )}

      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Remove ${player.displayName}?`}
        description="They will be taken out of the room and can't join it again."
        confirmLabel="Remove"
        danger
        onConfirm={() => {
          setAsking(false);
          onKick(player.id);
        }}
      />
    </li>
  );
}
