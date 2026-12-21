import { NumberStepper, Switch } from "@components";
import type { RoomSettingsInput } from "@features/room/api";
import { SelectPlayers } from "./SelectPlayers";

export type RoomOptionValues = Required<RoomSettingsInput>;

interface RoomOptionsProps{
    value: RoomOptionValues;
    onChange: (value: RoomOptionValues) => void;
    disabled?: boolean;
}

export function RoomOptions({ value, onChange, disabled = false }: RoomOptionsProps){
    return(
        <>
        <SelectPlayers value={value.maxPlayers} onChange={maxPlayers => onChange({ ...value, maxPlayers })} disabled={disabled} />
        <NumberStepper
            label="Total rounds"
            value={value.rounds}
            min={1}
            max={5}
            disabled={disabled}
            onValueChange={rounds => rounds !== null && onChange({ ...value, rounds })}
        />
        <NumberStepper
            label="Seconds per round"
            value={value.roundSeconds}
            min={15}
            max={60}
            step={5}
            disabled={disabled}
            onValueChange={roundSeconds => roundSeconds !== null && onChange({ ...value, roundSeconds })}
        />
        <Switch
            label="Private room"
            checked={value.visibility === "private"}
            disabled={disabled}
            onCheckedChange={checked => onChange({ ...value, visibility: checked ? "private" : "public" })}
        />
        </>
    );
}
