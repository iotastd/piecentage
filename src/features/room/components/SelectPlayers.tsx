import { ToggleGroup, ToggleGroupItem } from "@components";

const CHOICES = [
    { value: 2, label: "2 players" },
    { value: 3, label: "3 players" },
    { value: 4, label: "4 players" },
    { value: 5, label: "5 players" },
];

interface SelectPlayersProps{
    value: number;
    onChange: (value: number) => void;
    disabled?: boolean;
}

export function SelectPlayers({ value, onChange, disabled }: SelectPlayersProps){
    return(
        <ToggleGroup
            aria-label="Number of players"
            value={[String(value)]}
            disabled={disabled}
            onValueChange={next => next[0] && onChange(Number(next[0]))}
        >
            {CHOICES.map(choice => (
                <ToggleGroupItem key={choice.value} value={String(choice.value)}>{choice.label}</ToggleGroupItem>
            ))}
        </ToggleGroup>
    );
}
