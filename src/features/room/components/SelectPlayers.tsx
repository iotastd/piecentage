import { ToggleGroup, ToggleGroupItem } from "@components";

export function SelectPlayers() {
    return (
        <ToggleGroup defaultValue={["all"]}>
            <ToggleGroupItem value="all">1v1</ToggleGroupItem>
            <ToggleGroupItem value="popular">3 players</ToggleGroupItem>
            <ToggleGroupItem value="recent">4 players</ToggleGroupItem>
        </ToggleGroup>
    );
}