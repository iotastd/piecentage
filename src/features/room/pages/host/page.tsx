import { Button } from "@components";
import { RoomOptions } from "@features/room/components/RoomOptions";

export function RoomHostPage(){
    return(
        <main id="page-room-host" className="page">
            <section id="section-host-options">
                <h1>Options</h1>
                <div className="body">
                    <RoomOptions />
                </div>
                <div className="action">
                    <Button
                        label="Create"
                        variant="primary"
                    />
                </div>
            </section>
        </main>
    );
}