import { AvatarStack, Button } from "@components";
import styles from "./RoomCard.module.css";

export function RoomCard(){
    return(
        <div className={styles.card}>
            <AvatarStack users={[
                {id: "0"},
                {id: "1"},
                {id: "2"},
                {id: "2"},
                {id: "2"},
                {id: "2"},
            ]} />
            <Button label="Join" variant="solid-raised" />
        </div>
    );
}