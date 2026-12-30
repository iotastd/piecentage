import { InputCodeSection, PublicRoomsSections } from "./sections";

export function RoomJoinPage() {
  return (
    <main
      id="page-room-join"
      className="page"
    >
      <InputCodeSection />
      <PublicRoomsSections />
    </main>
  );
}
