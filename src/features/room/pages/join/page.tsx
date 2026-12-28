import { useState } from "react";
import { useNavigate } from "react-router";
import { MdRefresh } from "react-icons/md";
import { PageSection, toast } from "@components";
import { useOnVisible } from "@hooks";
import { RoomCard } from "@features/room/components/RoomCard/RoomCard";
import { useJoinRoom, usePublicRooms } from "@features/room/hooks";
import { isRoomCode, normalizeCode, roomPath } from "@features/room/utils";
import { CodeField } from "@features/room/components/CodeField/CodeField";

export function RoomJoinPage() {
  const navigate = useNavigate();
  const join = useJoinRoom();
  const rooms = usePublicRooms();
  const [code, setCode] = useState("");
  const more = useOnVisible<HTMLDivElement>(
    () => void rooms.fetchNextPage(),
    rooms.hasNextPage && !rooms.isFetchingNextPage,
  );

  const items = rooms.data?.pages.flatMap((page) => page.items) ?? [];

  function enter(target: string) {
    join.mutate(target, { onSuccess: (state) => navigate(roomPath(state.room.code, "lobby")) });
  }

  // The OTP field reports completion before React state has the last digit, so it passes the value
  function submitCode(value = code) {
    if (join.isPending) {
      return;
    }
    if (!isRoomCode(value)) {
      toast.error("Your room code is invalid!");
      return;
    }

    enter(value);
  }

  return (
    <main
      id="page-room-join"
      className="page"
    >
      <PageSection
        id="section-code"
        title="Enter room code"
      >
        <CodeField
          onChange={(value) => setCode(normalizeCode(value))}
          onClick={submitCode}
          onComplete={submitCode}
        />
      </PageSection>
      <PageSection
        id="section-public"
        title="Public rooms"
        action={{
          icon: MdRefresh,
          title: "Refresh public rooms",
          spinning: rooms.isRefetching,
          onClick: () => void rooms.refetch(),
        }}
      >
        {rooms.isPending ? (
          <p
            className="text-summary"
            aria-busy="true"
          >
            Loading…
          </p>
        ) : rooms.isError ? (
          <p
            className="text-summary"
            role="alert"
          >
            Could not load rooms.
          </p>
        ) : items.length === 0 ? (
          <p className="text-summary">No rooms available..</p>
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
    </main>
  );
}
