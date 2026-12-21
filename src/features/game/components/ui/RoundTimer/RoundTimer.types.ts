export interface RoundTimerProps{
    // When the round ends, on this device's clock
    deadline: number;
    limitMs: number;
    onExpire: () => void;
}
