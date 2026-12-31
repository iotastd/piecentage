import { MdGroup, MdNavigateNext, MdPublic, MdTimer } from "react-icons/md";
import { Link } from "@tanstack/react-router";
import type { IconType } from "react-icons";

import { AvatarStack } from "@components";
import { cx } from "@utils";

import type { RoomCardProps } from "./RoomCard.types";

import styles from "./RoomCard.module.css";

const ListItem = ({
  IconComponent,
  label,
}: {
  IconComponent: IconType;
  label: string;
}) => (
  <li className={styles.item}>
    <IconComponent className={styles.icon} />
    <p className={styles.label}>{label}</p>
  </li>
);
export function RoomCard({ room, joining, onJoin }: RoomCardProps) {
  const { host, settings, playerCount, code, players } = room;

  return (
    <article
      className={cx(styles.card, joining ? styles.disabled : "")}
      onClick={(e) => {
        e.stopPropagation();
        if (!joining) onJoin(room.code);
      }}
      tabIndex={0}
    >
      <header className={styles.host}>
        <p className={styles.label}>By</p>
        <Link
          to={`/user/${host.username}`}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {host.displayName}
        </Link>
      </header>
      <code className={styles.code}>{code}</code>
      <AvatarStack
        placeholders="show"
        users={players.map((plr) => ({
          id: plr.id,
          avatarColor: plr.avatarColor,
          avatarIcon: plr.avatarIcon,
          name: plr.displayName,
        }))}
        max={settings.maxPlayers}
        className={styles.stack}
      />
      <MdNavigateNext className={styles.icon} />
      <ul className={styles.tags}>
        <ListItem
          IconComponent={MdGroup}
          label={`${playerCount}/${settings.maxPlayers}`}
        />
        <ListItem
          IconComponent={MdPublic}
          label={`${settings.rounds} rounds`}
        />
        <ListItem
          IconComponent={MdTimer}
          label={`${settings.roundSeconds}s`}
        />
      </ul>
    </article>
  );
}
