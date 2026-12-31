import { useNavigate } from "@tanstack/react-router";
import { MdRefresh, MdWifiTetheringOff } from "react-icons/md";

import { PageHeader, PageSection, Skeleton } from "@components";
import { useOnVisible } from "@hooks";
import { RoomCard } from "@features/room/components/RoomCard/RoomCard";
import { useJoinRoom, usePublicRooms } from "@features/room/hooks";
import { roomPath } from "@features/room/utils";

import styles from "./sections.module.css";

export function PublicRoomsSections() {
  const navigate = useNavigate();
  const join = useJoinRoom();
  const rooms = usePublicRooms();

  const more = useOnVisible<HTMLDivElement>(
    () => void rooms.fetchNextPage(),
    rooms.hasNextPage && !rooms.isFetchingNextPage,
  );

  const items = rooms.data?.pages.flatMap((page) => page.items) ?? [];

  function enter(target: string) {
    join.mutate(target, {
      onSuccess: (state) => navigate({ to: roomPath(state.room.code, "lobby") }),
    });
  }

  return (
    <PageSection
      id="section-public"
      title="Public rooms"
      className={styles.publicRooms}
      action={{
        icon: MdRefresh,
        title: "Refresh public rooms",
        spinning: rooms.isRefetching,
        onClick: () => void rooms.refetch(),
      }}
      variant="transparent"
    >
      {rooms.isPending ? (
        <Skeleton rows={3} />
      ) : rooms.isError ? (
        <p
          className="text-summary"
          role="alert"
        >
          Could not load rooms.
        </p>
      ) : items.length === 0 ? (
        <PageHeader
          className={styles.centerHeader}
          IconComponent={MdWifiTetheringOff}
          subtitle="No rooms available"
        />
      ) : (
        <>
          {items.map((room) => (
            <RoomCard
              key={room.code}
              room={room}
              joining={join.isPending}
              onJoin={enter}
            />
          ))}

          <div
            ref={more}
            aria-hidden="true"
          />

          {rooms.isFetchingNextPage && (
            <p
              className="text-summary"
              aria-busy="true"
            >
              Loading…
            </p>
          )}
        </>
      )}
    </PageSection>
  );
}
