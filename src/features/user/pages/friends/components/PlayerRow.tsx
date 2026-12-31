import { Link } from "@tanstack/react-router";

import { UserAvatar } from "@components";
import { avatarProps, type Player } from "@types";
import { userPath } from "@features/user/utils";

import styles from "./social.module.css";

interface PlayerRowProps {
  player: Player;
  children?: React.ReactNode;
  params?: Parameters<typeof userPath>[1];
  search?: { from?: string };
  // Extra words after the username
  note?: string;
}

export function PlayerRow({ player, children, params, search, note }: PlayerRowProps) {
  return (
    <Link
      className={styles.item}
      to={userPath(player.username, params)}
      search={search}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <UserAvatar
        className={styles.avatar}
        {...avatarProps(player)}
        name={player.displayName}
      />
      <div className={styles.name}>
        <strong className={styles.displayName}>{player.displayName}</strong>
        <small className={styles.username}>
          @{player.username}
          {note && ` · ${note}`}
        </small>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className={styles.actions}
      >
        {children}
      </div>
    </Link>
  );
}
