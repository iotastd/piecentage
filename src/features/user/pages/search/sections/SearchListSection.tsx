import type { UseQueryResult } from "@tanstack/react-query";
import { MdPersonSearch } from "react-icons/md";

import { AsyncList } from "@components";

import { PlayerRow } from "../../friends/components";

import styles from "./sections.module.css";

interface SearchFieldSectionProps {
  searchQuery: UseQueryResult<
    {
      id: string;
      displayName: string;
      avatarColor: string;
      avatarIcon: string;
      isGuest: boolean;
      username: string;
    }[],
    Error
  >;
}
export function SearchListSection({ searchQuery }: SearchFieldSectionProps) {
  return (
    <section
      id="search-list"
      className={styles.list}
    >
      <AsyncList
        query={searchQuery}
        empty="No user by that username.."
        EmptyStateIconComponent={MdPersonSearch}
        render={(player) => (
          <PlayerRow
            search={{ from: "search" }}
            key={player.id}
            player={player}
          />
        )}
      />
    </section>
  );
}
