import { NumberStepper, Switch } from "@components";
import { SelectPlayers } from "./SelectPlayers";

export function RoomOptions(){
    return(
        <>
        <SelectPlayers />
        <NumberStepper label="Total rounds" defaultValue={5} min={1} max={5} />
        <NumberStepper label="Seconds per round" defaultValue={30} min={15} max={60} />
        <Switch label="Private room" />
        </>
    );
}