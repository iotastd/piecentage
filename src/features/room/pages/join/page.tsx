import { Button, Field, PageSection } from "@components";
import { RoomCard } from "@features/room/components/RoomCard/RoomCard";
import { MdPlayArrow, MdRefresh } from "react-icons/md";

export function RoomJoinPage(){
    const publicRooms = [
        {
            id: "1234",
            hostname: "Guest"
        }
    ];
    return(
        <main id="page-room-join" className="page" >
            <PageSection id="section-code" title="Enter room code">
                <Field
                    id="room-code"
                    name="room"
                    placeholder="YZAR"
                    variant="code"
                    max={4}
                />
                <Button
                    variant="primary"
                    shape="play"
                    icon={MdPlayArrow}
                />
            </PageSection>
            <PageSection id="section-public" title="Public rooms" action={{
                icon: MdRefresh,
                onClick() {
                    // Spin this.icon (not whole button) and refresh public rooms
                    // goes in a different function (not here)
                },
            }}>
                {
                    publicRooms.length === 0 ? "No rooms available.." : (
                        <RoomCard />
                    )
                }
            </PageSection>
        </main>
    );
}